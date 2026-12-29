# Rapport de projet et guide de soutenance — Ecoville Rabat

**Formation :** Master Droit de l’environnement et développement durable  
**Intitulé du sujet :** *Ecoville Rabat : Plateforme numérique citoyenne de signalement des déchets, de sensibilisation à la protection de l’environnement et de la gestion (tri et recyclage) des déchets.*  
**Technologies utilisées :** HTML5, CSS3, JavaScript Vanilla (sans framework ni backend) + bibliothèques légères via CDN (Lucide Icons, Leaflet, Chart.js).

---

## 1. Présentation du projet et réponse aux 6 objectifs

| Objectif du cahier des charges | Réponse concrète dans le site | Pages / Fichiers concernés |
| :--- | :--- | :--- |
| **1. Aider le citoyen à savoir comment et à qui signaler** | Guide en 4 étapes sur l’accueil, 6 catégories illustrées, affichage automatique de l’organisme compétent dans le formulaire et tableau complet des autorités à Rabat. | `index.html`, `pages/signalement.html`, `pages/droit-environnement.html#autorites`, `data/signalements.js` |
| **2. Envoyer un signalement (description, photo, localisation)** | Formulaire interactif validé avec upload/compression/prévisualisation de photo, carte Leaflet centrée sur Rabat, géolocalisation et génération d’identifiant unique (`SR-2026-XXX`). | `pages/signalement.html`, `js/signalement.js`, `js/storage.js` |
| **3. Permettre à l’agent de voir, localiser et confirmer avec photo « après »** | Espace agent protégé par session : tableau de bord, carte globale des dossiers, fiche détaillée avec itinéraire OpenStreetMap, changement de statut, compte-rendu et ajout de photo après nettoyage. | `pages/agent/connexion.html`, `dashboard.html`, `details.html`, `js/agent-auth.js`, `js/agent.js` |
| **4. Sensibiliser aux gestes éco-responsables** | Section d’accueil dédiée (5 cartes photo) et rubrique complète de 7 thématiques dont un guide visuel du tri sélectif et du recyclage. | `index.html`, `pages/eco-gestes.html`, `data/eco-gestes.js`, `js/eco-gestes.js` |
| **5. Informer sur le droit de l’environnement au Maroc** | 7 rubriques pédagogiques (principes, droits, obligations, textes marocains, responsabilités, sanctions, autorités) et fiches structurées mettant en avant les lois **28-00** et **11-03**. | `index.html`, `pages/droit-environnement.html`, `data/textes-juridiques.js`, `js/droit.js` |
| **6. Afficher des statistiques simples et dynamiques** | Panneau KPI sur l’accueil (reçus, traités, en attente, taux de résolution) et tableau de bord complet avec 3 graphiques Chart.js recalculés automatiquement. | `index.html`, `pages/statistiques.html`, `js/statistiques.js` |

---

## 2. Arborescence complète du projet

