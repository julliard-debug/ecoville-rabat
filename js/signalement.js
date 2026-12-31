/* ==========================================================================
   Ecoville Rabat — Logique du formulaire de signalement (signalement.html)
   --------------------------------------------------------------------------
   Rôle pédagogique :
   Ce script JavaScript Vanilla récupère les données saisies par le citoyen,
   valide les champs obligatoires, compresse la photo sélectionnée, gère la
   carte interactive Leaflet et enregistre le signalement via Ecoville.Storage.
   ========================================================================== */

(function () {
  // Coordonnées centrales de Rabat
  const RABAT_CENTER = [34.0209, -6.8416];

  // État local de la page (carte, marqueur et photo convertie en Base64)
  let map = null;
  let marker = null;
  let selectedPhotoDataUrl = '';
  let selectedPhotoName = '';
  let hasSelectedCoords = false;
  let lastSubmittedReport = null;

  function t(key, params) {
    return window.Ecoville.I18n ? window.Ecoville.I18n.t(key, params) : key;
  }

  /**
   * 1. Récupère les catégories et quartiers depuis data/signalements.js
   *    pour remplir dynamiquement les listes déroulantes <select> dans la langue active.
   */
  function remplirListes(preserveSelection) {
    const categorieSelect = document.getElementById('categorie');
    const quartierSelect = document.getElementById('quartier');
    const I18n = window.Ecoville.I18n;

    const prevCat = preserveSelection && categorieSelect ? categorieSelect.value : '';
    const prevQuart = preserveSelection && quartierSelect ? quartierSelect.value : '';

    if (categorieSelect) {
      categorieSelect.innerHTML = '';
      const placeholder = document.createElement('option');
      placeholder.value = '';
      placeholder.textContent = t('signalement.catPlaceholder');
      categorieSelect.appendChild(placeholder);

      (window.Ecoville.CATEGORIES || []).forEach(function (rawCat) {
        const cat = I18n ? I18n.getCategory(rawCat) : rawCat;
        const option = document.createElement('option');
        option.value = cat.id;
        option.textContent = cat.label;
        categorieSelect.appendChild(option);
      });

      if (prevCat) categorieSelect.value = prevCat;
    }

    if (quartierSelect) {
      quartierSelect.innerHTML = '';
      const placeholder = document.createElement('option');
      placeholder.value = '';
      placeholder.textContent = t('signalement.districtPlaceholder');
      quartierSelect.appendChild(placeholder);

      (window.Ecoville.QUARTIERS_RABAT || []).forEach(function (q) {
        const option = document.createElement('option');
        option.value = q.name;
        option.textContent = I18n ? I18n.getDistrictLabel(q.name) : q.name;
        quartierSelect.appendChild(option);
      });

      if (prevQuart) quartierSelect.value = prevQuart;
    }

    // Pré-sélection initiale si l'utilisateur arrive depuis une carte de l'accueil
    if (!preserveSelection) {
      const params = new URLSearchParams(window.location.search);
      const catParam = params.get('categorie');
      if (catParam && categorieSelect) {
        const exists = Array.prototype.some.call(categorieSelect.options, function (opt) {
          return opt.value === catParam;
        });
        if (exists) {
          categorieSelect.value = catParam;
          afficherAutorite(catParam);
        }
      }
    } else if (categorieSelect && categorieSelect.value) {
      afficherAutorite(categorieSelect.value);
    }
  }

  /**
   * 2. Affiche dynamiquement l'organisme compétent à Rabat selon la catégorie.
   */
  function afficherAutorite(catId) {
    const box = document.getElementById('autorite-info');
    const textEl = document.getElementById('autorite-text');
    if (!box || !textEl) return;

    const categories = window.Ecoville.CATEGORIES || [];
    const rawFound = categories.find(function (c) { return c.id === catId; });
    const found = rawFound && window.Ecoville.I18n ? window.Ecoville.I18n.getCategory(rawFound) : rawFound;

    if (found && found.autoriteCompetente) {
      textEl.textContent = found.autoriteCompetente;
      box.hidden = false;
      window.Ecoville.UI.refreshIcons();
    } else {
      textEl.textContent = '';
      box.hidden = true;
    }
  }

  /**
   * 3. Met à jour les champs cachés latitude/longitude et le texte affiché.
   */
  function definirCoordonnees(lat, lng) {
    const latInput = document.getElementById('latitude');
    const lngInput = document.getElementById('longitude');
    const coordsText = document.getElementById('coords-text');

    const roundedLat = Number(lat).toFixed(5);
    const roundedLng = Number(lng).toFixed(5);
    hasSelectedCoords = true;

    if (latInput) latInput.value = roundedLat;
    if (lngInput) lngInput.value = roundedLng;
    if (coordsText) coordsText.textContent = roundedLat + ', ' + roundedLng;

    effacerErreur('coords');
  }

  /**
   * Place ou déplace le marqueur sur la carte Leaflet.
   */
  function placerMarqueur(lat, lng, centerMap) {
    definirCoordonnees(lat, lng);

    if (!map || !window.L) return;

    if (!marker) {
      marker = window.L.marker([lat, lng], { draggable: true }).addTo(map);
      marker.on('dragend', function (event) {
        const pos = event.target.getLatLng();
        definirCoordonnees(pos.lat, pos.lng);
      });
    } else {
      marker.setLatLng([lat, lng]);
    }

    if (centerMap) {
      map.setView([lat, lng], 15);
    }
  }

  function afficherFallbackCarte(container) {
    const UI = window.Ecoville.UI;
    container.innerHTML =
      '<div class="map-fallback">' +
        '<i data-lucide="wifi-off" aria-hidden="true"></i>' +
        '<strong>' + UI.escapeHTML(t('signalement.mapOfflineTitle')) + '</strong>' +
        '<span>' + UI.escapeHTML(t('signalement.mapOfflineText')) + '</span>' +
      '</div>';
    UI.refreshIcons();
  }

  /**
   * 4. Initialise la carte interactive Leaflet centrée sur Rabat.
   */
  function initialiserCarte() {
    const container = document.getElementById('signalement-map');
    if (!container) return;

    // Cas où Leaflet n'est pas chargé (ex. absence de connexion Internet)
    if (!window.L) {
      afficherFallbackCarte(container);
      return;
    }

    map = window.L.map(container).setView(RABAT_CENTER, 13);

    window.L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
      maxZoom: 19,
      attribution: '&copy; OpenStreetMap'
    }).addTo(map);

    // Clic sur la carte pour positionner le problème
    map.on('click', function (event) {
      placerMarqueur(event.latlng.lat, event.latlng.lng, false);
    });

    // Changement de quartier -> centrer la carte sur ce quartier
    const quartierSelect = document.getElementById('quartier');
    if (quartierSelect) {
      quartierSelect.addEventListener('change', function () {
        const selected = (window.Ecoville.QUARTIERS_RABAT || []).find(function (q) {
          return q.name === quartierSelect.value;
        });
        if (selected) {
          placerMarqueur(selected.lat, selected.lng, true);
        }
        effacerErreur('quartier');
      });
    }

    // Bouton « Utiliser ma position » (API Geolocation du navigateur)
    const geolocateBtn = document.getElementById('btn-geolocate');
    if (geolocateBtn) {
      geolocateBtn.addEventListener('click', function () {
        if (!navigator.geolocation) {
          window.Ecoville.UI.showToast(t('signalement.toastGeoUnavailable'), 'warning');
          return;
        }

        geolocateBtn.disabled = true;
        navigator.geolocation.getCurrentPosition(
          function (position) {
            placerMarqueur(position.coords.latitude, position.coords.longitude, true);
            window.Ecoville.UI.showToast(t('signalement.toastGeoSuccess'), 'success');
            geolocateBtn.disabled = false;
          },
          function () {
            window.Ecoville.UI.showToast(t('signalement.toastGeoFail'), 'warning');
            geolocateBtn.disabled = false;
          },
          { timeout: 8000 }
        );
      });
    }
  }

  /**
   * 5. Redimensionne et compresse une image côté navigateur via <canvas>
   *    pour qu'elle reste légère et enregistrable dans LocalStorage.
   */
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
        const ctx = canvas.getContext('2d');
        ctx.drawImage(img, 0, 0, width, height);

        const dataUrl = canvas.toDataURL('image/jpeg', 0.78);
        callback(null, dataUrl);
      };
      img.onerror = function () {
        callback(new Error('invalid_image'));
      };
      img.src = loadEvent.target.result;
    };

    reader.onerror = function () {
      callback(new Error('read_error'));
    };

    reader.readAsDataURL(file);
  }

  function afficherApercuPhoto(dataUrl, fileName) {
    const dropzone = document.getElementById('photo-dropzone');
    const previewBox = document.getElementById('photo-preview-box');
    const previewImg = document.getElementById('photo-preview-img');
    const previewName = document.getElementById('photo-preview-name');

    selectedPhotoDataUrl = dataUrl;
    selectedPhotoName = fileName || t('signalement.defaultPhotoName');

    if (previewImg) previewImg.src = dataUrl;
    if (previewName) previewName.textContent = selectedPhotoName;
    if (dropzone) dropzone.hidden = true;
    if (previewBox) previewBox.hidden = false;
    effacerErreur('photo');
  }

  function supprimerPhoto() {
    const input = document.getElementById('photo-input');
    const dropzone = document.getElementById('photo-dropzone');
    const previewBox = document.getElementById('photo-preview-box');
    const previewImg = document.getElementById('photo-preview-img');

    selectedPhotoDataUrl = '';
    selectedPhotoName = '';
    if (input) input.value = '';
    if (previewImg) previewImg.src = '';
    if (previewBox) previewBox.hidden = true;
    if (dropzone) dropzone.hidden = false;
    effacerErreur('photo');
  }

  function traiterFichierPhoto(file) {
    if (!file) return;
    if (!file.type || file.type.indexOf('image/') !== 0) {
      afficherErreur('photo', t('signalement.errPhotoType'));
      return;
    }
    if (file.size > 10 * 1024 * 1024) {
      afficherErreur('photo', t('signalement.errPhotoSize'));
      return;
    }

    compresserImage(file, function (err, dataUrl) {
      if (err) {
        afficherErreur('photo', t('signalement.errPhotoRead'));
        return;
      }
      afficherApercuPhoto(dataUrl, file.name);
    });
  }

  /**
   * 6. Initialise le téléversement photo (clic, glisser-déposer, modifier, supprimer).
   */
  function initialiserUploadPhoto() {
    const dropzone = document.getElementById('photo-dropzone');
    const input = document.getElementById('photo-input');
    const changeBtn = document.getElementById('btn-change-photo');
    const removeBtn = document.getElementById('btn-remove-photo');

    if (!dropzone || !input) return;

    dropzone.addEventListener('click', function () { input.click(); });
    dropzone.addEventListener('keydown', function (event) {
      if (event.key === 'Enter' || event.key === ' ') {
        event.preventDefault();
        input.click();
      }
    });

    input.addEventListener('change', function () {
      if (input.files && input.files[0]) {
        traiterFichierPhoto(input.files[0]);
      }
    });

    // Glisser-déposer
    dropzone.addEventListener('dragover', function (event) {
      event.preventDefault();
      dropzone.classList.add('is-dragover');
    });
    dropzone.addEventListener('dragleave', function () {
      dropzone.classList.remove('is-dragover');
    });
    dropzone.addEventListener('drop', function (event) {
      event.preventDefault();
      dropzone.classList.remove('is-dragover');
      if (event.dataTransfer && event.dataTransfer.files && event.dataTransfer.files[0]) {
        traiterFichierPhoto(event.dataTransfer.files[0]);
      }
    });

    if (changeBtn) {
      changeBtn.addEventListener('click', function () { input.click(); });
    }
    if (removeBtn) {
      removeBtn.addEventListener('click', supprimerPhoto);
    }
  }

  /**
   * 7. Helpers d'affichage des erreurs de validation sous les champs.
   */
  function afficherErreur(champ, message) {
    const el = document.getElementById('error-' + champ);
    if (el) el.textContent = message;
  }

  function effacerErreur(champ) {
    const el = document.getElementById('error-' + champ);
    if (el) el.textContent = '';
  }

  function effacerToutesErreurs() {
    ['categorie', 'titre', 'description', 'photo', 'coords', 'quartier', 'adresse'].forEach(effacerErreur);
  }

  /**
   * 8. Validation complète avant enregistrement.
   */
  function validerFormulaire() {
    effacerToutesErreurs();

    const categorie = document.getElementById('categorie').value.trim();
    const titre = document.getElementById('titre').value.trim();
    const description = document.getElementById('description').value.trim();
    const quartier = document.getElementById('quartier').value.trim();
    const adresse = document.getElementById('adresse').value.trim();
    let latVal = document.getElementById('latitude').value.trim();
    let lngVal = document.getElementById('longitude').value.trim();

    let firstInvalid = null;

    if (!categorie) {
      afficherErreur('categorie', t('signalement.errCat'));
      firstInvalid = firstInvalid || document.getElementById('categorie');
    }

    if (titre.length < 5) {
      afficherErreur('titre', t('signalement.errTitle'));
      firstInvalid = firstInvalid || document.getElementById('titre');
    }

    if (description.length < 15) {
      afficherErreur('description', t('signalement.errDesc'));
      firstInvalid = firstInvalid || document.getElementById('description');
    }

    if (!quartier) {
      afficherErreur('quartier', t('signalement.errDistrict'));
      firstInvalid = firstInvalid || document.getElementById('quartier');
    }

    if (adresse.length < 4) {
      afficherErreur('adresse', t('signalement.errAddress'));
      firstInvalid = firstInvalid || document.getElementById('adresse');
    }

    // Si aucun clic sur la carte mais quartier sélectionné, on récupère ses coordonnées
    if ((!latVal || !lngVal) && quartier) {
      const qObj = (window.Ecoville.QUARTIERS_RABAT || []).find(function (q) { return q.name === quartier; });
      if (qObj) {
        definirCoordonnees(qObj.lat, qObj.lng);
        latVal = String(qObj.lat);
        lngVal = String(qObj.lng);
      }
    }

    if (!latVal || !lngVal) {
      afficherErreur('coords', t('signalement.errCoords'));
      firstInvalid = firstInvalid || document.getElementById('quartier');
    }

    if (firstInvalid) {
      firstInvalid.focus();
      return null;
    }

    return {
      categorie: categorie,
      titre: titre,
      description: description,
      quartier: quartier,
      adresse: adresse,
      latitude: parseFloat(latVal),
      longitude: parseFloat(lngVal),
      photo: selectedPhotoDataUrl || ''
    };
  }

  /**
   * 9. Affiche l'écran de confirmation avec récapitulatif et identifiant généré.
   */
  function afficherConfirmation(report, skipScroll) {
    lastSubmittedReport = report;
    const formSection = document.getElementById('report-form-section');
    const confirmSection = document.getElementById('confirmation-section');
    const idEl = document.getElementById('confirm-id');
    const summaryEl = document.getElementById('confirm-summary');
    const photoEl = document.getElementById('confirm-photo');
    const trackLink = document.getElementById('confirm-track-link');
    const UI = window.Ecoville.UI;
    const I18n = window.Ecoville.I18n;

    const rawCat = (window.Ecoville.CATEGORIES || []).find(function (c) { return c.id === report.categorie; });
    const catObj = rawCat && I18n ? I18n.getCategory(rawCat) : rawCat;
    const catLabel = catObj ? catObj.label : report.categorie;
    const districtLabel = I18n ? I18n.getDistrictLabel(report.quartier) : report.quartier;
    const pendingLabel = I18n ? I18n.getStatus('en_attente').label : 'En attente';
    const autorite = catObj && catObj.autoriteCompetente ? catObj.autoriteCompetente : t('signalement.defaultAuthority');

    if (idEl) idEl.textContent = report.id;
    if (trackLink) trackLink.href = 'suivi.html?id=' + encodeURIComponent(report.id);
    if (photoEl) photoEl.src = UI.resolveAssetPath(report.photo);

    if (summaryEl) {
      summaryEl.innerHTML =
        '<div class="confirm-summary__row"><dt class="confirm-summary__key">' + UI.escapeHTML(t('signalement.sumCat')) + '</dt><dd class="confirm-summary__val">' + UI.escapeHTML(catLabel) + '</dd></div>' +
        '<div class="confirm-summary__row"><dt class="confirm-summary__key">' + UI.escapeHTML(t('signalement.sumTitle')) + '</dt><dd class="confirm-summary__val">' + UI.escapeHTML(report.titre) + '</dd></div>' +
        '<div class="confirm-summary__row"><dt class="confirm-summary__key">' + UI.escapeHTML(t('signalement.sumDistrict')) + '</dt><dd class="confirm-summary__val">' + UI.escapeHTML(districtLabel) + '</dd></div>' +
        '<div class="confirm-summary__row"><dt class="confirm-summary__key">' + UI.escapeHTML(t('signalement.sumAddress')) + '</dt><dd class="confirm-summary__val">' + UI.escapeHTML(report.adresse) + '</dd></div>' +
        '<div class="confirm-summary__row"><dt class="confirm-summary__key">' + UI.escapeHTML(t('signalement.sumDate')) + '</dt><dd class="confirm-summary__val">' + UI.escapeHTML(UI.formatDate(report.dateCreation)) + '</dd></div>' +
        '<div class="confirm-summary__row"><dt class="confirm-summary__key">' + UI.escapeHTML(t('signalement.sumStatus')) + '</dt><dd class="confirm-summary__val">' + UI.escapeHTML(pendingLabel) + '</dd></div>' +
        '<div class="confirm-summary__row"><dt class="confirm-summary__key">' + UI.escapeHTML(t('signalement.sumAuthority')) + '</dt><dd class="confirm-summary__val">' + UI.escapeHTML(autorite) + '</dd></div>';
    }

    if (formSection) formSection.hidden = true;
    if (confirmSection) confirmSection.hidden = false;

    UI.refreshIcons();
    if (!skipScroll) {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  }

  /**
   * 10. Réinitialise complètement le formulaire et la carte.
   */
  function reinitialiserFormulaire() {
    const form = document.getElementById('signalement-form');
    const coordsText = document.getElementById('coords-text');
    const countEl = document.getElementById('description-count');

    hasSelectedCoords = false;
    lastSubmittedReport = null;

    if (form) form.reset();
    supprimerPhoto();
    effacerToutesErreurs();
    afficherAutorite('');

    document.getElementById('latitude').value = '';
    document.getElementById('longitude').value = '';
    if (coordsText) coordsText.textContent = t('signalement.noCoords');
    if (countEl) countEl.textContent = '0 / 600';

    if (marker && map) {
      map.removeLayer(marker);
      marker = null;
      map.setView(RABAT_CENTER, 13);
    }
  }

  /**
   * 11. Gestion de l'événement submit du formulaire.
   */
  function gererSoumission(event) {
    event.preventDefault();

    const payload = validerFormulaire();
    if (!payload) {
      window.Ecoville.UI.showToast(t('signalement.toastFixErrors'), 'warning');
      return;
    }

    // Utiliser la photo réelle de la catégorie si aucune photo n'est ajoutée
    if (!payload.photo) {
      const catObj = (window.Ecoville.CATEGORIES || []).find(function (c) { return c.id === payload.categorie; });
      payload.photo = catObj ? (catObj.cardImage || catObj.defaultImage) : 'assets/images/demo-autres.svg';
    }

    const result = window.Ecoville.Storage.create(payload);

    if (!result.success) {
      window.Ecoville.UI.showToast(t('signalement.toastStorageFull'), 'warning');
      return;
    }

    window.Ecoville.UI.showToast(t('signalement.toastCreated', { id: result.report.id }), 'success');
    afficherConfirmation(result.report);
  }

  document.addEventListener('DOMContentLoaded', function () {
    window.Ecoville.Storage.init();
    remplirListes(false);
    initialiserCarte();
    initialiserUploadPhoto();

    // Mise à jour dynamique de l'organisme compétent quand la catégorie change
    const categorieSelect = document.getElementById('categorie');
    if (categorieSelect) {
      categorieSelect.addEventListener('change', function () {
        afficherAutorite(categorieSelect.value);
        effacerErreur('categorie');
      });
    }

    // Compteur de caractères sur la description
    const descriptionInput = document.getElementById('description');
    const countEl = document.getElementById('description-count');
    if (descriptionInput && countEl) {
      descriptionInput.addEventListener('input', function () {
        countEl.textContent = descriptionInput.value.length + ' / 600';
        effacerErreur('description');
      });
    }

    // Nettoyage automatique des erreurs pendant la saisie
    ['titre', 'adresse'].forEach(function (fieldId) {
      const el = document.getElementById(fieldId);
      if (el) {
        el.addEventListener('input', function () { effacerErreur(fieldId); });
      }
    });

    const form = document.getElementById('signalement-form');
    if (form) form.addEventListener('submit', gererSoumission);

    const resetBtn = document.getElementById('btn-reset-form');
    if (resetBtn) resetBtn.addEventListener('click', reinitialiserFormulaire);

    // Copier l'identifiant généré depuis l'écran de confirmation
    const copyBtn = document.getElementById('btn-copy-id');
    if (copyBtn) {
      copyBtn.addEventListener('click', function () {
        const value = document.getElementById('confirm-id').textContent;
        if (navigator.clipboard && navigator.clipboard.writeText) {
          navigator.clipboard.writeText(value).then(function () {
            window.Ecoville.UI.showToast(t('signalement.toastCopied', { id: value }), 'success');
          }).catch(function () {
            window.Ecoville.UI.showToast(t('signalement.toastCopyFallback', { id: value }), 'info');
          });
        } else {
          window.Ecoville.UI.showToast(t('signalement.toastCopyManual', { id: value }), 'info');
        }
      });
    }

    // Nouveau signalement depuis l'écran de confirmation
    const newReportBtn = document.getElementById('btn-new-report');
    if (newReportBtn) {
      newReportBtn.addEventListener('click', function () {
        reinitialiserFormulaire();
        document.getElementById('confirmation-section').hidden = true;
        document.getElementById('report-form-section').hidden = false;
        if (map) {
          window.setTimeout(function () { map.invalidateSize(); }, 100);
        }
        window.scrollTo({ top: 0, behavior: 'smooth' });
      });
    }

    // Mise à jour dynamique lors d'un changement de langue (FR / EN / AR)
    document.addEventListener('ecoville:lang-changed', function () {
      remplirListes(true);
      const coordsText = document.getElementById('coords-text');
      if (coordsText && !hasSelectedCoords) {
        coordsText.textContent = t('signalement.noCoords');
      }
      if (!window.L) {
        const container = document.getElementById('signalement-map');
        if (container) afficherFallbackCarte(container);
      }
      const confirmSection = document.getElementById('confirmation-section');
      if (lastSubmittedReport && confirmSection && !confirmSection.hidden) {
        afficherConfirmation(lastSubmittedReport, true);
      }
    });
  });
})();
