/* ==========================================================================
   Ecoville Rabat — Logique de la page de suivi (pages/suivi.html)
   Gère la recherche instantanée, les filtres combinés (catégorie + statut),
   l'affichage de la liste et la modale détaillée avec mini-carte Leaflet.
   ========================================================================== */

(function () {
  let detailMap = null;
  let detailMarker = null;

  function getCategoryInfo(catId) {
    return (window.Ecoville.CATEGORIES || []).find(function (c) {
      return c.id === catId;
    }) || { id: catId, label: catId, icon: 'alert-circle', autoriteCompetente: 'Commune de Rabat' };
  }

  function getStatusInfo(statusId) {
    const statuts = window.Ecoville.STATUTS || {};
    return statuts[statusId] || statuts.en_attente || {
      label: 'En attente',
      badgeClass: 'badge--pending',
      icon: 'clock'
    };
  }

  /**
   * Peuple la liste déroulante des catégories depuis data/signalements.js.
   */
  function populateCategoryFilter() {
    const select = document.getElementById('filter-categorie');
    if (!select) return;

    (window.Ecoville.CATEGORIES || []).forEach(function (cat) {
      const option = document.createElement('option');
      option.value = cat.id;
      option.textContent = cat.label;
      select.appendChild(option);
    });
  }

  /**
   * Filtre les signalements selon le texte saisi, la catégorie et le statut.
   */
  function getFilteredReports() {
    const all = window.Ecoville.Storage.getAll();
    const searchVal = (document.getElementById('search-input').value || '').trim().toLowerCase();
    const catVal = document.getElementById('filter-categorie').value;
    const statusVal = document.getElementById('filter-statut').value;

    return all.filter(function (item) {
      if (catVal !== 'all' && item.categorie !== catVal) return false;
      if (statusVal !== 'all' && item.statut !== statusVal) return false;

      if (searchVal) {
        const haystack = [
          item.id,
          item.titre,
          item.description,
          item.quartier,
          item.adresse,
          getCategoryInfo(item.categorie).label
        ].join(' ').toLowerCase();
        return haystack.indexOf(searchVal) !== -1;
      }

      return true;
    });
  }

  /**
   * Affiche la liste des signalements filtrés.
   */
  function renderReportsList() {
    const listEl = document.getElementById('reports-list');
    const emptyEl = document.getElementById('empty-state');
    const countEl = document.getElementById('results-count');
    const UI = window.Ecoville.UI;

    const filtered = getFilteredReports();

    if (countEl) {
      countEl.textContent = filtered.length > 1
        ? filtered.length + ' signalements affichés'
        : filtered.length + ' signalement affiché';
    }

    if (filtered.length === 0) {
      listEl.innerHTML = '';
      emptyEl.hidden = false;
      UI.refreshIcons();
      return;
    }

    emptyEl.hidden = true;

    listEl.innerHTML = filtered.map(function (item) {
      const cat = getCategoryInfo(item.categorie);
      const status = getStatusInfo(item.statut);
      const photoUrl = UI.resolveAssetPath(item.photo);
      const dateStr = UI.formatDate(item.dateCreation);

      return (
        '<article class="report-row">' +
          '<img class="report-row__thumb" src="' + UI.escapeHTML(photoUrl) + '" alt="' + UI.escapeHTML(item.titre) + '" loading="lazy">' +
          '<div class="report-row__body">' +
            '<div class="report-row__top">' +
              '<span class="report-row__id">#' + UI.escapeHTML(item.id) + '</span>' +
              '<span class="badge badge--blue">' +
                '<i data-lucide="' + UI.escapeHTML(cat.icon) + '" aria-hidden="true"></i>' +
                UI.escapeHTML(cat.label) +
              '</span>' +
            '</div>' +
            '<h2 class="report-row__title">' + UI.escapeHTML(item.titre) + '</h2>' +
            '<p class="report-row__desc">' + UI.escapeHTML(item.description) + '</p>' +
            '<div class="report-row__meta">' +
              '<span class="report-row__meta-item">' +
                '<i data-lucide="map-pin" aria-hidden="true"></i>' +
                UI.escapeHTML(item.quartier) +
              '</span>' +
              '<span class="report-row__meta-item">' +
                '<i data-lucide="calendar" aria-hidden="true"></i>' +
                UI.escapeHTML(dateStr) +
              '</span>' +
            '</div>' +
          '</div>' +
          '<div class="report-row__actions">' +
            '<span class="status-pill ' + UI.escapeHTML(status.badgeClass) + '">' +
              '<i data-lucide="' + UI.escapeHTML(status.icon) + '" aria-hidden="true"></i>' +
              UI.escapeHTML(status.label) +
            '</span>' +
            '<button type="button" class="btn btn-outline btn-sm" data-open-id="' + UI.escapeHTML(item.id) + '">' +
              '<span>Voir détails</span>' +
              '<i data-lucide="arrow-right" aria-hidden="true"></i>' +
            '</button>' +
          '</div>' +
        '</article>'
      );
    }).join('');

    listEl.querySelectorAll('[data-open-id]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        openDetailModal(btn.getAttribute('data-open-id'));
      });
    });

    UI.refreshIcons();
  }

  /**
   * Initialise ou met à jour la mini-carte Leaflet dans la modale.
   */
  function updateDetailMap(lat, lng, label) {
    const container = document.getElementById('detail-map');
    if (!container) return;

    const validCoords = typeof lat === 'number' && !isNaN(lat) && typeof lng === 'number' && !isNaN(lng);
    const point = validCoords ? [lat, lng] : [34.0209, -6.8416];

    if (!window.L) {
      container.innerHTML =
        '<div class="map-fallback">' +
          '<i data-lucide="map-pin" aria-hidden="true"></i>' +
          '<strong>' + window.Ecoville.UI.escapeHTML(label) + '</strong>' +
          '<span>Coordonnées : ' + point[0].toFixed(4) + ', ' + point[1].toFixed(4) + '</span>' +
        '</div>';
      window.Ecoville.UI.refreshIcons();
      return;
    }

    if (!detailMap) {
      detailMap = window.L.map(container).setView(point, 14);
      window.L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
        maxZoom: 19,
        attribution: '&copy; OpenStreetMap'
      }).addTo(detailMap);
    } else {
      detailMap.setView(point, 14);
    }

    if (detailMarker) {
      detailMarker.setLatLng(point);
    } else {
      detailMarker = window.L.marker(point).addTo(detailMap);
    }
    detailMarker.bindPopup(window.Ecoville.UI.escapeHTML(label)).openPopup();

    // Force Leaflet à recalculer les dimensions une fois la modale visible
    window.setTimeout(function () {
      if (detailMap) detailMap.invalidateSize();
    }, 120);
  }

  /**
   * Ouvre la fenêtre modale avec toutes les informations d'un signalement.
   */
  function openDetailModal(id) {
    const report = window.Ecoville.Storage.getById(id);
    if (!report) return;

    const UI = window.Ecoville.UI;
    const cat = getCategoryInfo(report.categorie);
    const status = getStatusInfo(report.statut);

    const modal = document.getElementById('detail-modal');
    const badgesEl = document.getElementById('modal-badges');
    const titleEl = document.getElementById('modal-title');
    const photosEl = document.getElementById('modal-photos');
    const metaEl = document.getElementById('modal-meta');
    const descEl = document.getElementById('modal-description');
    const noteWrap = document.getElementById('modal-note-wrap');
    const noteEl = document.getElementById('modal-note');

    badgesEl.innerHTML =
      '<span class="badge badge--blue">' + UI.escapeHTML('#' + report.id) + '</span>' +
      '<span class="badge badge--green">' + UI.escapeHTML(cat.label) + '</span>' +
      '<span class="status-pill ' + UI.escapeHTML(status.badgeClass) + '">' + UI.escapeHTML(status.label) + '</span>';

    titleEl.textContent = report.titre;

    const photoAvant = UI.resolveAssetPath(report.photo);
    if (report.photoApres) {
      const photoApres = UI.resolveAssetPath(report.photoApres);
      photosEl.className = 'modal-photos';
      photosEl.innerHTML =
        '<figure class="modal-photo-card">' +
          '<img src="' + UI.escapeHTML(photoAvant) + '" alt="Photo avant intervention">' +
          '<figcaption>Avant intervention</figcaption>' +
        '</figure>' +
        '<figure class="modal-photo-card modal-photo-card--after">' +
          '<img src="' + UI.escapeHTML(photoApres) + '" alt="Photo après nettoyage">' +
          '<figcaption>Après nettoyage</figcaption>' +
        '</figure>';
    } else {
      photosEl.className = 'modal-photos modal-photos--single';
      photosEl.innerHTML =
        '<figure class="modal-photo-card">' +
          '<img src="' + UI.escapeHTML(photoAvant) + '" alt="Photo du signalement">' +
          '<figcaption>Photo jointe au signalement</figcaption>' +
        '</figure>';
    }

    metaEl.innerHTML =
      '<div class="detail-meta-item"><dt>Quartier</dt><dd>' + UI.escapeHTML(report.quartier) + '</dd></div>' +
      '<div class="detail-meta-item"><dt>Date de création</dt><dd>' + UI.escapeHTML(UI.formatDate(report.dateCreation)) + '</dd></div>' +
      '<div class="detail-meta-item"><dt>Adresse / repère</dt><dd>' + UI.escapeHTML(report.adresse) + '</dd></div>' +
      '<div class="detail-meta-item"><dt>Organisme compétent</dt><dd>' + UI.escapeHTML(cat.autoriteCompetente || 'Commune de Rabat') + '</dd></div>';

    descEl.textContent = report.description;

    if (report.noteAgent) {
      noteEl.textContent = report.noteAgent;
      noteWrap.hidden = false;
    } else {
      noteWrap.hidden = true;
    }

    modal.hidden = false;
    document.body.style.overflow = 'hidden';
    updateDetailMap(report.latitude, report.longitude, report.quartier + ' — ' + report.adresse);
    document.getElementById('modal-close').focus();
    UI.refreshIcons();
  }

  function closeDetailModal() {
    const modal = document.getElementById('detail-modal');
    if (modal) {
      modal.hidden = true;
      document.body.style.overflow = '';
    }
  }

  function resetFilters() {
    document.getElementById('search-input').value = '';
    document.getElementById('filter-categorie').value = 'all';
    document.getElementById('filter-statut').value = 'all';
    renderReportsList();
  }

  document.addEventListener('DOMContentLoaded', function () {
    window.Ecoville.Storage.init();
    populateCategoryFilter();
    renderReportsList();

    document.getElementById('search-input').addEventListener('input', renderReportsList);
    document.getElementById('filter-categorie').addEventListener('change', renderReportsList);
    document.getElementById('filter-statut').addEventListener('change', renderReportsList);
    document.getElementById('btn-reset-filters').addEventListener('click', resetFilters);
    document.getElementById('btn-empty-reset').addEventListener('click', resetFilters);

    document.getElementById('modal-close').addEventListener('click', closeDetailModal);
    document.getElementById('detail-modal').addEventListener('click', function (event) {
      if (event.target.id === 'detail-modal') {
        closeDetailModal();
      }
    });
    document.addEventListener('keydown', function (event) {
      if (event.key === 'Escape') {
        closeDetailModal();
      }
    });

    document.addEventListener('ecoville:data-updated', renderReportsList);

    // Ouvre automatiquement la modale si l'URL contient ?id=SR-2026-...
    const params = new URLSearchParams(window.location.search);
    const idParam = params.get('id');
    if (idParam) {
      openDetailModal(idParam);
    }
  });
})();
