/* ==========================================================================
   Ecoville Rabat — Logique de la page Droit de l'environnement
   Affiche les 7 rubriques juridiques et permet de filtrer les textes de loi
   marocains (Loi 28-00, Loi 11-03, etc.) avec renvois vers les sources.
   ========================================================================== */

(function () {
  let activeSection = 'reglementation';
  let lawSearch = '';

  function getData() {
    return window.Ecoville.DROIT_DATA || {};
  }

  function renderNav() {
    const nav = document.getElementById('droit-nav');
    if (!nav) return;
    const UI = window.Ecoville.UI;
    const rubriques = getData().rubriques || [];

    nav.innerHTML = rubriques.map(function (r) {
      const isActive = r.id === activeSection;
      return (
        '<button type="button" class="side-nav__item side-nav__item--blue' + (isActive ? ' is-active' : '') + '" data-rubrique="' + UI.escapeHTML(r.id) + '" aria-current="' + (isActive ? 'true' : 'false') + '">' +
          '<i data-lucide="' + UI.escapeHTML(r.icon) + '" aria-hidden="true"></i>' +
          '<span>' + UI.escapeHTML(r.label) + '</span>' +
        '</button>'
      );
    }).join('');

    nav.querySelectorAll('[data-rubrique]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        selectSection(btn.getAttribute('data-rubrique'), true);
      });
    });
  }

  function renderPointsSection(title, badge, intro, items) {
    const UI = window.Ecoville.UI;
    return (
      '<section class="legal-section-card">' +
        '<div>' +
          '<span class="badge badge--blue" style="margin-bottom: 0.5rem;">' + UI.escapeHTML(badge) + '</span>' +
          '<h2 class="legal-section-card__title">' + UI.escapeHTML(title) + '</h2>' +
        '</div>' +
        '<p class="detail-block__text">' + UI.escapeHTML(intro) + '</p>' +
        '<div class="legal-points-grid">' +
          items.map(function (item) {
            return (
              '<article class="legal-point">' +
                '<h3 class="legal-point__title">' + UI.escapeHTML(item.titre) + '</h3>' +
                '<p class="legal-point__desc">' + UI.escapeHTML(item.description) + '</p>' +
              '</article>'
            );
          }).join('') +
        '</div>' +
      '</section>'
    );
  }

  function renderTextesCards(textes) {
    const UI = window.Ecoville.UI;
    const query = lawSearch.trim().toLowerCase();

    const filtered = textes.filter(function (t) {
      if (!query) return true;
      return [t.numero, t.titre, t.theme, t.objet, t.explicationSimplifiee]
        .join(' ').toLowerCase().indexOf(query) !== -1;
    });

    if (filtered.length === 0) {
      return '<div class="empty-state"><p>Aucun texte juridique ne correspond à « ' + UI.escapeHTML(lawSearch) + ' ».</p></div>';
    }

    return filtered.map(function (t) {
      const badgeClass = t.prioritaire ? 'badge--green' : 'badge--blue';
      const badgeLabel = t.prioritaire ? 'Prioritaire • ' + t.theme : t.theme;

      return (
        '<article class="law-sheet" id="' + UI.escapeHTML(t.id) + '">' +
          '<div class="law-sheet__header">' +
            '<div>' +
              '<span class="law-card__number">' + UI.escapeHTML(t.numero) + '</span>' +
              '<h3 class="law-sheet__title">' + UI.escapeHTML(t.titre) + '</h3>' +
            '</div>' +
            '<span class="badge ' + badgeClass + '">' + UI.escapeHTML(badgeLabel) + '</span>' +
          '</div>' +
          '<dl class="law-sheet__grid">' +
            '<div class="law-sheet__field"><dt>Objet du texte</dt><dd>' + UI.escapeHTML(t.objet) + '</dd></div>' +
            '<div class="law-sheet__field"><dt>Explication simplifiée</dt><dd>' + UI.escapeHTML(t.explicationSimplifiee) + '</dd></div>' +
          '</dl>' +
          '<div class="law-sheet__verify">' +
            '<i data-lucide="alert-circle" aria-hidden="true"></i>' +
            '<span><strong>Articles pertinents :</strong> ' + UI.escapeHTML(t.articlesPertinents) + '</span>' +
          '</div>' +
          '<div class="law-sheet__footer">' +
            '<span>Source officielle : ' + UI.escapeHTML(t.sourceLabel) + '</span>' +
            '<a class="text-link text-link--blue" href="' + UI.escapeHTML(t.sourceUrl) + '" target="_blank" rel="noopener noreferrer">' +
              '<span>Consulter la source</span>' +
              '<i data-lucide="external-link" aria-hidden="true"></i>' +
            '</a>' +
          '</div>' +
        '</article>'
      );
    }).join('');
  }

  function renderContent() {
    const container = document.getElementById('droit-content');
    if (!container) return;
    const data = getData();
    const UI = window.Ecoville.UI;

    if (activeSection === 'principes') {
      container.innerHTML = renderPointsSection(
        'Principes fondamentaux du droit de l’environnement',
        'Repères théoriques',
        'Ces principes structurent l’ensemble des règles applicables à la protection des milieux naturels et à la gestion des déchets.',
        data.principes || []
      );
    } else if (activeSection === 'droits') {
      container.innerHTML = renderPointsSection(
        'Droits des citoyens',
        'Citoyenneté environnementale',
        'Le droit à un environnement sain s’accompagne d’outils d’information, de sensibilisation et de participation à la vie locale.',
        data.droits || []
      );
    } else if (activeSection === 'obligations') {
      container.innerHTML = renderPointsSection(
        'Obligations environnementales',
        'Devoirs collectifs',
        'Chaque citoyen, commerce ou chantier contribue à la propreté de Rabat en respectant des règles élémentaires de gestion des déchets et des nuisances.',
        data.obligations || []
      );
    } else if (activeSection === 'responsabilites') {
      container.innerHTML = renderPointsSection(
        'Responsabilités en matière de pollution',
        'Imputabilité',
        'La réglementation distingue les responsabilités des particuliers, des opérateurs économiques et des collectivités publiques.',
        data.responsabilites || []
      );
    } else if (activeSection === 'sanctions') {
      container.innerHTML =
        renderPointsSection(
          'Sanctions prévues par la législation marocaine',
          'Contrôle & répression',
          'La législation marocaine associe prévention, mesures administratives et sanctions pénales en cas de non-respect des règles environnementales.',
          data.sanctions || []
        ) +
        '<div class="callout-soft callout-soft--amber" style="margin-top: var(--space-5);">' +
          '<i data-lucide="alert-triangle" aria-hidden="true"></i>' +
          '<div>' +
            '<strong>Vérification juridique requise</strong>' +
            '<span>Les montants exacts d’amendes et durées de peine ne sont pas affichés ici tant qu’ils ne sont pas vérifiés mot pour mot sur le texte consolidé publié au Bulletin Officiel.</span>' +
          '</div>' +
        '</div>';
    } else if (activeSection === 'autorites') {
      const rows = (data.autorites || []).map(function (a) {
        return (
          '<tr>' +
            '<td><strong>' + UI.escapeHTML(a.pollution) + '</strong></td>' +
            '<td>' + UI.escapeHTML(a.organisme) + '</td>' +
            '<td>' + UI.escapeHTML(a.mission) + '</td>' +
          '</tr>'
        );
      }).join('');

      container.innerHTML =
        '<section class="legal-section-card">' +
          '<div>' +
            '<span class="badge badge--blue" style="margin-bottom: 0.5rem;">Orientation citoyenne</span>' +
            '<h2 class="legal-section-card__title">À qui signaler selon le type de pollution à Rabat ?</h2>' +
          '</div>' +
          '<p class="detail-block__text">Ce tableau récapitulatif aide les habitants à identifier l’organisme compétent selon la nature du problème constaté.</p>' +
          '<div class="table-scroll">' +
            '<table class="authority-table">' +
              '<thead><tr><th>Type de pollution</th><th>Autorité / organisme</th><th>Rôle principal</th></tr></thead>' +
              '<tbody>' + rows + '</tbody>' +
            '</table>' +
          '</div>' +
          '<div>' +
            '<a class="btn btn-primary btn-sm" href="signalement.html">' +
              '<i data-lucide="send" aria-hidden="true"></i>' +
              '<span>Effectuer un signalement</span>' +
            '</a>' +
          '</div>' +
        '</section>';
    } else {
      // Rubrique par défaut : textes marocains (Loi 28-00, Loi 11-03, etc.)
      container.innerHTML =
        '<section class="legal-section-card">' +
          '<div style="display:flex; flex-wrap:wrap; align-items:center; justify-content:space-between; gap: 1rem;">' +
            '<div>' +
              '<span class="badge badge--blue" style="margin-bottom: 0.5rem;">Législation marocaine</span>' +
              '<h2 class="legal-section-card__title">Fiches juridiques de référence</h2>' +
            '</div>' +
            '<div class="search-field" style="min-width: 240px;">' +
              '<i data-lucide="search" aria-hidden="true"></i>' +
              '<input id="law-search-input" type="search" class="form-control" placeholder="Filtrer (ex. 28-00, eau, littoral)…" value="' + UI.escapeHTML(lawSearch) + '" aria-label="Rechercher un texte juridique">' +
            '</div>' +
          '</div>' +
          '<div class="callout-soft callout-soft--blue">' +
            '<i data-lucide="info" aria-hidden="true"></i>' +
            '<div>' +
              '<strong>Rigueur documentaire</strong>' +
              '<span>Aucune référence d’article ou sanction non vérifiée n’est inventée. Les champs marqués « À compléter » permettent d’insérer directement les extraits vérifiés de votre cours ou du Bulletin Officiel.</span>' +
            '</div>' +
          '</div>' +
          '<div id="law-sheets-list" style="display:flex; flex-direction:column; gap: 1rem;">' +
            renderTextesCards(data.textes || []) +
          '</div>' +
        '</section>';

      const searchInput = document.getElementById('law-search-input');
      if (searchInput) {
        searchInput.addEventListener('input', function () {
          lawSearch = searchInput.value;
          const list = document.getElementById('law-sheets-list');
          if (list) {
            list.innerHTML = renderTextesCards(data.textes || []);
            UI.refreshIcons();
          }
        });
      }
    }

    UI.refreshIcons();
  }

  function selectSection(sectionId, updateHash) {
    const valid = (getData().rubriques || []).some(function (r) { return r.id === sectionId; });
    activeSection = valid ? sectionId : 'reglementation';

    if (updateHash && window.history && window.history.replaceState) {
      window.history.replaceState(null, '', '#' + activeSection);
    }

    renderNav();
    renderContent();
  }

  function handleHash(rawHash) {
    const hash = (rawHash || '').replace(/^#/, '');
    if (!hash) {
      selectSection('reglementation', false);
      return;
    }

    if (hash === 'mentions-legales') {
      selectSection('reglementation', false);
      const target = document.getElementById('mentions-legales');
      if (target) target.scrollIntoView({ behavior: 'smooth' });
      return;
    }

    // Si le hash pointe vers une fiche de loi précise (ex. #loi-28-00)
    const isLawId = (getData().textes || []).some(function (t) { return t.id === hash; });
    if (isLawId) {
      selectSection('reglementation', false);
      window.setTimeout(function () {
        const el = document.getElementById(hash);
        if (el) el.scrollIntoView({ behavior: 'smooth', block: 'center' });
      }, 60);
      return;
    }

    selectSection(hash, false);
  }

  document.addEventListener('DOMContentLoaded', function () {
    handleHash(window.location.hash);
    window.addEventListener('hashchange', function () {
      handleHash(window.location.hash);
    });
  });
})();
