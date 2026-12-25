# Profil professionnel de Felix Vernin

Dernière mise à jour : 22 octobre 2026.

Cette fiche contient les informations déclarées par Felix pour son
portfolio professionnel. Les informations non renseignées ne doivent
pas être devinées.

## Identité et objectif professionnel

Nom : Vernin.
Prenom : Felix.
Date de naissance : 20 Fevrier 2003

Felix recherche un poste en CDI en France dans les domaines suivants :
- ingénieur en intelligence artificielle ;
- Machine Learning Engineer.

Il souhaite présenter son parcours, ses compétences et ses projets
à des employeurs via son CV et son portfolio.

Sa disponibilité commence en novembre 2026.
Sa ville de résidence actuelle est Nice, France.

## Stage II - l'Instituto de Astrofísica de Canarias

Organisme : Instituto de Astrofísica de Canarias, abrégé IAC.
Lieu : îles Canaries, Espagne.
Période : avril à septembre 2026.

### Sujet

Prédiction du PWV à l'aide du machine learning.

Le PWV désigne ici la vapeur d'eau précipitable :
une mesure de la quantité de vapeur d'eau dans une colonne atmosphérique.

### Travail réalisé

Felix déclare avoir développé un système de machine learning
pour cette problématique, accompagné d'un dashboard interactif.

Il a comparé de nombreux modèles en utilisant des méthodologies
scientifiques et des indicateurs de performance.

Les données utilisées provenaient de données locales de l'IAC.

### Données et méthode

- mesures GNSS d'Izaña (Tenerife) : 35 088 observations, une toutes les 30 minutes ;
- variables : PWV, pression, température, délai troposphérique ;
- découpage chronologique : 80 % entraînement, 10 % validation, 10 % test ;
- modèles comparés : XGBoost, Random Forest, LSTM, BiLSTM, Transformer, NGBoost ;
- prévision probabiliste de 30 minutes à 32 heures, avec intervalles calibrés
  et probabilité de dépasser le seuil de 5 mm ;
- encadrement : Andrés Asensio Ramos et Casiana Muñoz-Tuñón.

### Résultats publiés sur la page du stage (NGBoost, jeu de test)

- à 30 minutes : MAE 0,57 mm, RMSE 1,13 mm, R² 0,92 ;
- à 1 heure : MAE 0,67 mm, RMSE 1,11 mm, R² 0,93 ;
- à 4 heures : MAE 1,03 mm, RMSE 1,47 mm, R² 0,87 ;
- à 8 heures : MAE 1,47 mm, RMSE 2,11 mm, R² 0,73 ;
- à 16 heures : MAE 2,08 mm, RMSE 2,90 mm, R² 0,49 ;
- à 32 heures : MAE 2,61 mm, RMSE 3,60 mm, R² 0,21.

Limite : les hausses rapides du PWV restent difficiles à anticiper
avec les seules mesures locales.

Page détaillée : https://curriculum-vitae.felix-vernin.workers.dev/stage-iac/

### Technologies et familles de modèles mentionnées

- Python ;
- PyTorch ;
- TensorFlow ;
- scikit-learn ;
- Git ;
- NGBoost ;
- LSTM ;
- Transformers ;
- modèles de fondation pour la prévision de séries temporelles.

Felix a également évoqué des comparaisons avec des modèles de prévision proposés par
The Forecasting Company et Google.

### Publication IEEE WalkAID

Félix est auteur d'une publication IEEE intitulée "WalkAID: A Wearable IoT System for Gait-Based User Identification Using Machine Learning".

Le travail présente un système IoT portable utilisant un Arduino Nano 33 BLE Sense, son IMU intégré, Bluetooth Low Energy, sept participants, dix essais par participant, des modèles de machine learning et une application Android.

La publication indique une précision d'identification supérieure à 95 % au niveau des enregistrements sur les données collectées. Cette métrique est limitée au dataset décrit dans l'article et ne doit pas être présentée comme une précision universelle.

Lien officiel : https://ieeexplore.ieee.org/document/11760654

### Livrables déclarés

- code sur GitHub ;
- rapport de stage ;
- présentation du travail ;
- dashboard interactif ;
- article en préparation.

### Statut et limites

L'outil est un proof of concept, ou PoC.
Il n'a pas été déployé en production.

Ne donner aucune métrique, taille de jeu de données ou résultat
absent de cette fiche.

L'article était décrit comme "en préparation".
Sa publication n'est pas encore confirmée.

## Stage I -  Orange France

Période : juin à août 2025, département Intelligence artificielle.
Technologies : Python, BigQuery, Looker Studio, API Confluence, Git.

Conception d'un outil IA.
But: Evaluation de la qualité et d'un pipeline LLM « texte + image » destiné à l'audit de la documentation interne d'Orange France (API Confluence, déduplication, extraction d'images).
Mise en œuvre d'un système de notation multicritères et de scores pondérés, exportation vers BigQuery et création de tableaux de bord Looker Studio pour hiérarchiser les actions correctives.

