/* ==========================================================================
   Ecoville Rabat — Logique de l'Espace Agent de collecte
   Gère les 3 écrans selon l'attribut <body data-agent-page="..."> :
   - connexion : formulaire d'accès, œil mot de passe, pré-remplissage
   - dashboard : KPI, carte globale Leaflet, filtres et tableau des dossiers
   - details   : traitement complet, changement de statut et photo après nettoyage
   ========================================================================== */

(function () {
  function t(key, params) {
    return window.Ecoville.I18n ? window.Ecoville.I18n.t(key, params) : key;
  }

  function getCategoryInfo(catId) {
    const raw = (window.Ecoville.CATEGORIES || []).find(function (c) {
      return c.id === catId;
    }) || { id: catId, label: catId, icon: 'alert-circle' };
    return window.Ecoville.I18n ? window.Ecoville.I18n.getCategory(raw) : raw;
  }

  function getStatusInfo(statusId, shortMode) {
    if (window.Ecoville.I18n) {
      return window.Ecoville.I18n.getStatus(statusId, shortMode);
    }
    const statuts = window.Ecoville.STATUTS || {};
    return statuts[statusId] || statuts.en_attente;
  }

  function compresserImage(file, callback) {
    const reader = new FileReader();
    reader.onload = function (loadEvent) {
      const img = new Image();
      img.onload = function () {
        const maxWidth = 900;
        let width = img.width;
        let height = img.height;
        if (width > maxWidth) {
          height = Math.round((height * maxWidth) / width);
          width = maxWidth;
        }
        const canvas = document.createElement('canvas');
        canvas.width = width;
        canvas.height = height;
        canvas.getContext('2d').drawImage(img, 0, 0, width, height);
        callback(null, canvas.toDataURL('image/jpeg', 0.78));
      };
      img.onerror = function () { callback(new Error('invalid_image')); };
      img.src = loadEvent.target.result;
    };
    reader.onerror = function () { callback(new Error('read_error')); };
    reader.readAsDataURL(file);
  }

  function bindLogoutAndUser() {
    const agent = window.Ecoville.AgentAuth.getAgent();
    const userLabel = document.getElementById('agent-user-name');
    if (agent && userLabel) {
      userLabel.textContent = t('agent.dash.teamName');
    }
    document.querySelectorAll('[data-action="agent-logout"]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        window.Ecoville.AgentAuth.logout();
      });
    });
  }

  /* ------------------------------------------------------------------------
     1. PAGE CONNEXION (pages/agent/connexion.html)
     ------------------------------------------------------------------------ */
  function initConnexion() {
    if (window.Ecoville.AgentAuth.isAuthenticated()) {
      window.location.replace('dashboard.html');
      return;
    }

    const form = document.getElementById('agent-login-form');
    const userInput = document.getElementById('login-username');
    const passInput = document.getElementById('login-password');
    const errorEl = document.getElementById('login-error');
    const toggleBtn = document.getElementById('toggle-password');
    const fillBtn = document.getElementById('btn-fill-creds');

    if (toggleBtn && passInput) {
      const updateToggleAria = function () {
        const isPass = passInput.type === 'password';
        toggleBtn.setAttribute('aria-label', t(isPass ? 'agent.login.showPassword' : 'agent.login.hidePassword'));
      };

      toggleBtn.addEventListener('click', function () {
        const isPass = passInput.type === 'password';
        passInput.type = isPass ? 'text' : 'password';
        updateToggleAria();
        toggleBtn.innerHTML = '<i data-lucide="' + (isPass ? 'eye-off' : 'eye') + '" aria-hidden="true"></i>';
        window.Ecoville.UI.refreshIcons();
      });

      document.addEventListener('ecoville:lang-changed', updateToggleAria);
    }

    if (fillBtn) {
      fillBtn.addEventListener('click', function () {
        const creds = window.Ecoville.AgentAuth.CREDENTIALS;
        userInput.value = creds.username;
        passInput.value = creds.password;
        errorEl.textContent = '';
      });
    }

    if (form) {
      form.addEventListener('submit', function (event) {
        event.preventDefault();
        errorEl.textContent = '';

        const result = window.Ecoville.AgentAuth.login(userInput.value, passInput.value);
        if (!result.success) {
          errorEl.textContent = result.error;
          passInput.focus();
          return;
        }

        window.location.href = 'dashboard.html';
      });
    }

    document.addEventListener('ecoville:lang-changed', function () {
      if (errorEl && errorEl.textContent) {
        errorEl.textContent = t('agent.login.error');
      }
    });

    window.Ecoville.UI.refreshIcons();
  }

  /* ------------------------------------------------------------------------
     2. PAGE DASHBOARD (pages/agent/dashboard.html)
     ------------------------------------------------------------------------ */
  function initDashboard() {
    if (!window.Ecoville.AgentAuth.requireAuth()) return;
    bindLogoutAndUser();

    window.Ecoville.Storage.init();

    const catFilter = document.getElementById('agent-filter-categorie');
    const statusFilter = document.getElementById('agent-filter-statut');
    const quartierFilter = document.getElementById('agent-filter-quartier');
    const searchInput = document.getElementById('agent-search');

    let agentMap = null;
    let markersLayer = null;

    function populateFilters(preserveSelection) {
      const I18n = window.Ecoville.I18n;
      const prevCat = preserveSelection ? catFilter.value : 'all';
      const prevStatus = preserveSelection ? statusFilter.value : 'all';
      const prevQuart = preserveSelection ? quartierFilter.value : 'all';

      catFilter.innerHTML = '';
      const catAll = document.createElement('option');
      catAll.value = 'all';
      catAll.textContent = t('agent.dash.filterCatAll');
      catFilter.appendChild(catAll);
      (window.Ecoville.CATEGORIES || []).forEach(function (rawCat) {
        const cat = I18n ? I18n.getCategory(rawCat) : rawCat;
        const opt = document.createElement('option');
        opt.value = cat.id;
        opt.textContent = cat.label;
        catFilter.appendChild(opt);
      });
      catFilter.value = prevCat || 'all';

      statusFilter.innerHTML = '';
      [
        { value: 'all', label: t('agent.dash.filterStatusAll') },
        { value: 'en_attente', label: t('agent.dash.filterStatusPending') },
        { value: 'en_cours', label: t('agent.dash.filterStatusProgress') },
        { value: 'traite', label: t('agent.dash.filterStatusResolved') }
      ].forEach(function (entry) {
        const opt = document.createElement('option');
        opt.value = entry.value;
        opt.textContent = entry.label;
        statusFilter.appendChild(opt);
      });
      statusFilter.value = prevStatus || 'all';

      quartierFilter.innerHTML = '';
      const qAll = document.createElement('option');
      qAll.value = 'all';
      qAll.textContent = t('agent.dash.filterDistrictAll');
      quartierFilter.appendChild(qAll);
      (window.Ecoville.QUARTIERS_RABAT || []).forEach(function (q) {
        const opt = document.createElement('option');
        opt.value = q.name;
        opt.textContent = I18n ? I18n.getDistrictLabel(q.name) : q.name;
        quartierFilter.appendChild(opt);
      });
      quartierFilter.value = prevQuart || 'all';
    }

    function renderMapOfflineFallback(container) {
      const UI = window.Ecoville.UI;
      container.innerHTML =
        '<div class="map-fallback">' +
          '<i data-lucide="wifi-off" aria-hidden="true"></i>' +
          '<strong>' + UI.escapeHTML(t('agent.dash.mapOfflineTitle')) + '</strong>' +
          '<span>' + UI.escapeHTML(t('agent.dash.mapOfflineText')) + '</span>' +
        '</div>';
      UI.refreshIcons();
    }

    function initMap() {
      const container = document.getElementById('agent-map');
      if (!container) return;

      if (!window.L) {
        renderMapOfflineFallback(container);
        return;
      }

      agentMap = window.L.map(container).setView([34.01, -6.845], 12);
      window.L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
        maxZoom: 19,
        attribution: '&copy; OpenStreetMap'
      }).addTo(agentMap);
      markersLayer = window.L.layerGroup().addTo(agentMap);
    }

    function updateMapMarkers(items) {
      if (!agentMap || !markersLayer || !window.L) return;
      markersLayer.clearLayers();

      const UI = window.Ecoville.UI;
      const I18n = window.Ecoville.I18n;
      items.forEach(function (rawItem) {
        if (typeof rawItem.latitude !== 'number' || typeof rawItem.longitude !== 'number') return;
        const item = I18n ? I18n.localizeReport(rawItem) : rawItem;
        const status = getStatusInfo(item.statut, false);
        const color = item.statut === 'traite' ? '#145C43' : (item.statut === 'en_cours' ? '#1B5E8A' : '#E9A23B');

        const circle = window.L.circleMarker([item.latitude, item.longitude], {
          radius: 9,
          color: '#FFFFFF',
          weight: 2,
          fillColor: color,
          fillOpacity: 0.92
        });

        circle.bindPopup(
          '<strong>#' + UI.escapeHTML(item.id) + '</strong><br>' +
          UI.escapeHTML(item.titre) + '<br>' +
          '<span>' + UI.escapeHTML(status.label) + '</span><br>' +
          '<a href="details.html?id=' + encodeURIComponent(item.id) + '">' + UI.escapeHTML(t('agent.dash.popupOpen')) + '</a>'
        );
        circle.addTo(markersLayer);
      });
    }

    function getFiltered() {
      const all = window.Ecoville.Storage.getAll();
      const I18n = window.Ecoville.I18n;
      const q = (searchInput.value || '').trim().toLowerCase();
      const cat = catFilter.value;
      const st = statusFilter.value;
      const quart = quartierFilter.value;

      return all.filter(function (rawItem) {
        if (cat !== 'all' && rawItem.categorie !== cat) return false;
        if (st !== 'all' && rawItem.statut !== st) return false;
        if (quart !== 'all' && rawItem.quartier !== quart) return false;
        if (q) {
          const loc = I18n ? I18n.localizeReport(rawItem) : rawItem;
          const dist = I18n ? I18n.getDistrictLabel(rawItem.quartier) : rawItem.quartier;
          const hay = [
            rawItem.id, rawItem.titre, loc.titre, rawItem.quartier, dist, rawItem.adresse, loc.adresse
          ].join(' ').toLowerCase();
          return hay.indexOf(q) !== -1;
        }
        return true;
      });
    }

    function syncStatusControls(statusVal) {
      document.querySelectorAll('[data-kpi-filter]').forEach(function (btn) {
        btn.classList.toggle('is-active', btn.getAttribute('data-kpi-filter') === statusVal);
      });
      document.querySelectorAll('[data-status-tab]').forEach(function (tab) {
        const isActive = tab.getAttribute('data-status-tab') === statusVal;
        tab.classList.toggle('is-active', isActive);
        tab.setAttribute('aria-selected', String(isActive));
      });
    }

    function render() {
      const UI = window.Ecoville.UI;
      const I18n = window.Ecoville.I18n;
      const stats = window.Ecoville.Storage.getStats();
      const filtered = getFiltered();

      const totalEl = document.getElementById('agent-kpi-total');
      const tauxEl = document.getElementById('agent-kpi-taux');
      const tauxBarEl = document.getElementById('agent-kpi-taux-bar');
      if (totalEl) totalEl.textContent = String(stats.total);
      if (tauxEl) tauxEl.textContent = stats.tauxResolution + ' %';
      if (tauxBarEl) tauxBarEl.style.width = stats.tauxResolution + '%';

      document.getElementById('agent-kpi-attente').textContent = String(stats.enAttente);
      document.getElementById('agent-kpi-encours').textContent = String(stats.enCours);
      document.getElementById('agent-kpi-traites').textContent = String(stats.traites);

      syncStatusControls(statusFilter.value);

      // Liste récente avec miniature photo et pastille de statut sans retour à la ligne
      const recentEl = document.getElementById('agent-recent-list');
      if (recentEl) {
        const recent = window.Ecoville.Storage.getAll().slice(0, 4);
        recentEl.innerHTML = recent.map(function (rawItem) {
          const item = I18n ? I18n.localizeReport(rawItem) : rawItem;
          const st = getStatusInfo(item.statut, true);
          const dist = I18n ? I18n.getDistrictLabel(item.quartier) : item.quartier;
          const photo = UI.resolveAssetPath(item.photo);
          return (
            '<a class="agent-recent-item" href="details.html?id=' + encodeURIComponent(item.id) + '">' +
              '<img class="agent-recent-item__thumb" src="' + UI.escapeHTML(photo) + '" alt="" loading="lazy">' +
              '<div class="agent-recent-item__body">' +
                '<span class="agent-recent-item__id">#' + UI.escapeHTML(item.id) + ' &bull; ' + UI.escapeHTML(dist) + '</span>' +
                '<span class="agent-recent-item__title">' + UI.escapeHTML(item.titre) + '</span>' +
              '</div>' +
              '<span class="status-pill ' + UI.escapeHTML(st.badgeClass) + '">' + UI.escapeHTML(st.label) + '</span>' +
            '</a>'
          );
        }).join('');
      }

      // Tableau filtrable
      const tbody = document.getElementById('agent-table-body');
      const emptyEl = document.getElementById('agent-empty-state');
      const countEl = document.getElementById('agent-results-count');

      countEl.textContent = filtered.length > 1
        ? t('agent.dash.countMany', { count: filtered.length })
        : t('agent.dash.countOne', { count: filtered.length });

      if (filtered.length === 0) {
        tbody.innerHTML = '';
        emptyEl.hidden = false;
      } else {
        emptyEl.hidden = true;
        tbody.innerHTML = filtered.map(function (rawItem) {
          const item = I18n ? I18n.localizeReport(rawItem) : rawItem;
          const cat = getCategoryInfo(item.categorie);
          const st = getStatusInfo(item.statut, true);
          const dist = I18n ? I18n.getDistrictLabel(item.quartier) : item.quartier;
          const photo = UI.resolveAssetPath(item.photo);

          return (
            '<tr>' +
              '<td><img class="agent-table__thumb" src="' + UI.escapeHTML(photo) + '" alt="" loading="lazy"></td>' +
              '<td class="agent-table__id">#' + UI.escapeHTML(item.id) + '</td>' +
              '<td><strong>' + UI.escapeHTML(item.titre) + '</strong><br><span style="font-size:0.78rem; color:var(--color-text-muted);">' + UI.escapeHTML(cat.label) + '</span></td>' +
              '<td>' + UI.escapeHTML(dist) + '</td>' +
              '<td>' + UI.escapeHTML(UI.formatDate(item.dateCreation)) + '</td>' +
              '<td><span class="status-pill ' + UI.escapeHTML(st.badgeClass) + '">' + UI.escapeHTML(st.label) + '</span></td>' +
              '<td><a class="btn btn-outline btn-sm" href="details.html?id=' + encodeURIComponent(item.id) + '">' + UI.escapeHTML(t('agent.dash.processBtn')) + ' <i data-lucide="arrow-right" aria-hidden="true"></i></a></td>' +
            '</tr>'
          );
        }).join('');
      }

      updateMapMarkers(filtered);
      UI.refreshIcons();
    }

    populateFilters(false);
    initMap();
    render();

    document.querySelectorAll('[data-kpi-filter]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        statusFilter.value = btn.getAttribute('data-kpi-filter');
        render();
      });
    });

    document.querySelectorAll('[data-status-tab]').forEach(function (tab) {
      tab.addEventListener('click', function () {
        statusFilter.value = tab.getAttribute('data-status-tab');
        render();
      });
    });

    searchInput.addEventListener('input', render);
    catFilter.addEventListener('change', render);
    statusFilter.addEventListener('change', render);
    quartierFilter.addEventListener('change', render);
    document.addEventListener('ecoville:data-updated', render);
    document.addEventListener('ecoville:lang-changed', function () {
      const userLabel = document.getElementById('agent-user-name');
      if (userLabel) userLabel.textContent = t('agent.dash.teamName');
      populateFilters(true);
      if (!window.L) {
        const container = document.getElementById('agent-map');
        if (container) renderMapOfflineFallback(container);
      }
      render();
    });
  }

  /* ------------------------------------------------------------------------
     3. PAGE DÉTAILS & TRAITEMENT (pages/agent/details.html)
     ------------------------------------------------------------------------ */
  function initDetails() {
    if (!window.Ecoville.AgentAuth.requireAuth()) return;
    bindLogoutAndUser();

    window.Ecoville.Storage.init();
    const UI = window.Ecoville.UI;
    const I18n = window.Ecoville.I18n;
    const params = new URLSearchParams(window.location.search);
    const id = params.get('id');
    const report = window.Ecoville.Storage.getById(id);

    const contentWrap = document.getElementById('agent-detail-content');
    const notFoundEl = document.getElementById('agent-not-found');

    if (!report) {
      if (contentWrap) contentWrap.hidden = true;
      if (notFoundEl) notFoundEl.hidden = false;
      UI.refreshIcons();
      return;
    }

    let currentRawReport = report;
    let lastSavedStatus = '';
    let photoApresDataUrl = report.photoApres || '';

    const statusSelect = document.getElementById('agent-statut');
    const noteInput = document.getElementById('agent-note');
    const statusBadge = document.getElementById('detail-status-badge');
    const afterWrap = document.getElementById('after-photo-current');
    const afterImgCurrent = document.getElementById('after-photo-current-img');
    const confirmBanner = document.getElementById('agent-confirm-banner');

    function populateStatusSelect(selectedVal) {
      if (!statusSelect) return;
      statusSelect.innerHTML = '';
      ['en_attente', 'en_cours', 'traite'].forEach(function (stId) {
        const opt = document.createElement('option');
        opt.value = stId;
        opt.textContent = getStatusInfo(stId, false).label;
        statusSelect.appendChild(opt);
      });
      statusSelect.value = selectedVal || 'en_attente';
    }

    function renderConfirmBanner(statusId) {
      confirmBanner.hidden = false;
      confirmBanner.innerHTML =
        '<i data-lucide="check-circle-2" aria-hidden="true"></i>' +
        '<div><strong>' + UI.escapeHTML(t('agent.detail.confirmTitle')) + '</strong><br>' +
        UI.escapeHTML(t('agent.detail.confirmText', { status: getStatusInfo(statusId, false).label })) + '</div>';
    }

    function renderReportHeader(rawCurrent, keepDraftNote) {
      currentRawReport = rawCurrent;
      const current = I18n ? I18n.localizeReport(rawCurrent) : rawCurrent;
      const cat = getCategoryInfo(current.categorie);
      const st = getStatusInfo(current.statut, false);
      const dist = I18n ? I18n.getDistrictLabel(current.quartier) : current.quartier;

      document.getElementById('detail-id').textContent = '#' + current.id;
      document.getElementById('detail-title').textContent = current.titre;
      document.getElementById('detail-category').textContent = cat.label;
      document.getElementById('detail-quartier').textContent = dist;
      document.getElementById('detail-adresse').textContent = current.adresse;
      document.getElementById('detail-date').textContent = UI.formatDate(current.dateCreation);
      document.getElementById('detail-description').textContent = current.description;
      document.getElementById('detail-before-photo').src = UI.resolveAssetPath(current.photo);

      statusBadge.className = 'status-pill ' + st.badgeClass;
      statusBadge.innerHTML = '<i data-lucide="' + UI.escapeHTML(st.icon) + '" aria-hidden="true"></i>' + UI.escapeHTML(st.label);

      populateStatusSelect(keepDraftNote ? statusSelect.value : current.statut);
      if (!keepDraftNote) {
        noteInput.value = current.noteAgent || '';
      }

      if (current.photoApres) {
        afterImgCurrent.src = UI.resolveAssetPath(current.photoApres);
        afterWrap.hidden = false;
      } else {
        afterWrap.hidden = true;
      }

      const osmLink = document.getElementById('detail-osm-link');
      if (osmLink && typeof current.latitude === 'number' && typeof current.longitude === 'number') {
        osmLink.href = 'https://www.openstreetmap.org/?mlat=' + current.latitude + '&mlon=' + current.longitude + '#map=16/' + current.latitude + '/' + current.longitude;
        osmLink.hidden = false;
      }
      UI.refreshIcons();
    }

    renderReportHeader(report, false);

    // Carte Leaflet de localisation
    const mapContainer = document.getElementById('agent-detail-map');
    const point = (typeof report.latitude === 'number' && typeof report.longitude === 'number')
      ? [report.latitude, report.longitude]
      : [34.0209, -6.8416];
    let detailMarker = null;

    if (mapContainer && window.L) {
      const locInitial = I18n ? I18n.localizeReport(report) : report;
      const distInitial = I18n ? I18n.getDistrictLabel(report.quartier) : report.quartier;
      const map = window.L.map(mapContainer).setView(point, 15);
      window.L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
        maxZoom: 19,
        attribution: '&copy; OpenStreetMap'
      }).addTo(map);
      detailMarker = window.L.marker(point).addTo(map).bindPopup(UI.escapeHTML(distInitial + ' — ' + locInitial.adresse)).openPopup();
    } else if (mapContainer) {
      mapContainer.innerHTML =
        '<div class="map-fallback">' +
          '<i data-lucide="map-pin" aria-hidden="true"></i>' +
          '<span>' + UI.escapeHTML(t('agent.detail.mapCoords', { lat: point[0].toFixed(4), lng: point[1].toFixed(4) })) + '</span>' +
        '</div>';
    }

    // Upload photo « Après nettoyage »
    const dropzone = document.getElementById('after-dropzone');
    const input = document.getElementById('after-photo-input');
    const previewBox = document.getElementById('after-preview-box');
    const previewImg = document.getElementById('after-preview-img');
    const changeBtn = document.getElementById('btn-change-after');
    const removeBtn = document.getElementById('btn-remove-after');
    const errorPhoto = document.getElementById('error-after-photo');

    function showAfterPreview(dataUrl) {
      photoApresDataUrl = dataUrl;
      previewImg.src = dataUrl;
      dropzone.hidden = true;
      previewBox.hidden = false;
      errorPhoto.textContent = '';
    }

    function clearAfterPreview() {
      photoApresDataUrl = '';
      input.value = '';
      previewImg.src = '';
      previewBox.hidden = true;
      dropzone.hidden = false;
    }

    if (report.photoApres) {
      showAfterPreview(report.photoApres);
    }

    function handleAfterFile(file) {
      if (!file || !file.type || file.type.indexOf('image/') !== 0) {
        errorPhoto.textContent = t('agent.detail.errPhotoType');
        return;
      }
      compresserImage(file, function (err, dataUrl) {
        if (err) {
          errorPhoto.textContent = t('agent.detail.errPhotoRead');
          return;
        }
        showAfterPreview(dataUrl);
      });
    }

    dropzone.addEventListener('click', function () { input.click(); });
    input.addEventListener('change', function () {
      if (input.files && input.files[0]) handleAfterFile(input.files[0]);
    });
    dropzone.addEventListener('dragover', function (e) { e.preventDefault(); dropzone.classList.add('is-dragover'); });
    dropzone.addEventListener('dragleave', function () { dropzone.classList.remove('is-dragover'); });
    dropzone.addEventListener('drop', function (e) {
      e.preventDefault();
      dropzone.classList.remove('is-dragover');
      if (e.dataTransfer && e.dataTransfer.files && e.dataTransfer.files[0]) handleAfterFile(e.dataTransfer.files[0]);
    });
    changeBtn.addEventListener('click', function () { input.click(); });
    removeBtn.addEventListener('click', clearAfterPreview);

    function saveUpdate(forcedStatus) {
      const nextStatus = forcedStatus || statusSelect.value;
      const result = window.Ecoville.Storage.update(report.id, {
        statut: nextStatus,
        noteAgent: noteInput.value.trim(),
        photoApres: photoApresDataUrl
      });

      if (!result.success) {
        UI.showToast(t('agent.detail.toastStorageFull'), 'warning');
        return;
      }

      lastSavedStatus = nextStatus;
      renderReportHeader(result.report, false);
      renderConfirmBanner(nextStatus);
      UI.showToast(t('agent.detail.toastUpdated', { id: report.id }), 'success');
      UI.refreshIcons();
    }

    document.getElementById('agent-update-form').addEventListener('submit', function (event) {
      event.preventDefault();
      saveUpdate();
    });

    document.getElementById('btn-confirm-resolve').addEventListener('click', function () {
      saveUpdate('traite');
    });

    document.addEventListener('ecoville:lang-changed', function () {
      const userLabel = document.getElementById('agent-user-name');
      if (userLabel) userLabel.textContent = t('agent.dash.teamName');
      renderReportHeader(currentRawReport, true);
      if (detailMarker) {
        const loc = I18n ? I18n.localizeReport(currentRawReport) : currentRawReport;
        const dist = I18n ? I18n.getDistrictLabel(currentRawReport.quartier) : currentRawReport.quartier;
        detailMarker.setPopupContent(UI.escapeHTML(dist + ' — ' + loc.adresse));
      }
      if (lastSavedStatus && !confirmBanner.hidden) {
        renderConfirmBanner(lastSavedStatus);
      }
    });
  }

  document.addEventListener('DOMContentLoaded', function () {
    const page = document.body.getAttribute('data-agent-page');
    if (page === 'connexion') initConnexion();
    else if (page === 'dashboard') initDashboard();
    else if (page === 'details') initDetails();
  });
})();
