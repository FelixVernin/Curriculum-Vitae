export type Project = {
  title: string
  description: string
  github?: string
  demo?: string
  kind: 'AI' | 'Product' | 'Design' | 'Data'
  tags: string[]
}

export type Contact = {
  email?: string
  phone?: string
  location?: string
}

export type Education = {
  period: string
  title: string
  place: string
  details?: string
}

export type Skills = {
  category: string
  items: string[]
}

export type Language = {
  name: string
  level: string
}

export type Publication = {
  title: string
  publisher: string
  url: string
  dateLabel: string
  abstractFr: string
  abstractEn: string
  abstract: string
}

export type SiteData = {
  name: string
  position: string
  location?: string
  cvPath?: string
  linkedin?: string
  githubProfile?: string
  contact?: Contact
  education?: Education[]
  skills?: Skills[]
  languages?: Language[]
  interests?: string[]
  publication?: Publication
  projects: Project[]
  experiences?: Experience[]
}

export type Experience = {
  org: string
  role?: string
  period?: string
  location?: string
  descriptionFr: string
  descriptionEn: string
  technologies?: string[]
}

const site: SiteData = {
  name: 'Felix VERNIN',
  position: 'Machine Learning Engineer',
  location: 'Nice, 06000, France',
  cvPath: '/CV_Felix_Vernin_FR.pdf',
  linkedin: 'https://www.linkedin.com/in/felix-vernin-27b5ab345/',
  githubProfile: 'https://github.com/FelixVernin',
  contact: {
    email: 'felix.vernin@edu.esiee.fr',
    phone: '+33 6 44 06 29 43',
    location: 'Nice, 06000, France'
  },
  education: [
    { period: '2023–2026', title: "Diplome d'ingenieur en IA et en cybersécurité à l'ESIEE Paris", place: 'ESIEE Paris, Paris', details: 'Studies in artificial intelligence and cybersecurity, including machine learning, data analysis, network security and ethical hacking.' },
    { period: '2021–2023', title: 'PCSI–PSI Classe préparatoire aux grandes écoles', place: 'Centre International de Valbonne, Sophia Antipolis' },
    { period: '2021', title: "Baccalauréat", place: 'Lycée Albert Calmette, Nice', details: 'Spécialisation en Maths et en Physique, ainsi que anglais litteraire' }
  ],
  skills: [
    { category: 'Programming', items: ['Python', 'Java', 'C/C++'] },
    { category: 'Development', items: ['Web development', 'Android development'] },
    { category: 'Data & AI', items: ['Machine Learning', 'Data analysis'] },
    { category: 'Cybersecurity', items: ['Network security', 'Ethical hacking'] }
  ],
  languages: [
    { name: 'Français', level: 'Natif' },
    { name: 'Anglais', level: 'TOEIC 810, Stage de 6mois à l\'étranger, cours en anglais pendant 2ans' },
    { name: 'Spanish', level: 'Notions' }
  ],
  interests: ['Programming and personal projects', 'Sports'],
  publication: {
    title: 'WalkAID: A Wearable IoT System for Gait-Based User Identification Using Machine Learning',
    publisher: 'IEEE',
    url: 'https://ieeexplore.ieee.org/document/11760654',
    dateLabel: 'Publié dans IEEE',
    abstractFr: 'Un système IoT portable utilisant des capteurs IMU et le machine learning pour identifier un utilisateur à partir de sa marche. Plus de 95 % de précision au niveau des enregistrements sur les données collectées.',
    abstractEn: 'A wearable IoT system using IMU motion sensors and machine learning to identify a person from their walking pattern. Recording-level identification accuracy exceeds 95% on the collected dataset.',
    abstract: 'This paper presents WalkAID, an intelligent IoT-based system for gait-based user identification using wearable motion sensors. The proposed system is built on an Arduino Nano 33 BLE Sense hardware platform equipped with an onboard Inertial Measurement Unit (IMU) to systematically capture arm-swing dynamics during walking. Motion data collected from seven participants, each performing ten walking trials, are transmitted via Bluetooth Low Energy (BLE) to a remote server for preprocessing, feature extraction, and supervised machine learning. Several models, including conventional feature-based classifiers, recurrent neural networks (RNNs), and multilayer perceptron (MLP) architectures, are comparatively evaluated for user identification. To capture temporal characteristics from limited sensor data, a sliding-window segmentation strategy is employed, enabling improved extraction of local motion patterns. In addition, we developed an interactive visualization interface to support offline gait data exploration, along with a mobile Android application for real-time identification result visualization within the IoT framework. Despite the limited number of participants, experimental results demonstrate a recording-level identification accuracy exceeding 95% on the collected dataset, highlighting the effectiveness of the proposed learning models and temporal segmentation approach. These results indicate the potential of WalkAID as a compact, low-cost, and extensible solution for personalized user identification in IoT-enabled applications.'
  },
  projects: [
    {
      title: 'WalkAID — gait-based IoT identification',
      description: 'Publication IEEE portant sur l’identification d’utilisateurs à partir des données IMU d’un dispositif portable et de modèles de machine learning.',
      kind: 'AI',
      tags: ['IEEE', 'IoT', 'Gait recognition']
    },
    {
      title: 'vAIpor (IAC internship)',
      description: 'Machine learning work for PWV prediction and dashboarding at the Instituto de Astrofísica de Canarias.',
      github: 'https://github.com/FelixVernin/vAIpor',
      kind: 'AI',
      tags: ['PyTorch', 'Forecasting', 'Research']
    },
    {
      title: 'Ascens — Elevator game web app (design)',
      description: 'A web application designed to play the elevator game, focusing on UX and accessible interactions.',
      github: 'https://github.com/FelixVernin/Ascens',
      kind: 'Product',
      tags: ['UX', 'Web', 'Accessibility']
    },
    {
      title: 'profeel — Design thinking project',
      description: 'Design thinking project addressing user needs and prototyping workflows.',
      github: 'https://github.com/FelixVernin/profeel',
      kind: 'Design',
      tags: ['Research', 'Prototype', 'Users']
    },
    {
      title: 'RandSpot — Spotify playlist randomizer',
      description: 'A small tool to randomize playlists and provide a fresh listening experience.',
      github: 'https://github.com/FelixVernin/RandSpot',
      kind: 'Data',
      tags: ['JavaScript', 'API', 'Product']
    }
  ]

  ,
  experiences: [
    {
      org: 'Instituto de Astrofísica de Canarias',
      role: 'Stage en IA',
      period: 'Avril–Septembre 2026',
      location: 'Îles Canaries, Espagne',
      descriptionFr: "Travail sur la prédiction du PWV (vapeur d’eau précipitable) à partir de données locales de l'IAC. Développement d'un système de machine learning et d'un tableau de bord interactif. Comparaison de plusieurs familles de modèles selon des méthodologies scientifiques et suivi d'indicateurs de performance. Livrables : preuve de concept non déployée en production, code, rapport et présentation. Article en préparation.",
      descriptionEn: "Work on predicting PWV (precipitable water vapor) from local IAC data. Developed a machine learning system and an interactive dashboard. Compared multiple model families using scientific methodologies and tracked performance metrics. Deliverables: proof of concept not deployed to production, code, report and presentation. Article in preparation.",
      technologies: ['Python', 'PyTorch', 'TensorFlow', 'scikit-learn', 'NGBoost', 'LSTM', 'Transformers', 'Git']
    },
    {
      org: 'Orange — département Intelligence artificielle',
      role: '',
      period: 'Juin–Août 2025',
      location: '',
      descriptionFr: "Conception d'un évaluateur de qualité et d'un pipeline LLM texte+vision pour auditer la documentation interne. Collecte via l'API Confluence, déduplication et extraction des images. Mise en place d'une évaluation multicritère et de scores pondérés. Export des résultats vers BigQuery et création de tableaux de bord Looker Studio pour prioriser les corrections de la documentation.",
      descriptionEn: "Designed a quality evaluator and a text+vision LLM pipeline to audit internal documentation. Collected data via the Confluence API, deduplicated content and extracted images. Implemented multicriteria evaluation with weighted scores. Exported results to BigQuery and created Looker Studio dashboards to prioritize documentation fixes.",
      technologies: ['Python', 'BigQuery', 'Looker Studio', 'Confluence API', 'Git']
    }
  ]
}

export default site