## Compétences techniques déclarées

### Machine learning et deep learning

- PyTorch ;
- TensorFlow ;
- scikit-learn ;
- NGBoost ;
- LSTM ;
- Transformers ;
- prévision de séries temporelles ;
- comparaison de modèles et évaluation par indicateurs.

### Développement

- Git ;
- création de dashboards interactifs ;
- développement de projets personnels utilisant des API ;
- utilisation de modèles de langage locaux ;
- création de sites web.

Il métrise: SQL, Docker, Kubernetes, CI/CD, MLOps et services cloud .



## Projets personnels

### WalkAID

Félix est auteur d'une publication IEEE intitulée « WalkAID: A Wearable IoT System for Gait-Based User Identification Using Machine Learning ».

Le projet utilise un Arduino Nano 33 BLE Sense, son capteur IMU intégré, Bluetooth Low Energy, la segmentation temporelle par fenêtres glissantes, plusieurs modèles de machine learning et une application Android.

La publication rapporte une précision d'identification supérieure à 95 % au niveau des enregistrements sur les données collectées auprès de sept participants. Cette précision ne doit pas être extrapolée hors du protocole décrit.

Lien officiel : https://ieeexplore.ieee.org/document/11760654

### Assistant pour Spotify

Felix a créé un chatbot assistant pour faciliter l'utilisation
de Spotify via son API.

### Synthèse quotidienne des e-mails avec un LLM local

Felix a créé un outil utilisant un modèle de langage local pour produire
un rapport structuré des e-mails reçus pendant la journée.

Le modèle : tiny Ollama
le fournisseur d'e-mail : Gmail.

La confidentialité complète de l'ensemble du système à été testé est vérifié ( pentesting, llm en local)

### Reconnaissance du porteur d'une montre

Felix a réalisé un projet de montre équipée d'un capteur gyroscopique
visant à reconnaître son porteur parmi sept personnes.

Le modèle utilisé : biLSTM,
Le protocole expérimental : plusieurs marches ont été utilisé pour entrainer et valider le modèle.
La précision obtenue est de 98%

Ne pas présenter ce projet comme un système de sécurité biométrique
validé ou déployé.

### Autres projets sur GitHub

- vAIpor (stage IAC) : https://github.com/FelixVernin/vAIpor
- Ascens, application web pour le jeu de l'ascenseur : https://github.com/FelixVernin/Ascens
- profeel, projet de design thinking : https://github.com/FelixVernin/profeel
- RandSpot, lecture aléatoire de playlists Spotify : https://github.com/FelixVernin/RandSpot

### Sites web personnels

Felix a créé plusieurs sites internet pour faciliter son quotidien.

Un compteur de point pour tous types de jeux (belotte, ascenseur, tarotet autre)
de nombreux jeux ont été réalisé


## Portfolio et assistant IA

Felix possède un portfolio développé avec Astro et hébergé
sur Cloudflare Workers.

Le déploiement du portfolio a réussi le 12 octobre 2026.

Le site comprend :
- une page principale en français ;
- une page principale en anglais ;
- une page consacrée au stage IAC;
- un knowledge bot pour aider le lecteur.

Le portfolio est destiné à être accessible depuis un QR code
sur son CV.

Un chatbot utilisant Cloudflare Workers AI répond aux questions
des recruteurs sur le portfolio.


## Formation

Diplôme d'ingénieur en Intelligence artificielle ainsi qu'en cybersécurité à l'ESIEE Paris.
la formation a eu lieu de 2023 à 2026.

Avant l'ESIEE : classe préparatoire PCSI-PSI au Centre International de Valbonne (2021 à 2023),
baccalauréat au lycée Albert Calmette à Nice (2021).


## Langues

Felix parle 3 langues:

- Français : langue maternelle.
- Anglais : score TOEIC de 810 avec un stage de 6 mois en Anglais et 2 années de cours entièrement en anglais.
- Espagnol : niveau basique, non professionnel.

## Liens professionnels

### LinkedIn

https://www.linkedin.com/in/Felix-vernin-27b5ab345/

### Portfolio

https://curriculum-vitae.Felix-vernin.workers.dev

### Contact direct

Adresse e-mail:
Felix.vernin@edu.esiee.fr

Numéro de téléphone:
+33 6 44 06 29 43


## Synthèse factuelle pour un recruteur

Felix Vernin recherche un CDI en France en intelligence artificielle
ou en machine learning.

Son stage à l'IAC, d'avril à septembre 2026, a porté sur la prédiction
du PWV par machine learning. Il y a développé un système de ML
avec dashboard interactif et comparé plusieurs modèles.

Il a également réalisé des projets personnels autour des assistants
conversationnels, des LLM locaux, de l'API Spotify, de données
gyroscopiques et du développement web.
