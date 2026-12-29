# Ecoville Rabat — Plateforme numérique citoyenne

Plateforme web de sensibilisation à la protection de l’environnement, de signalement des pollutions et de promotion du tri et du recyclage à Rabat (Maroc), réalisée dans le cadre du **Master Droit de l’environnement et développement durable**.

## Technologies utilisées

- **HTML5** (structure sémantique et accessible)
- **CSS3** (variables `:root`, Flexbox, Grid, responsive tablette & mobile)
- **JavaScript Vanilla** (DOM, `LocalStorage`, `SessionStorage`, validation, compression photo `<canvas>`)
- Bibliothèques légères via CDN : **Lucide Icons**, **Leaflet** (cartes interactives), **Chart.js** (graphiques)

## Pages de la plateforme

- **Accueil** : `index.html`
- **Faire un signalement** : `pages/signalement.html` (formulaire, photo, carte Leaflet)
- **Suivi des signalements** : `pages/suivi.html` (recherche, filtres, modale avec mini-carte)
- **Éco-gestes** : `pages/eco-gestes.html` (7 thématiques et guide du tri sélectif)
- **Droit de l’environnement** : `pages/droit-environnement.html` (principes, droits/obligations, Lois n° 28-00 et n° 11-03, autorités compétentes)
- **Tableau de bord environnemental** : `pages/statistiques.html` (KPI dynamiques et graphiques Chart.js)
- **Espace agent** : `pages/agent/connexion.html` (`agent.rabat` / `ecoville2026`), `dashboard.html` et `details.html`

## Lancer le projet en local

Ouvrez simplement `index.html` dans votre navigateur ou utilisez **Live Server** (VS Code).

## Documentation de soutenance

Consultez [RAPPORT_SOUTENANCE.md](RAPPORT_SOUTENANCE.md) pour le détail complet de l’architecture, du code HTML/CSS/JS et du scénario de présentation.
