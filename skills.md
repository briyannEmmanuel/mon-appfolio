Voici une reconstitution du cahier des charges fonctionnel 
________________________________________
1. Contexte et objectifs
Portfolio professionnel moderne pour un profil développeur full stack et designer graphique, afin de générer des opportunités (missions, emploi, collaborations) et de faciliter l’accès au CV (lecture + téléchargement).
Les réalisations graphiques doivent être visibles et accessibles depuis la navigation principale, pas seulement noyées dans les projets.
________________________________________
2. Périmètre du projet
•	Site portfolio : Next.js + React + Tailwind CSS
•	Base de données : MySQL
•	Contenu dynamique : projets, expériences, CV, contacts, galerie / section Designs
•	Espace CV : PDF intégré + actions « Lire » / « Télécharger »
•	Back-office minimal : mise à jour du contenu, dont upload de fichiers visuels (images) avec limite de taille jusqu’à 20 Mo par fichier (voir § 7 et critères d’acceptation)
________________________________________
3. Cibles utilisateurs
•	Recruteurs RH / tech
•	Clients (freelance / agence)
•	Collaborateurs potentiels
•	Visiteurs issus de LinkedIn, GitHub, Behance, etc.
________________________________________
4. Fonctionnalités principales (MVP)
A. Page d’accueil (Hero + proposition de valeur)
•	Identité : nom, rôle, spécialités (Full Stack + Design)
•	CTA : « Voir mes projets », « Voir mon CV », « Me contacter »
•	Lien ou CTA secondaire vers Designs (cohérent avec le menu)
B. Section « À propos »
•	Bio courte
•	Compétences techniques et design
•	Valeurs / méthode de travail
C. Section « Projets »
•	Liste + filtres (Web, Mobile, Design, Full Stack, etc.)
•	Carte : titre, description, stack, rôle, résultats
•	Détail : galerie, liens (demo, repo, étude de cas)
D. Section / page « Designs » (ajout explicite)
•	Présente dans le menu principal (même niveau que les autres entrées clés : Accueil, À propos, Projets, CV, Contact — selon arborescence retenue)
•	Objectif : mettre en avant visuels, mockups, identités, affiches, etc. (contenu distinct ou complémentaire aux « Projets »)
•	Affichage type grille / galerie avec images optimisées côté consultation publique (la limite 20 Mo concerne l’upload admin, pas nécessairement le poids servi au navigateur après traitement — à préciser en phase technique)
•	Chaque fiche design (si modèle détaillé) : titre, courte description, éventuellement tags / catégories
E. Espace CV (prioritaire)
•	Zone dédiée « CV », accessible depuis le menu
•	PDF intégré dans l’interface
•	Lire le CV : affichage immédiat (page ou modal), sans quitter brutalement le parcours
•	Télécharger le CV : téléchargement direct, nom de fichier propre
•	Message de fallback si PDF indisponible
F. Section « Services » (recommandé)
•	Offres (full stack, UI/UX, refonte + identité, etc.)
•	CTA « Discutons de votre projet »
G. Section « Contact »
•	Formulaire : nom, email, sujet, message
•	Validation
•	Confirmation d’envoi
•	Liens réseaux (LinkedIn, GitHub, Behance / Dribbble)
H. Footer
•	Coordonnées, liens utiles, copyright
•	Mentions légales / confidentialité si besoin
________________________________________
5. Fonctionnalités complémentaires recommandées
•	Back-office : projets, bio, services, CV PDF, contenus Designs
•	Gestion des médias en admin : ajout / remplacement / suppression d’images et visuels, avec taille max 20 Mo par fichier (formats images à définir : ex. JPEG, PNG, WebP, SVG selon politique de sécurité)
•	Blog / articles, témoignages, études de cas, multilingue FR/EN, thème clair/sombre, analytics, FAQ, disponibilités, etc. (comme dans la version initiale)
________________________________________
6. Exigences non fonctionnelles
•	Performance : pages rapides, images optimisées ; PDF CV utilisable sans latence excessive
•	Responsive : mobile-first
•	Accessibilité : contrastes, navigation clavier, labels, textes alternatifs sur les visuels Designs
•	SEO : meta, URLs propres, Open Graph, sitemap, robots
•	Sécurité : validation formulaires, anti-spam, protection admin, upload sécurisé (types MIME, scan / quotas, stockage hors webroot si pertinent, noms de fichiers neutralisés)
•	Upload 20 Mo : impact sur timeouts serveur, limite body (reverse proxy / API), et espace disque — à dimensionner en infra
________________________________________
7. Données à gérer (MySQL) — enrichi
•	Profil (nom, titre, bio, photo, liens)
•	Compétences
•	Projets (titre, description, stack, visuels, liens)
•	Designs (nouveau bloc fonctionnel) : titre, description courte, catégories/tags, liste d’images (ordre, légende, alt), dates
•	Médias / fichiers : chemin ou URL, type, poids, date d’upload, plafond 20 Mo par fichier en admin
•	CV (fichier actif, version, date de mise à jour)
•	Messages contact
•	Témoignages, articles (optionnel)
________________________________________
8. Parcours utilisateur clés
•	Arrivée → compréhension du profil en quelques secondes → Projets et/ou Designs
•	Recruteur → CV → lecture PDF → téléchargement
•	Prospect → Services → contact
•	Mobile : navigation fluide, Designs aussi confortable à parcourir
________________________________________
9. Critères d’acceptation (complétés)
•	Le menu contient un accès direct à CV et à Designs
•	« Lire le CV » / « Télécharger le CV » fonctionnels ; PDF OK desktop + mobile ; fallback si indisponible
•	Designs : page/section chargée, galerie lisible, images avec textes alternatifs renseignables
•	Admin : possibilité d’ajouter des images / visuels (pour projets et/ou designs selon périmètre), avec acceptation des fichiers jusqu’à 20 Mo ; refus clair au-delà ; message d’erreur explicite
•	Formulaire contact : envoi + confirmation
•	Pages principales responsive et accessibles
________________________________________
10. Livrables attendus
•	Maquettes UI (desktop + mobile) incluant Designs et menu mis à jour
•	Design system léger
•	Développement front Next.js / Tailwind
•	Intégration MySQL
•	Back-office minimal si inclus, avec spec d’upload (20 Mo, types autorisés, comportement erreur)
•	Documentation admin : mise à jour CV, projets, médias / Designs
________________________________________
11. Évolutions futures (phase 2)
•	Inchangé par rapport à ta version initiale (Ressources, RDV, newsletter, stats, etc.)

