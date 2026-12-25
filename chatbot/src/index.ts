import { PROFILE } from './profile'
import { SYSTEM_PROMPT } from './system-prompt'

type ChatRole = 'user' | 'assistant'

type ChatMessage = {
  role: ChatRole
  content: string
}

type ChatRequest = {
  message: string
  history?: ChatMessage[]
}

type AiResponse = {
  response?: unknown
  result?: { response?: unknown }
  choices?: Array<{ message?: { content?: unknown } }>
}

type RateLimiter = {
  limit: (options: { key: string }) => Promise<{ success: boolean }>
}

export interface Env {
  AI: {
    run: (model: string, input: Record<string, unknown>) => Promise<unknown>
  }
  AI_MODEL?: string
  AI_FALLBACK_MODEL?: string
  ALLOWED_ORIGINS?: string
  CHATBOT_ENABLED?: string
  CHATBOT_RATE_LIMITER?: RateLimiter
}

const MAX_BODY_BYTES = 16 * 1024
const MAX_MESSAGE_CHARS = 1000
const MAX_HISTORY_MESSAGES = 6
const MAX_HISTORY_CHARS = 1500
const MAX_OUTPUT_TOKENS = 500
const MODEL_TIMEOUT_MS = 15_000
const DEFAULT_MODEL = '@cf/google/gemma-4-26b-a4b-it'
const PRODUCTION_ORIGIN = 'https://curriculum-vitae.felix-vernin.workers.dev'

class RequestError extends Error {
  constructor(public status: 400 | 413, message: string) {
    super(message)
  }
}

function allowedOrigins(env: Env): Set<string> {
  return new Set((env.ALLOWED_ORIGINS || PRODUCTION_ORIGIN).split(',').map((origin) => origin.trim()).filter(Boolean))
}

function corsHeaders(request: Request, env: Env): Headers {
  const headers = new Headers()
  const origin = request.headers.get('Origin')
  if (origin && allowedOrigins(env).has(origin)) {
    headers.set('Access-Control-Allow-Origin', origin)
    headers.set('Access-Control-Allow-Methods', 'POST, GET, OPTIONS')
    headers.set('Access-Control-Allow-Headers', 'Content-Type')
    headers.set('Vary', 'Origin')
  }
  return headers
}

function jsonResponse(request: Request, env: Env, body: Record<string, unknown>, status = 200, noStore = false): Response {
  const headers = corsHeaders(request, env)
  headers.set('Content-Type', 'application/json; charset=utf-8')
  if (noStore) headers.set('Cache-Control', 'no-store')
  return new Response(JSON.stringify(body), { status, headers })
}

function isOriginAllowed(request: Request, env: Env): boolean {
  const origin = request.headers.get('Origin')
  return !origin || allowedOrigins(env).has(origin)
}

async function readBody(request: Request): Promise<string> {
  const declaredLength = Number(request.headers.get('Content-Length') || 0)
  if (declaredLength > MAX_BODY_BYTES) throw new RequestError(413, 'Request body too large')
  if (!request.body) throw new RequestError(400, 'Invalid JSON body')

  const reader = request.body.getReader()
  const chunks: Uint8Array[] = []
  let total = 0
  while (true) {
    const { done, value } = await reader.read()
    if (done) break
    total += value.byteLength
    if (total > MAX_BODY_BYTES) {
      await reader.cancel()
      throw new RequestError(413, 'Request body too large')
    }
    chunks.push(value)
  }

  const body = new Uint8Array(total)
  let offset = 0
  for (const chunk of chunks) {
    body.set(chunk, offset)
    offset += chunk.byteLength
  }
  return new TextDecoder().decode(body)
}

function parseRequest(payload: unknown): ChatRequest {
  if (!payload || typeof payload !== 'object' || Array.isArray(payload)) throw new RequestError(400, 'Invalid request')
  const input = payload as Record<string, unknown>
  if (typeof input.message !== 'string' || input.message.trim().length === 0) throw new RequestError(400, 'Message is required')
  if (input.message.length > MAX_MESSAGE_CHARS) throw new RequestError(400, 'Message is too long')

  const history = input.history === undefined ? [] : input.history
  if (!Array.isArray(history) || history.length > MAX_HISTORY_MESSAGES) throw new RequestError(400, 'Invalid history')

  const parsedHistory: ChatMessage[] = history.map((entry) => {
    if (!entry || typeof entry !== 'object' || Array.isArray(entry)) throw new RequestError(400, 'Invalid history')
    const item = entry as Record<string, unknown>
    if (item.role !== 'user' && item.role !== 'assistant') throw new RequestError(400, 'Invalid history role')
    if (typeof item.content !== 'string' || item.content.length > MAX_HISTORY_CHARS) throw new RequestError(400, 'Invalid history content')
    return { role: item.role, content: item.content }
  })

  if (parsedHistory.length > 0 && parsedHistory[0].role !== 'user') throw new RequestError(400, 'Invalid history order')
  for (let index = 1; index < parsedHistory.length; index += 1) {
    if (parsedHistory[index].role === parsedHistory[index - 1].role) throw new RequestError(400, 'Invalid history order')
  }
  if (parsedHistory.length > 0 && parsedHistory[parsedHistory.length - 1].role !== 'assistant') throw new RequestError(400, 'Invalid history order')

  return { message: input.message.trim(), history: parsedHistory }
}

