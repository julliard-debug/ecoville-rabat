/* ==========================================================================
   Ecoville Rabat — Logique de l'Espace Agent de collecte
   Gère les 3 écrans selon l'attribut <body data-agent-page="..."> :
   - connexion : formulaire d'accès, œil mot de passe, pré-remplissage
   - dashboard : KPI, carte globale Leaflet, filtres et tableau des dossiers
   - details   : traitement complet, changement de statut et photo après nettoyage
   ========================================================================== */

(function () {
  function getCategoryInfo(catId) {
    return (window.Ecoville.CATEGORIES || []).find(function (c) {
      return c.id === catId;
    }) || { id: catId, label: catId, icon: 'alert-circle' };
  }

  function getStatusInfo(statusId) {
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
      userLabel.textContent = agent.fullName;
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
      toggleBtn.addEventListener('click', function () {
        const isPass = passInput.type === 'password';
        passInput.type = isPass ? 'text' : 'password';
        toggleBtn.setAttribute('aria-label', isPass ? 'Masquer le mot de passe' : 'Afficher le mot de passe');
        toggleBtn.innerHTML = '<i data-lucide="' + (isPass ? 'eye-off' : 'eye') + '" aria-hidden="true"></i>';
        window.Ecoville.UI.refreshIcons();
      });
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

    // Remplissage des filtres
    (window.Ecoville.CATEGORIES || []).forEach(function (cat) {
      const opt = document.createElement('option');
      opt.value = cat.id;
      opt.textContent = cat.label;
      catFilter.appendChild(opt);
    });

    (window.Ecoville.QUARTIERS_RABAT || []).forEach(function (q) {
      const opt = document.createElement('option');
      opt.value = q.name;
      opt.textContent = q.name;
      quartierFilter.appendChild(opt);
    });

    function initMap() {
      const container = document.getElementById('agent-map');
      if (!container) return;

      if (!window.L) {
        container.innerHTML =
          '<div class="map-fallback">' +
            '<i data-lucide="wifi-off" aria-hidden="true"></i>' +
            '<strong>Carte indisponible hors ligne</strong>' +
            '<span>La liste des signalements reste accessible ci-dessous.</span>' +
          '</div>';
        window.Ecoville.UI.refreshIcons();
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
      items.forEach(function (item) {
        if (typeof item.latitude !== 'number' || typeof item.longitude !== 'number') return;
        const status = getStatusInfo(item.statut);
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
          '<a href="details.html?id=' + encodeURIComponent(item.id) + '">Ouvrir le dossier →</a>'
        );
        circle.addTo(markersLayer);
      });
    }

    function getFiltered() {
      const all = window.Ecoville.Storage.getAll();
      const q = (searchInput.value || '').trim().toLowerCase();
      const cat = catFilter.value;
      const st = statusFilter.value;
      const quart = quartierFilter.value;

      return all.filter(function (item) {
        if (cat !== 'all' && item.categorie !== cat) return false;
        if (st !== 'all' && item.statut !== st) return false;
        if (quart !== 'all' && item.quartier !== quart) return false;
        if (q) {
          const hay = [item.id, item.titre, item.quartier, item.adresse].join(' ').toLowerCase();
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
        recentEl.innerHTML = recent.map(function (item) {
          const st = getStatusInfo(item.statut);
          const photo = UI.resolveAssetPath(item.photo);
          const shortStatus = item.statut === 'en_cours' ? 'En cours' : st.label;
          return (
            '<a class="agent-recent-item" href="details.html?id=' + encodeURIComponent(item.id) + '">' +
              '<img class="agent-recent-item__thumb" src="' + UI.escapeHTML(photo) + '" alt="" loading="lazy">' +
              '<div class="agent-recent-item__body">' +
                '<span class="agent-recent-item__id">#' + UI.escapeHTML(item.id) + ' &bull; ' + UI.escapeHTML(item.quartier) + '</span>' +
                '<span class="agent-recent-item__title">' + UI.escapeHTML(item.titre) + '</span>' +
              '</div>' +
              '<span class="status-pill ' + UI.escapeHTML(st.badgeClass) + '">' + UI.escapeHTML(shortStatus) + '</span>' +
            '</a>'
          );
        }).join('');
      }

      // Tableau filtrable
      const tbody = document.getElementById('agent-table-body');
      const emptyEl = document.getElementById('agent-empty-state');
      const countEl = document.getElementById('agent-results-count');

      countEl.textContent = filtered.length > 1
        ? filtered.length + ' dossiers'
        : filtered.length + ' dossier';

      if (filtered.length === 0) {
        tbody.innerHTML = '';
        emptyEl.hidden = false;
      } else {
        emptyEl.hidden = true;
        tbody.innerHTML = filtered.map(function (item) {
          const cat = getCategoryInfo(item.categorie);
          const st = getStatusInfo(item.statut);
          const shortStatus = item.statut === 'en_cours' ? 'En cours' : st.label;
          const photo = UI.resolveAssetPath(item.photo);

          return (
            '<tr>' +
              '<td><img class="agent-table__thumb" src="' + UI.escapeHTML(photo) + '" alt="" loading="lazy"></td>' +
              '<td class="agent-table__id">#' + UI.escapeHTML(item.id) + '</td>' +
              '<td><strong>' + UI.escapeHTML(item.titre) + '</strong><br><span style="font-size:0.78rem; color:var(--color-text-muted);">' + UI.escapeHTML(cat.label) + '</span></td>' +
              '<td>' + UI.escapeHTML(item.quartier) + '</td>' +
              '<td>' + UI.escapeHTML(UI.formatDate(item.dateCreation)) + '</td>' +
              '<td><span class="status-pill ' + UI.escapeHTML(st.badgeClass) + '">' + UI.escapeHTML(shortStatus) + '</span></td>' +
              '<td><a class="btn btn-outline btn-sm" href="details.html?id=' + encodeURIComponent(item.id) + '">Traiter <i data-lucide="arrow-right" aria-hidden="true"></i></a></td>' +
            '</tr>'
          );
        }).join('');
      }

      updateMapMarkers(filtered);
      UI.refreshIcons();
    }

    initMap();
    render();

    // Synchronisation KPI cliquables et onglets rapides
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
  }

  /* ------------------------------------------------------------------------
     3. PAGE DÉTAILS & TRAITEMENT (pages/agent/details.html)
     ------------------------------------------------------------------------ */
  function initDetails() {
    if (!window.Ecoville.AgentAuth.requireAuth()) return;
    bindLogoutAndUser();

    window.Ecoville.Storage.init();
    const UI = window.Ecoville.UI;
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

    let photoApresDataUrl = report.photoApres || '';

    const statusSelect = document.getElementById('agent-statut');
    const noteInput = document.getElementById('agent-note');
    const statusBadge = document.getElementById('detail-status-badge');
    const afterWrap = document.getElementById('after-photo-current');
    const afterImgCurrent = document.getElementById('after-photo-current-img');
    const confirmBanner = document.getElementById('agent-confirm-banner');

    function renderReportHeader(current) {
      const cat = getCategoryInfo(current.categorie);
      const st = getStatusInfo(current.statut);

      document.getElementById('detail-id').textContent = '#' + current.id;
      document.getElementById('detail-title').textContent = current.titre;
      document.getElementById('detail-category').textContent = cat.label;
      document.getElementById('detail-quartier').textContent = current.quartier;
      document.getElementById('detail-adresse').textContent = current.adresse;
      document.getElementById('detail-date').textContent = UI.formatDate(current.dateCreation);
      document.getElementById('detail-description').textContent = current.description;
      document.getElementById('detail-before-photo').src = UI.resolveAssetPath(current.photo);

      statusBadge.className = 'status-pill ' + st.badgeClass;
      statusBadge.innerHTML = '<i data-lucide="' + UI.escapeHTML(st.icon) + '" aria-hidden="true"></i>' + UI.escapeHTML(st.label);

      statusSelect.value = current.statut;
      noteInput.value = current.noteAgent || '';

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

    renderReportHeader(report);

    // Carte Leaflet de localisation
    const mapContainer = document.getElementById('agent-detail-map');
    const point = (typeof report.latitude === 'number' && typeof report.longitude === 'number')
      ? [report.latitude, report.longitude]
      : [34.0209, -6.8416];

    if (mapContainer && window.L) {
      const map = window.L.map(mapContainer).setView(point, 15);
      window.L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
        maxZoom: 19,
        attribution: '&copy; OpenStreetMap'
      }).addTo(map);
      window.L.marker(point).addTo(map).bindPopup(UI.escapeHTML(report.quartier + ' — ' + report.adresse)).openPopup();
    } else if (mapContainer) {
      mapContainer.innerHTML =
        '<div class="map-fallback">' +
          '<i data-lucide="map-pin" aria-hidden="true"></i>' +
          '<span>Coordonnées : ' + point[0].toFixed(4) + ', ' + point[1].toFixed(4) + '</span>' +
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
        errorPhoto.textContent = 'Veuillez sélectionner une image valide.';
        return;
      }
      compresserImage(file, function (err, dataUrl) {
        if (err) {
          errorPhoto.textContent = 'Impossible de lire cette image.';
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
        UI.showToast('Impossible d’enregistrer la modification (stockage saturé).', 'warning');
        return;
      }

      renderReportHeader(result.report);
      confirmBanner.hidden = false;
      confirmBanner.innerHTML =
        '<i data-lucide="check-circle-2" aria-hidden="true"></i>' +
        '<div><strong>Dossier mis à jour</strong><br>Le statut « ' + UI.escapeHTML(getStatusInfo(nextStatus).label) + ' » est désormais visible côté citoyen.</div>';
      UI.showToast('Signalement #' + report.id + ' mis à jour.', 'success');
      UI.refreshIcons();
    }

    document.getElementById('agent-update-form').addEventListener('submit', function (event) {
      event.preventDefault();
      saveUpdate();
    });

    document.getElementById('btn-confirm-resolve').addEventListener('click', function () {
      saveUpdate('traite');
    });
  }

  document.addEventListener('DOMContentLoaded', function () {
    const page = document.body.getAttribute('data-agent-page');
    if (page === 'connexion') initConnexion();
    else if (page === 'dashboard') initDashboard();
    else if (page === 'details') initDetails();
  });
})();