```text
ecoville/
├── index.html                        # Page d'accueil (10 sections ordonnées)
├── RAPPORT_SOUTENANCE.md             # Présent rapport pédagogique
│
├── pages/
│   ├── signalement.html              # Formulaire citoyen + carte Leaflet + confirmation
│   ├── suivi.html                    # Liste filtrable, recherche et modale de détails
│   ├── eco-gestes.html               # 7 thématiques pédagogiques + guide du tri
│   ├── droit-environnement.html      # Droit marocain, fiches 28-00 / 11-03, autorités
│   ├── statistiques.html             # Tableau de bord dynamique (Chart.js)
│   └── agent/
│       ├── connexion.html            # Connexion espace agent
│       ├── dashboard.html            # KPI, carte globale et tableau des dossiers
│       └── details.html              # Traitement, statut et photo « Après »
│
├── css/
│   ├── tokens.css                    # Variables CSS (palette blanc pur, vert, bleu, ambre)
│   ├── style.css                     # Styles globaux, composants communs et pages citoyennes
│   ├── responsive.css                # Adaptations tablette et smartphone
│   └── agent.css                     # Styles spécifiques à l'espace agent
│
├── data/
│   ├── signalements.js               # Catégories, autorités, quartiers et 9 dossiers initiaux
│   ├── eco-gestes.js                 # Contenu des 7 fiches éco-gestes et du guide de tri
│   └── textes-juridiques.js          # Principes, lois marocaines, sanctions et autorités
│
├── js/
│   ├── storage.js                    # Couche unique de persistance (LocalStorage + calculs)
│   ├── navigation.js                 # Navbar flottante au scroll, menu mobile, toasts, XSS
│   ├── main.js                       # Logique dynamique de index.html
│   ├── signalement.js                # Formulaire, validation, photo canvas, Leaflet
│   ├── suivi.js                      # Filtres, recherche, modale + mini-carte Leaflet
│   ├── eco-gestes.js                 # Navigation latérale et affichage des 7 fiches
│   ├── droit.js                      # Rubriques juridiques et recherche de textes
│   ├── statistiques.js               # KPI et 3 graphiques Chart.js dynamiques
│   ├── agent-auth.js                 # Gestion de session agent (sessionStorage)
│   └── agent.js                      # Logique connexion, dashboard et détails agent
│
└── assets/
    ├── icons/                        # Logo SVG Ecoville Rabat et favicon
    └── images/                       # Photographies de Rabat, pollutions et éco-gestes
```

**Pourquoi cette organisation ?**  
Elle sépare clairement **le contenu (`HTML`)**, **l’apparence (`CSS`)**, **les données (`data/`)** et **le comportement (`js/`)**. Ainsi, pour ajouter un éco-geste, un quartier ou un texte de loi, il suffit d’éditer un fichier dans `data/` sans toucher au code HTML ou CSS.

---

## 3. Comprendre les 3 langages utilisés (spécial soutenance)

### A. HTML5 — La structure et le sens
- **Balises sémantiques** : `<header>`, `<nav>`, `<main>`, `<section>`, `<article>`, `<aside>`, `<footer>`, `<dl>/<dt>/<dd>` pour une structure propre et accessible.
- **Accessibilité** : lien d’évitement (`skip-link`), attributs `aria-label`, `aria-expanded`, `aria-current="page"`, `role="dialog"` sur la modale de suivi, `role="progressbar"` sur la barre de taux de résolution.
- **Attributs personnalisés `data-*`** :
  - `data-base-path` sur `<html>` (`./`, `../`, `../../`) pour résoudre correctement les chemins d’images quelle que soit la profondeur du dossier.
  - `data-page` sur `<body>` pour surligner automatiquement le bon onglet du menu.
  - `data-agent-page` sur les pages agent afin qu’un seul fichier `js/agent.js` pilote les 3 écrans.

### B. CSS3 — L’identité visuelle et le responsive
- **Variables CSS (`css/tokens.css`)** : toutes les couleurs (`#FFFFFF`, `#145C43`, `#1B5E8A`, `#E9A23B`), espacements, rayons et ombres sont définis dans `:root`.
- **Direction artistique retenue** : fond **blanc pur (`#FFFFFF`)**, **aucune bordure colorée** (uniquement des filets neutres `#E6EAE8` et des ombres douces), trois couleurs utilisées de façon sémantique :
  - **Vert forêt `#145C43`** : action citoyenne, propreté, statut *Traité*.
  - **Bleu Atlantique `#1B5E8A`** : volet juridique, eau/littoral, données et statut *En cours*.
  - **Ambre solaire `#E9A23B`** : vigilance, statut *En attente* et appel à l’action final.
- **Mise en page moderne** : `CSS Grid` pour les cartes et tableaux de bord, `Flexbox` pour la navbar et les alignements internes, et `media queries` dans `responsive.css` pour s’adapter aux tablettes et smartphones.
- **Effet de navigation au scroll** : sur la page d’accueil, la photo d’Avenue Mohammed V passe derrière une navbar transparente (`body.has-hero-header`). Dès que l’utilisateur descend (`window.scrollY > 50`), la classe `.is-scrolled` transforme la navbar en pilule blanche flottante avec flèche de retour en haut (`↑`).

