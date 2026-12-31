/* ==========================================================================
   Ecoville Rabat — Logique de la page d'accueil (index.html)
   Alimente dynamiquement :
   - Les 4 indicateurs clés (KPI)
   - Les 6 catégories de pollution interactives
   - Les 3 dernières interventions traitées (Avant / Après)
   ========================================================================== */

(function () {
  const CATEGORY_TONES = {
    dechets: 'green',
    eau: 'blue',
    air: 'green',
    littoral: 'blue',
    sonore: 'amber',
    autres: 'green'
  };

  function t(key, params) {
    return window.Ecoville.I18n ? window.Ecoville.I18n.t(key, params) : key;
  }

  function getCategoryLabel(catId) {
    const categories = window.Ecoville.CATEGORIES || [];
    const found = categories.find(function (c) { return c.id === catId; });
    if (!found) return catId;
    return window.Ecoville.I18n ? window.Ecoville.I18n.getCategory(found).label : found.label;
  }

  function updateHomeStats(stats) {
    const totalEl = document.getElementById('stat-total');
    const traitesEl = document.getElementById('stat-traites');
    const attenteEl = document.getElementById('stat-attente');
    const tauxEl = document.getElementById('stat-taux');
    const tauxBarEl = document.getElementById('stat-taux-bar');
    const tauxTrackEl = document.getElementById('stat-taux-track');

    if (totalEl) totalEl.textContent = String(stats.total);
    if (traitesEl) traitesEl.textContent = String(stats.traites);
    if (attenteEl) attenteEl.textContent = String(stats.enAttente);
    if (tauxEl) tauxEl.textContent = stats.tauxResolution + ' %';
    if (tauxBarEl) tauxBarEl.style.width = stats.tauxResolution + '%';
    if (tauxTrackEl) tauxTrackEl.setAttribute('aria-valuenow', String(stats.tauxResolution));
  }

  function renderCategoriesGrid() {
    const container = document.getElementById('categories-grid');
    if (!container) return;

    const categories = window.Ecoville.CATEGORIES || [];
    const UI = window.Ecoville.UI;
    const I18n = window.Ecoville.I18n;

    container.innerHTML = categories.map(function (rawCat) {
      const cat = I18n ? I18n.getCategory(rawCat) : rawCat;
      const tone = CATEGORY_TONES[cat.id] || 'green';
      const safeId = encodeURIComponent(cat.id);
      const imageSrc = UI.resolveAssetPath(cat.cardImage || cat.defaultImage);
      const shortDesc = cat.shortDescription || cat.description;

      return (
        '<a class="category-card" data-tone="' + tone + '" data-cat="' + UI.escapeHTML(cat.id) + '" href="pages/signalement.html?categorie=' + safeId + '">' +
          '<div class="category-card__content">' +
            '<span class="category-card__icon" aria-hidden="true">' +
              '<i data-lucide="' + UI.escapeHTML(cat.icon) + '"></i>' +
            '</span>' +
            '<h3 class="category-card__title">' + UI.escapeHTML(cat.label) + '</h3>' +
            '<p class="category-card__desc">' + UI.escapeHTML(shortDesc) + '</p>' +
            '<span class="category-card__action">' +
              UI.escapeHTML(t('home.cat.action')) +
              '<i data-lucide="arrow-right" aria-hidden="true"></i>' +
            '</span>' +
          '</div>' +
          '<div class="category-card__media">' +
            '<img class="category-card__img" src="' + UI.escapeHTML(imageSrc) + '" alt="' + UI.escapeHTML(cat.label) + '" loading="lazy">' +
            '<svg class="category-card__curve" viewBox="0 0 36 220" preserveAspectRatio="none" aria-hidden="true">' +
              '<path d="M0 0 H28 Q-6 110 28 220 H0 Z" fill="#FFFFFF"></path>' +
              '<path class="category-card__ribbon" d="M28 0 Q-6 110 28 220 H36 Q2 110 36 0 Z"></path>' +
            '</svg>' +
          '</div>' +
        '</a>'
      );
    }).join('');
  }

  function renderInterventionsGrid(reports) {
    const container = document.getElementById('interventions-grid');
    if (!container) return;

    const UI = window.Ecoville.UI;
    const I18n = window.Ecoville.I18n;
    const treated = reports
      .filter(function (item) { return item.statut === 'traite'; })
      .sort(function (a, b) {
        return new Date(b.dateMiseAJour || b.dateCreation).getTime() - new Date(a.dateMiseAJour || a.dateCreation).getTime();
      })
      .slice(0, 3);

    if (treated.length === 0) {
      container.innerHTML =
        '<article class="card">' +
          '<p>' + UI.escapeHTML(t('home.interventions.empty')) + '</p>' +
        '</article>';
      return;
    }

    const resolvedLabel = I18n ? I18n.getStatus('traite').label : 'Traité';

    container.innerHTML = treated.map(function (rawItem) {
      const item = I18n ? I18n.localizeReport(rawItem) : rawItem;
      const photoAvant = UI.resolveAssetPath(item.photo);
      const photoApres = UI.resolveAssetPath(item.photoApres || item.photo);
      const catLabel = getCategoryLabel(item.categorie);
      const districtLabel = I18n ? I18n.getDistrictLabel(item.quartier) : item.quartier;
      const dateStr = UI.formatDate(item.dateMiseAJour || item.dateCreation);
      const safeId = encodeURIComponent(item.id);
      const note = item.noteAgent || t('home.interventions.defaultNote');

      return (
        '<article class="intervention-card">' +
          '<div class="before-after">' +
            '<div class="before-after__panel">' +
              '<img class="before-after__img" src="' + UI.escapeHTML(photoAvant) + '" alt="' + UI.escapeHTML(t('home.interventions.beforeAlt', { title: item.titre })) + '" loading="lazy">' +
              '<span class="before-after__tag">' + UI.escapeHTML(t('home.interventions.before')) + '</span>' +
            '</div>' +
            '<span class="before-after__divider" aria-hidden="true">' +
              '<i data-lucide="arrow-right"></i>' +
            '</span>' +
            '<div class="before-after__panel">' +
              '<img class="before-after__img" src="' + UI.escapeHTML(photoApres) + '" alt="' + UI.escapeHTML(t('home.interventions.afterAlt', { title: item.titre })) + '" loading="lazy">' +
              '<span class="before-after__tag before-after__tag--after">' + UI.escapeHTML(t('home.interventions.after')) + '</span>' +
            '</div>' +
          '</div>' +
          '<div class="intervention-card__body">' +
            '<div class="intervention-card__meta">' +
              '<span class="intervention-card__location">' +
                '<i data-lucide="map-pin" aria-hidden="true"></i>' +
                UI.escapeHTML(districtLabel) +
              '</span>' +
              '<span class="status-pill badge--resolved">' +
                '<i data-lucide="check-circle-2" aria-hidden="true"></i>' +
                UI.escapeHTML(resolvedLabel) +
              '</span>' +
            '</div>' +
            '<h3 class="intervention-card__title">' + UI.escapeHTML(item.titre) + '</h3>' +
            '<p class="intervention-card__note">' + UI.escapeHTML(note) + '</p>' +
            '<div class="intervention-card__footer">' +
              '<span class="intervention-card__date">' +
                '<i data-lucide="calendar" aria-hidden="true"></i>' +
                UI.escapeHTML(dateStr) + ' &bull; ' + UI.escapeHTML(catLabel) +
              '</span>' +
              '<a class="text-link" href="pages/suivi.html?id=' + safeId + '">' + UI.escapeHTML(t('home.interventions.details')) + ' <i data-lucide="arrow-right" aria-hidden="true"></i></a>' +
            '</div>' +
          '</div>' +
        '</article>'
      );
    }).join('');
  }

  function refreshHome() {
    if (!window.Ecoville.Storage) return;
    window.Ecoville.Storage.init();
    const stats = window.Ecoville.Storage.getStats();
    const reports = window.Ecoville.Storage.getAll();

    updateHomeStats(stats);
    renderCategoriesGrid(stats);
    renderInterventionsGrid(reports);
    window.Ecoville.UI.refreshIcons();
  }

  document.addEventListener('DOMContentLoaded', function () {
    refreshHome();
    document.addEventListener('ecoville:data-updated', refreshHome);
    document.addEventListener('ecoville:lang-changed', refreshHome);
  });
})();
