/* ==========================================================================
   Ecoville Rabat — Logique de la page Éco-gestes (pages/eco-gestes.html)
   Génère la navigation latérale des 7 thématiques et affiche dynamiquement
   la fiche pratique sélectionnée (compatible avec les ancres URL #tri-selectif…).
   ========================================================================== */

(function () {
  let activeId = '';

  function t(key) {
    return window.Ecoville.I18n ? window.Ecoville.I18n.t(key) : key;
  }

  function getThemes() {
    return window.Ecoville.I18n
      ? window.Ecoville.I18n.getEcoGestes()
      : (window.Ecoville.ECO_GESTES || []);
  }

  function renderNav() {
    const nav = document.getElementById('eco-nav');
    if (!nav) return;
    const UI = window.Ecoville.UI;

    nav.innerHTML = getThemes().map(function (theme) {
      const isActive = theme.id === activeId;
      return (
        '<button type="button" class="side-nav__item' + (isActive ? ' is-active' : '') + '" data-theme-id="' + UI.escapeHTML(theme.id) + '" aria-current="' + (isActive ? 'true' : 'false') + '">' +
          '<i data-lucide="' + UI.escapeHTML(theme.icon) + '" aria-hidden="true"></i>' +
          '<span>' + UI.escapeHTML(theme.titre) + '</span>' +
        '</button>'
      );
    }).join('');

    nav.querySelectorAll('[data-theme-id]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        selectTheme(btn.getAttribute('data-theme-id'), true);
      });
    });
  }

  function renderContent() {
    const container = document.getElementById('eco-content');
    if (!container) return;

    const themes = getThemes();
    const index = themes.findIndex(function (t) { return t.id === activeId; });
    const theme = themes[index] || themes[0];
    if (!theme) return;

    const UI = window.Ecoville.UI;
    const isBlue = theme.tone === 'blue';
    const imageSrc = UI.resolveAssetPath(theme.image);

    const tipsHtml = theme.conseils.map(function (tip) {
      return (
        '<li class="guide-tips-list__item' + (isBlue ? ' guide-tips-list__item--blue' : '') + '">' +
          '<i data-lucide="check-circle-2" aria-hidden="true"></i>' +
          '<span>' + UI.escapeHTML(tip) + '</span>' +
        '</li>'
      );
    }).join('');

    let sortingHtml = '';
    if (Array.isArray(theme.guideTri) && theme.guideTri.length > 0) {
      sortingHtml =
        '<div>' +
          '<h3 class="detail-block__title">' + UI.escapeHTML(t('eco.sortingTitle')) + '</h3>' +
          '<div class="sorting-grid">' +
            theme.guideTri.map(function (bin) {
              return (
                '<div class="sorting-card">' +
                  '<div class="sorting-card__head">' +
                    '<span class="sorting-card__dot" style="background-color:' + UI.escapeHTML(bin.couleur) + ';" aria-hidden="true"></span>' +
                    '<h4 class="sorting-card__title">' + UI.escapeHTML(bin.titre) + '</h4>' +
                  '</div>' +
                  '<p class="sorting-card__desc">' + UI.escapeHTML(bin.description) + '</p>' +
                '</div>'
              );
            }).join('') +
          '</div>' +
        '</div>';
    }

    const prevTheme = index > 0 ? themes[index - 1] : null;
    const nextTheme = index < themes.length - 1 ? themes[index + 1] : null;

    const prevBtn = prevTheme
      ? '<button type="button" class="btn btn-outline btn-sm" data-goto="' + UI.escapeHTML(prevTheme.id) + '"><i data-lucide="arrow-left" aria-hidden="true"></i><span>' + UI.escapeHTML(prevTheme.titre) + '</span></button>'
      : '<span></span>';

    const nextBtn = nextTheme
      ? '<button type="button" class="btn btn-primary btn-sm" data-goto="' + UI.escapeHTML(nextTheme.id) + '"><span>' + UI.escapeHTML(nextTheme.titre) + '</span><i data-lucide="arrow-right" aria-hidden="true"></i></button>'
      : '<a class="btn btn-primary btn-sm" href="signalement.html"><span>' + UI.escapeHTML(t('eco.reportBtn')) + '</span><i data-lucide="arrow-right" aria-hidden="true"></i></a>';

    container.innerHTML =
      '<article class="guide-card" id="' + UI.escapeHTML(theme.id) + '">' +
        '<div class="guide-card__media">' +
          '<img class="guide-card__img" src="' + UI.escapeHTML(imageSrc) + '" alt="' + UI.escapeHTML(theme.titre) + '">' +
        '</div>' +
        '<div class="guide-card__body">' +
          '<div>' +
            '<span class="badge ' + (isBlue ? 'badge--blue' : 'badge--green') + '" style="margin-bottom: 0.65rem;">' +
              UI.escapeHTML(theme.categorieLabel) +
            '</span>' +
            '<h2 class="guide-card__title">' + UI.escapeHTML(theme.titre) + '</h2>' +
          '</div>' +
          '<p class="guide-card__lead">' + UI.escapeHTML(theme.resume) + '</p>' +
          '<div>' +
            '<h3 class="detail-block__title">' + UI.escapeHTML(t('eco.tipsTitle')) + '</h3>' +
            '<ul class="guide-tips-list">' + tipsHtml + '</ul>' +
          '</div>' +
          sortingHtml +
          '<div class="callout-soft' + (isBlue ? ' callout-soft--blue' : '') + '">' +
            '<i data-lucide="lightbulb" aria-hidden="true"></i>' +
            '<div>' +
              '<strong>' + UI.escapeHTML(t('eco.didYouKnow')) + '</strong>' +
              '<span>' + UI.escapeHTML(theme.leSaviezVous) + '</span>' +
            '</div>' +
          '</div>' +
          '<div class="guide-nav-footer">' + prevBtn + nextBtn + '</div>' +
        '</div>' +
      '</article>';

    container.querySelectorAll('[data-goto]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        selectTheme(btn.getAttribute('data-goto'), true);
      });
    });

    UI.refreshIcons();
  }

  function selectTheme(id, updateHash) {
    const exists = getThemes().some(function (t) { return t.id === id; });
    activeId = exists ? id : (getThemes()[0] ? getThemes()[0].id : '');

    if (updateHash && window.history && window.history.replaceState) {
      window.history.replaceState(null, '', '#' + activeId);
    }

    renderNav();
    renderContent();
  }

  document.addEventListener('DOMContentLoaded', function () {
    const initialHash = (window.location.hash || '').replace(/^#/, '');
    selectTheme(initialHash, false);

    window.addEventListener('hashchange', function () {
      const nextHash = (window.location.hash || '').replace(/^#/, '');
      if (nextHash) selectTheme(nextHash, false);
    });

    document.addEventListener('ecoville:lang-changed', function () {
      renderNav();
      renderContent();
    });
  });
})();