### C. JavaScript Vanilla — L’interactivité sans serveur
1. **Espace de noms global `window.Ecoville`** : au lieu d’utiliser des modules ES (`import/export`), qui bloquent à l’ouverture locale `file://`, chaque script enrichit un objet unique `window.Ecoville` (`Storage`, `UI`, `AgentAuth`, `CATEGORIES`, `ECO_GESTES`, `DROIT_DATA`).
2. **Stockage côté navigateur (`localStorage` et `sessionStorage`)** :
   - `js/storage.js` sauvegarde tous les signalements sous la clé `ecoville_rabat_signalements_v5`.
   - Chaque création génère un identifiant séquentiel `SR-YYYY-XXX` (ex. `SR-2026-010`).
   - Les pages d’accueil, de suivi, de statistiques et d’agent lisent toutes cette **même source** : dès qu’un citoyen crée un signalement ou qu’un agent passe un dossier à *Traité*, **toutes les pages se mettent à jour instantanément**.
   - `js/agent-auth.js` utilise `sessionStorage` pour garder l’agent connecté le temps de l’onglet ouvert.
3. **Compression d’image côté client (`<canvas>`)** : les navigateurs limitent `localStorage` à ~5 Mo. Dans `js/signalement.js` et `js/agent.js`, la fonction `compresserImage()` redimensionne automatiquement la photo (largeur max `900px`, JPEG qualité `0.78`) avant de la convertir en Base64.
4. **Sécurité de base (`UI.escapeHTML`)** : chaque texte saisi par l’utilisateur (titre, description, recherche) est échappé avant d’être injecté en HTML afin d’éviter toute faille XSS.
5. **Communication entre composants (`CustomEvent`)** : lorsque `Storage.create()`, `Storage.update()` ou `Storage.resetDemoData()` modifie les données, un événement personnalisé `ecoville:data-updated` est émis pour rafraîchir automatiquement les graphiques et compteurs.
6. **Bibliothèques légères via CDN** :
   - **Lucide Icons** : icônes vectorielles légères.
   - **Leaflet** : carte interactive OpenStreetMap centrée sur Rabat (`34.0209, -6.8416`).
   - **Chart.js** : graphiques interactifs (`doughnut`, `line`, `bar`) du tableau de bord.

---

## 4. Parcours détaillé de chaque page

### Portail citoyen
- **Accueil (`index.html`)** : 10 sections ordonnées — Navigation, Hero plein cadre, 4 KPI dynamiques, 6 catégories illustrées en cartes courbées, *Comment ça marche ?* (4 étapes illustrées), *Nos dernières interventions* (comparaison Avant/Après), *Adoptons les bons éco-gestes* (5 cartes photo), *Droits environnementaux* (notions + Loi 28-00 & Loi 11-03), Appel à l’action final et Footer.
- **Signalement (`pages/signalement.html`)** : sélection de catégorie *(pré-remplissable via `?categorie=...`)*, affichage automatique de l’organisme compétent, description avec compteur, photo glisser-déposer/modifier/supprimer, carte Leaflet + géolocalisation navigateur, validation champ par champ et écran de confirmation avec identifiant copiable.
- **Suivi (`pages/suivi.html`)** : recherche instantanée (ID, titre, quartier), filtres combinés (catégorie + statut), affichage de la liste et modale accessible (`Échap` pour fermer) incluant photo Avant/Après, métadonnées, compte-rendu agent et mini-carte Leaflet. Compatible avec `?id=SR-2026-...`.
- **Éco-gestes (`pages/eco-gestes.html`)** : menu latéral des 7 thématiques, guide visuel du tri sélectif (4 familles de déchets), encadré *Le saviez-vous ?* et navigation Précédent / Suivant.
- **Droit de l’environnement (`pages/droit-environnement.html`)** : 7 rubriques pédagogiques, recherche dans les fiches de lois marocaines, tableau *« À qui signaler selon la pollution à Rabat ? »* et bloc Mentions légales.
- **Statistiques (`pages/statistiques.html`)** : 4 KPI (total, traités + taux %, en attente, en cours) et 3 graphiques Chart.js (catégories, évolution mensuelle, quartiers de Rabat).

