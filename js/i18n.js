/* ==========================================================================
   Ecoville Rabat — Moteur d'internationalisation (i18n Vanilla JS)
   --------------------------------------------------------------------------
   Gère le changement instantané entre Français (fr), Anglais (en) et Arabe
   (ar avec bascule automatique dir="rtl") sans recharger la page.
   Compatible avec file:// et GitHub Pages grâce au namespace window.Ecoville.
   ========================================================================== */

(function () {
  window.Ecoville = window.Ecoville || {};

  const LANG_KEY = 'ecoville_rabat_lang_v1';
  const SUPPORTED_LANGS = ['fr', 'en', 'ar'];
  const DEFAULT_LANG = 'fr';
  const LOCALE_MAP = {
    fr: 'fr-FR',
    en: 'en-US',
    ar: 'ar-MA'
  };

  function readSavedLang() {
    try {
      const saved = window.localStorage.getItem(LANG_KEY);
      if (saved && SUPPORTED_LANGS.indexOf(saved) !== -1) {
        return saved;
      }
    } catch (error) {
      // Ignore les erreurs de stockage privé
    }
    return DEFAULT_LANG;
  }

  let currentLang = readSavedLang();

  function applyDocumentAttributes(lang) {
    document.documentElement.setAttribute('lang', lang);
    document.documentElement.setAttribute('dir', lang === 'ar' ? 'rtl' : 'ltr');
    // Empêche la traduction automatique du navigateur (ex. Google Traduction sur Chrome)
    // de retraduire les textes déjà gérés par Ecoville.I18n
    document.documentElement.setAttribute('translate', 'no');
    if (document.documentElement.classList) {
      document.documentElement.classList.add('notranslate');
    }
  }

  // Appliquer immédiatement lang/dir avant le rendu complet pour éviter un flash LTR/RTL
  applyDocumentAttributes(currentLang);

  function interpolate(text, params) {
    if (!params) return text;
    return String(text).replace(/\{(\w+)\}/g, function (_, key) {
      return Object.prototype.hasOwnProperty.call(params, key) ? String(params[key]) : '{' + key + '}';
    });
  }

  function getPageTitleKey() {
    const body = document.body;
    if (!body) return '';
    const page = body.getAttribute('data-page');
    if (page) return 'meta.title.' + page;
    const agentPage = body.getAttribute('data-agent-page');
    if (agentPage) return 'meta.title.agent-' + agentPage;
    return '';
  }

  const I18n = {
    SUPPORTED_LANGS: SUPPORTED_LANGS,

    getLang: function () {
      return currentLang;
    },

    isRTL: function () {
      return currentLang === 'ar';
    },

    getLocale: function () {
      return LOCALE_MAP[currentLang] || 'fr-FR';
    },

    /**
     * Retourne la chaîne traduite pour une clé donnée, avec repli sur le français.
     */
    t: function (key, params) {
      const messages = window.Ecoville.I18N_MESSAGES || {};
      const langPack = messages[currentLang] || {};
      const frPack = messages.fr || {};
      const raw = Object.prototype.hasOwnProperty.call(langPack, key)
        ? langPack[key]
        : (Object.prototype.hasOwnProperty.call(frPack, key) ? frPack[key] : key);
      return interpolate(raw, params);
    },

    /**
     * Retourne une copie traduite d'une catégorie de pollution.
     */
    getCategory: function (cat) {
      if (!cat) return null;
      const overrides = (window.Ecoville.I18N_CATEGORIES || {})[currentLang] || {};
      const tr = overrides[cat.id];
      if (!tr) return cat;
      return Object.assign({}, cat, tr);
    },

    /**
     * Retourne le statut traduit (shortMode = libellé compact pour le tableau agent).
     */
    getStatus: function (statusId, shortMode) {
      const base = (window.Ecoville.STATUTS || {})[statusId] || {
        id: statusId,
        label: statusId,
        badgeClass: 'badge--pending',
        icon: 'clock'
      };
      const overrides = (window.Ecoville.I18N_STATUTS || {})[currentLang] || {};
      if (shortMode && statusId === 'en_cours') {
        if (overrides.en_cours_short) {
          return Object.assign({}, base, { label: overrides.en_cours_short });
        }
        return Object.assign({}, base, { label: 'En cours' });
      }
      if (overrides[statusId]) {
        return Object.assign({}, base, { label: overrides[statusId] });
      }
      return base;
    },

    /**
     * Retourne le nom localisé d'un quartier de Rabat (sans modifier la valeur stockée).
     */
    getDistrictLabel: function (name) {
      if (!name) return '';
      const map = (window.Ecoville.I18N_QUARTIERS || {})[currentLang] || {};
      return map[name] || name;
    },

    /**
     * Traduit les textes des 9 signalements de démonstration initiaux tout en
     * laissant intacts les nouveaux signalements saisis par l'utilisateur ou les
     * notes modifiées manuellement par un agent.
     */
    localizeReport: function (report) {
      if (!report || currentLang === 'fr') return report;
      const pack = (window.Ecoville.I18N_DEMO_REPORTS || {})[currentLang] || {};
      const tr = pack[report.id];
      if (!tr) return report;

      const demoList = window.Ecoville.DEMO_SIGNALEMENTS || [];
      const originalDemo = demoList.find(function (d) { return d.id === report.id; });
      const copy = Object.assign({}, report);

      if (originalDemo) {
        if (report.titre === originalDemo.titre && tr.titre) copy.titre = tr.titre;
        if (report.description === originalDemo.description && tr.description) copy.description = tr.description;
        if (report.adresse === originalDemo.adresse && tr.adresse) copy.adresse = tr.adresse;
        if (report.noteAgent === originalDemo.noteAgent && tr.noteAgent) copy.noteAgent = tr.noteAgent;
      }

      return copy;
    },

    /**
     * Retourne les 7 fiches Éco-gestes dans la langue active.
     */
    getEcoGestes: function () {
      const baseList = window.Ecoville.ECO_GESTES || [];
      if (currentLang === 'fr') return baseList;
      const pack = (window.Ecoville.ECO_GESTES_I18N || {})[currentLang] || {};
      return baseList.map(function (item) {
        const tr = pack[item.id];
        return tr ? Object.assign({}, item, tr) : item;
      });
    },

    /**
     * Retourne les données juridiques (lois, principes, autorités…) dans la langue active.
     */
    getDroitData: function () {
      if (currentLang === 'fr') return window.Ecoville.DROIT_DATA || {};
      const pack = (window.Ecoville.DROIT_DATA_I18N || {})[currentLang];
      return pack || window.Ecoville.DROIT_DATA || {};
    },

    /**
     * Applique toutes les traductions déclaratives data-i18n* sur le DOM.
     */
    applyTranslations: function (root) {
      const scope = root || document;
      const self = this;

      scope.querySelectorAll('[data-i18n]').forEach(function (el) {
        const key = el.getAttribute('data-i18n');
        if (key) el.textContent = self.t(key);
      });

      scope.querySelectorAll('[data-i18n-html]').forEach(function (el) {
        const key = el.getAttribute('data-i18n-html');
        if (key) el.innerHTML = self.t(key);
      });

      scope.querySelectorAll('[data-i18n-placeholder]').forEach(function (el) {
        const key = el.getAttribute('data-i18n-placeholder');
        if (key) el.setAttribute('placeholder', self.t(key));
      });

      scope.querySelectorAll('[data-i18n-aria]').forEach(function (el) {
        const key = el.getAttribute('data-i18n-aria');
        if (key) el.setAttribute('aria-label', self.t(key));
      });

      scope.querySelectorAll('[data-i18n-title]').forEach(function (el) {
        const key = el.getAttribute('data-i18n-title');
        if (key) el.setAttribute('title', self.t(key));
      });

      scope.querySelectorAll('[data-i18n-alt]').forEach(function (el) {
        const key = el.getAttribute('data-i18n-alt');
        if (key) el.setAttribute('alt', self.t(key));
      });

      // Mettre à jour le titre de l'onglet
      const titleKey = getPageTitleKey();
      if (titleKey) {
        const translatedTitle = this.t(titleKey);
        if (translatedTitle !== titleKey) {
          document.title = translatedTitle;
        }
      }

      // Mettre à jour l'état actif des sélecteurs de langue
      document.querySelectorAll('[data-lang-switcher]').forEach(function (switcher) {
        switcher.setAttribute('aria-label', self.t('nav.langLabel'));
        switcher.querySelectorAll('[data-set-lang]').forEach(function (btn) {
          const isActive = btn.getAttribute('data-set-lang') === currentLang;
          btn.classList.toggle('is-active', isActive);
          btn.setAttribute('aria-pressed', String(isActive));
        });
      });
    },

    /**
     * Génère les boutons FR / EN / AR dans tous les conteneurs [data-lang-switcher].
     */
    mountSwitchers: function () {
      const self = this;
      const labels = [
        { code: 'fr', text: 'FR', title: 'Français' },
        { code: 'en', text: 'EN', title: 'English' },
        { code: 'ar', text: 'AR', title: 'العربية' }
      ];

      document.querySelectorAll('[data-lang-switcher]').forEach(function (container) {
        container.setAttribute('role', 'group');
        container.setAttribute('aria-label', self.t('nav.langLabel'));
        container.innerHTML = labels.map(function (item) {
          const isActive = item.code === currentLang;
          return (
            '<button type="button" class="lang-switcher__btn' + (isActive ? ' is-active' : '') + '" ' +
            'data-set-lang="' + item.code + '" ' +
            'aria-pressed="' + String(isActive) + '" ' +
            'title="' + item.title + '">' +
              item.text +
            '</button>'
          );
        }).join('');

        container.querySelectorAll('[data-set-lang]').forEach(function (btn) {
          btn.addEventListener('click', function () {
            self.setLang(btn.getAttribute('data-set-lang'));
          });
        });
      });
    },

    /**
     * Change la langue active, la mémorise et prévient tous les scripts de la page.
     */
    setLang: function (lang) {
      if (SUPPORTED_LANGS.indexOf(lang) === -1) return;
      currentLang = lang;

      try {
        window.localStorage.setItem(LANG_KEY, lang);
      } catch (error) {
        // Ignore les erreurs de stockage privé
      }

      applyDocumentAttributes(lang);
      this.applyTranslations(document);

      if (window.Ecoville.UI && typeof window.Ecoville.UI.refreshIcons === 'function') {
        window.Ecoville.UI.refreshIcons();
      }

      document.dispatchEvent(new CustomEvent('ecoville:lang-changed', {
        detail: { lang: lang }
      }));
    }
  };

  window.Ecoville.I18n = I18n;

  document.addEventListener('DOMContentLoaded', function () {
    I18n.mountSwitchers();
    I18n.applyTranslations(document);
  });
})();