function buildPrompt(input: ChatRequest): Array<{ role: 'system' | ChatRole; content: string }> {
  return [
    { role: 'system', content: SYSTEM_PROMPT.replace('{{PROFILE}}', () => PROFILE) },
    ...(input.history || []),
    { role: 'user', content: input.message }
  ]
}

function extractAnswer(value: unknown): string | null {
  if (typeof value === 'string' && value.trim()) return value.trim()
  if (!value || typeof value !== 'object') return null
  const response = value as AiResponse
  if (typeof response.response === 'string' && response.response.trim()) return response.response.trim()
  if (typeof response.result?.response === 'string' && response.result.response.trim()) return response.result.response.trim()
  const content = response.choices?.[0]?.message?.content
  if (typeof content === 'string' && content.trim()) return content.trim()
  return null
}

function modelInput(model: string, input: ChatRequest): Record<string, unknown> {
  const common = { messages: buildPrompt(input), temperature: 0.2, stream: false }
  // Llama attend max_tokens ; les modèles récents utilisent max_completion_tokens et peuvent raisonner.
  if (model.startsWith('@cf/meta/')) return { ...common, max_tokens: MAX_OUTPUT_TOKENS }
  return { ...common, max_completion_tokens: MAX_OUTPUT_TOKENS, chat_template_kwargs: { enable_thinking: false } }
}

async function askModel(env: Env, model: string, input: ChatRequest): Promise<string | null> {
  let timer: ReturnType<typeof setTimeout> | undefined
  const timeout = new Promise<never>((_, reject) => {
    timer = setTimeout(() => reject(new Error('Model timeout')), MODEL_TIMEOUT_MS)
  })
  try {
    return extractAnswer(await Promise.race([env.AI.run(model, modelInput(model, input)), timeout]))
  } catch {
    return null
  } finally {
    clearTimeout(timer)
  }
}

async function generateAnswer(env: Env, input: ChatRequest): Promise<string | null> {
  const models = new Set([env.AI_MODEL || DEFAULT_MODEL, env.AI_FALLBACK_MODEL].filter((model): model is string => Boolean(model)))
  for (const model of models) {
    const answer = await askModel(env, model, input)
    if (answer) return answer
    // Jamais de question, de réponse, d'IP ni de détail du fournisseur dans les logs.
    console.warn('Model failed', model)
  }
  return null
}

async function handleChat(request: Request, env: Env): Promise<Response> {
  if (request.method !== 'POST') return jsonResponse(request, env, { error: 'Method not allowed' }, 405, true)
  if (request.headers.get('Content-Type')?.split(';')[0].trim().toLowerCase() !== 'application/json') {
    return jsonResponse(request, env, { error: 'Content-Type must be application/json' }, 400, true)
  }
  if (env.CHATBOT_ENABLED === 'false') return jsonResponse(request, env, { error: 'Chatbot unavailable' }, 503, true)
  if (!env.AI) return jsonResponse(request, env, { error: 'Chatbot unavailable' }, 503, true)

  let input: ChatRequest
  try {
    input = parseRequest(JSON.parse(await readBody(request)))
  } catch (error) {
    if (error instanceof RequestError) return jsonResponse(request, env, { error: error.message }, error.status, true)
    return jsonResponse(request, env, { error: 'Invalid JSON body' }, 400, true)
  }

  if (env.CHATBOT_RATE_LIMITER) {
    const ip = request.headers.get('CF-Connecting-IP') || 'unknown'
    try {
      const result = await env.CHATBOT_RATE_LIMITER.limit({ key: `chat:${ip}` })
      if (!result.success) return jsonResponse(request, env, { error: 'Too many requests' }, 429, true)
    } catch {
      return jsonResponse(request, env, { error: 'Chatbot temporarily unavailable' }, 503, true)
    }
  }

  const answer = await generateAnswer(env, input)
  if (!answer) return jsonResponse(request, env, { error: 'Chatbot temporarily unavailable' }, 503, true)
  return jsonResponse(request, env, { answer }, 200, true)
}

export default {
  async fetch(request: Request, env: Env): Promise<Response> {
    if (!isOriginAllowed(request, env)) return jsonResponse(request, env, { error: 'Origin not allowed' }, 403, request.method === 'POST')
    if (request.method === 'OPTIONS') return new Response(null, { status: 204, headers: corsHeaders(request, env) })

    const url = new URL(request.url)
    if (url.pathname === '/health' && request.method === 'GET') return jsonResponse(request, env, { status: 'ok' })
    if (url.pathname === '/chat') return handleChat(request, env)
    return jsonResponse(request, env, { error: 'Not found' }, 404)
  }
}