### Espace agent (`pages/agent/`)
- **Identifiants d’accès** :
  - Identifiant : **`agent.rabat`**
  - Mot de passe : **`ecoville2026`**
  - *(Un bouton « Remplir automatiquement » est disponible sur la page de connexion.)*
- **Tableau de bord (`dashboard.html`)** : 3 KPI opérationnels, carte Leaflet colorée par statut (ambre = en attente, bleu = en cours, vert = traité), liste des dossiers récents et tableau filtrable.
- **Traitement détaillé (`details.html?id=...`)** : fiche complète, photo « Avant », carte de localisation avec lien OpenStreetMap, formulaire de changement de statut, compte-rendu, upload de la photo « Après nettoyage » et confirmation immédiate. Une note sobre rappelle que les actions restent locales dans le navigateur.

---

## 5. Rigueur juridique (Loi n° 28-00 & Loi n° 11-03)

Dans un travail de **Master Droit de l’environnement et développement durable**, la fiabilité des sources est essentielle :
- Aucun numéro d’article précis, montant d’amende ou référence de Bulletin Officiel non vérifié n’a été inventé.
- Chaque fiche dans `data/textes-juridiques.js` présente l’objet vérifié du texte, une explication accessible, un lien officiel (`sgg.gov.ma` / `environnement.gov.ma`) et une zone **« À compléter »** prête à recevoir les numéros d’articles exacts de votre cours ou du Bulletin Officiel.

---

## 6. Perspectives d’évolution vers un vrai backend

L’architecture a été pensée pour évoluer vers **Supabase** ou une API **Node.js / Express + PostgreSQL** sans réécrire les pages HTML ni le CSS :
- Remplacer les lectures/écritures `localStorage` dans **`js/storage.js`** par des requêtes `fetch()` ou le SDK Supabase.
- Remplacer la vérification `sessionStorage` dans **`js/agent-auth.js`** par une vraie authentification serveur (JWT / Supabase Auth).
- Remplacer le stockage Base64 des photos par un stockage cloud (ex. Supabase Storage ou S3).

---

## 7. Scénario conseillé pour la soutenance (5 minutes)

1. **Accueil (`index.html`)** : montrer le Hero plein cadre, scroller pour montrer la navbar flottante en pilule, présenter les 4 KPI, les 6 catégories et les cartes Avant/Après.
2. **Signalement (`pages/signalement.html`)** : cliquer sur une catégorie (ex. *Déchets*), observer l’affichage de l’organisme compétent, ajouter une photo, cliquer sur la carte Leaflet et envoyer → relever l’identifiant généré (`SR-2026-XXX`).
3. **Suivi (`pages/suivi.html`)** : cliquer sur *Suivre ce signalement* → montrer la modale, la carte et les filtres.
4. **Espace agent (`pages/agent/connexion.html`)** : se connecter avec `agent.rabat` / `ecoville2026`, retrouver le dossier sur la carte/liste, ajouter une photo « Après », passer le statut à **Traité**.
5. **Boucler la boucle** : revenir sur **Statistiques** et **Accueil** → montrer que le compteur *Traités*, le taux de résolution, les graphiques Chart.js et la galerie *Nos dernières interventions* se sont actualisés automatiquement.
6. **Volet juridique & éco-gestes** : présenter brièvement le guide de tri (`eco-gestes.html`) et les fiches **Loi 28-00 / 11-03** (`droit-environnement.html`).
7. **Astuce** : le bouton discret **« Réinitialiser les données »** dans le pied de page permet de remettre instantanément le site dans son état initial entre deux répétitions.
