/* ==========================================================================
   Ecoville Rabat — Logique de la page Droit de l'environnement
   Affiche les 7 rubriques juridiques et permet de filtrer les textes de loi
   marocains (Loi 28-00, Loi 11-03, etc.) avec renvois vers les sources.
   ========================================================================== */

(function () {
  let activeSection = 'reglementation';
  let lawSearch = '';

  function t(key, params) {
    return window.Ecoville.I18n ? window.Ecoville.I18n.t(key, params) : key;
  }

  function getData() {
    return window.Ecoville.I18n
      ? window.Ecoville.I18n.getDroitData()
      : (window.Ecoville.DROIT_DATA || {});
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
      return '<div class="empty-state"><p>' + UI.escapeHTML(t('droit.emptySearch', { query: lawSearch })) + '</p></div>';
    }

    return filtered.map(function (tItem) {
      const badgeClass = tItem.prioritaire ? 'badge--green' : 'badge--blue';
      const badgeLabel = tItem.prioritaire ? t('droit.priorityBadge', { theme: tItem.theme }) : tItem.theme;

      return (
        '<article class="law-sheet" id="' + UI.escapeHTML(tItem.id) + '">' +
          '<div class="law-sheet__header">' +
            '<div>' +
              '<span class="law-card__number">' + UI.escapeHTML(tItem.numero) + '</span>' +
              '<h3 class="law-sheet__title">' + UI.escapeHTML(tItem.titre) + '</h3>' +
            '</div>' +
            '<span class="badge ' + badgeClass + '">' + UI.escapeHTML(badgeLabel) + '</span>' +
          '</div>' +
          '<dl class="law-sheet__grid">' +
            '<div class="law-sheet__field"><dt>' + UI.escapeHTML(t('droit.fieldObject')) + '</dt><dd>' + UI.escapeHTML(tItem.objet) + '</dd></div>' +
            '<div class="law-sheet__field"><dt>' + UI.escapeHTML(t('droit.fieldSimple')) + '</dt><dd>' + UI.escapeHTML(tItem.explicationSimplifiee) + '</dd></div>' +
            '<div class="law-sheet__field"><dt>' + UI.escapeHTML(t('droit.fieldRefs')) + '</dt><dd>' + UI.escapeHTML(t('droit.fieldRefsText')) + '</dd></div>' +
          '</dl>' +
          '<div class="law-sheet__footer">' +
            '<span>' + UI.escapeHTML(t('droit.sourceLabel', { source: tItem.sourceLabel })) + '</span>' +
            '<a class="text-link text-link--blue" href="' + UI.escapeHTML(tItem.sourceUrl) + '" target="_blank" rel="noopener noreferrer">' +
              '<span>' + UI.escapeHTML(t('droit.sourceLink')) + '</span>' +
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
        t('droit.principes.title'),
        t('droit.principes.badge'),
        t('droit.principes.intro'),
        data.principes || []
      );
    } else if (activeSection === 'droits') {
      container.innerHTML = renderPointsSection(
        t('droit.droits.title'),
        t('droit.droits.badge'),
        t('droit.droits.intro'),
        data.droits || []
      );
    } else if (activeSection === 'obligations') {
      container.innerHTML = renderPointsSection(
        t('droit.obligations.title'),
        t('droit.obligations.badge'),
        t('droit.obligations.intro'),
        data.obligations || []
      );
    } else if (activeSection === 'responsabilites') {
      container.innerHTML = renderPointsSection(
        t('droit.responsabilites.title'),
        t('droit.responsabilites.badge'),
        t('droit.responsabilites.intro'),
        data.responsabilites || []
      );
    } else if (activeSection === 'sanctions') {
      container.innerHTML = renderPointsSection(
        t('droit.sanctions.title'),
        t('droit.sanctions.badge'),
        t('droit.sanctions.intro'),
        data.sanctions || []
      );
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
            '<span class="badge badge--blue" style="margin-bottom: 0.5rem;">' + UI.escapeHTML(t('droit.autorites.badge')) + '</span>' +
            '<h2 class="legal-section-card__title">' + UI.escapeHTML(t('droit.autorites.title')) + '</h2>' +
          '</div>' +
          '<p class="detail-block__text">' + UI.escapeHTML(t('droit.autorites.intro')) + '</p>' +
          '<div class="table-scroll">' +
            '<table class="authority-table">' +
              '<thead><tr><th>' + UI.escapeHTML(t('droit.autorites.colPollution')) + '</th><th>' + UI.escapeHTML(t('droit.autorites.colOrganism')) + '</th><th>' + UI.escapeHTML(t('droit.autorites.colMission')) + '</th></tr></thead>' +
              '<tbody>' + rows + '</tbody>' +
            '</table>' +
          '</div>' +
          '<div>' +
            '<a class="btn btn-primary btn-sm" href="signalement.html">' +
              '<i data-lucide="send" aria-hidden="true"></i>' +
              '<span>' + UI.escapeHTML(t('droit.autorites.cta')) + '</span>' +
            '</a>' +
          '</div>' +
        '</section>';
    } else {
      // Rubrique par défaut : textes marocains (Loi 28-00, Loi 11-03, etc.)
      container.innerHTML =
        '<section class="legal-section-card">' +
          '<div style="display:flex; flex-wrap:wrap; align-items:center; justify-content:space-between; gap: 1rem;">' +
            '<div>' +
              '<span class="badge badge--blue" style="margin-bottom: 0.5rem;">' + UI.escapeHTML(t('droit.reglementation.badge')) + '</span>' +
              '<h2 class="legal-section-card__title">' + UI.escapeHTML(t('droit.reglementation.title')) + '</h2>' +
            '</div>' +
            '<div class="search-field" style="min-width: 240px;">' +
              '<i data-lucide="search" aria-hidden="true"></i>' +
              '<input id="law-search-input" type="search" class="form-control" placeholder="' + UI.escapeHTML(t('droit.searchPlaceholder')) + '" value="' + UI.escapeHTML(lawSearch) + '" aria-label="' + UI.escapeHTML(t('droit.searchAria')) + '">' +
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
    document.addEventListener('ecoville:lang-changed', function () {
      renderNav();
      renderContent();
    });
  });
})();
