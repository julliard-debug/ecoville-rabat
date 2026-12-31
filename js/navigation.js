/* ==========================================================================
   Ecoville Rabat — Navigation commune et utilitaires d'interface
   Gère le menu mobile accessible, la page active, les icônes Lucide,
   les notifications toast et la réinitialisation des données de démonstration.
   ========================================================================== */

(function () {
  window.Ecoville = window.Ecoville || {};

  const UI = {
    /**
     * Retourne le chemin relatif vers la racine du projet selon la page courante.
     * Défini sur <html data-base-path="./"> (ou "../" / "../../" pour les sous-dossiers).
     */
    getBasePath: function () {
      const base = document.documentElement.getAttribute('data-base-path');
      return base || './';
    },

    /**
     * Résout un chemin d'image ou d'asset relatif vers la racine du site,
     * tout en conservant intacts les URLs externes et les images Base64.
     */
    resolveAssetPath: function (path) {
      if (!path) return '';
      if (/^(https?:|data:|blob:|\/)/i.test(path)) {
        return path;
      }
      const base = this.getBasePath().replace(/\/$/, '');
      const clean = String(path).replace(/^\.?\//, '');
      return base + '/' + clean;
    },

    /**
     * Échappe les caractères HTML spéciaux pour prévenir toute injection XSS
     * lors de l'insertion de données saisies par l'utilisateur.
     */
    escapeHTML: function (value) {
      if (value === null || value === undefined) return '';
      return String(value)
        .replace(/&/g, '&amp;')
        .replace(/</g, '&lt;')
        .replace(/>/g, '&gt;')
        .replace(/"/g, '&quot;')
        .replace(/'/g, '&#39;');
    },

    /**
     * Formate une date ISO dans la locale active (fr-FR, en-US, ar-MA).
     */
    formatDate: function (isoString) {
      const I18n = window.Ecoville.I18n;
      if (!isoString) return I18n ? I18n.t('common.noDate') : 'Date non renseignée';
      const date = new Date(isoString);
      if (isNaN(date.getTime())) return I18n ? I18n.t('common.invalidDate') : 'Date invalide';
      const locale = I18n ? I18n.getLocale() : 'fr-FR';
      return date.toLocaleDateString(locale, {
        day: 'numeric',
        month: 'short',
        year: 'numeric'
      });
    },

    /**
     * Initialise les icônes Lucide si la bibliothèque CDN est chargée.
     */
    refreshIcons: function () {
      if (window.lucide && typeof window.lucide.createIcons === 'function') {
        window.lucide.createIcons();
      }
    },

    /**
     * Affiche une notification non intrusive en bas à droite de l'écran.
     */
    showToast: function (message, type) {
      const toastType = type || 'info';
      let container = document.getElementById('toast-container');

      if (!container) {
        container = document.createElement('div');
        container.id = 'toast-container';
        container.className = 'toast-container';
        container.setAttribute('aria-live', 'polite');
        container.setAttribute('aria-atomic', 'true');
        document.body.appendChild(container);
      }

      const iconMap = {
        success: 'check-circle-2',
        warning: 'alert-triangle',
        info: 'info'
      };

      const toast = document.createElement('div');
      toast.className = 'toast toast--' + toastType;
      toast.setAttribute('role', 'status');

      const icon = document.createElement('i');
      icon.setAttribute('data-lucide', iconMap[toastType] || 'info');
      icon.setAttribute('aria-hidden', 'true');

      const text = document.createElement('span');
      text.textContent = message;

      toast.appendChild(icon);
      toast.appendChild(text);
      container.appendChild(toast);

      this.refreshIcons();

      window.setTimeout(function () {
        if (toast.parentNode) {
          toast.parentNode.removeChild(toast);
        }
      }, 4200);
    },

    /**
     * Active la navigation commune : lien actif, menu mobile et bouton de réinitialisation.
     */
    initNavigation: function () {
      const currentPage = document.body.getAttribute('data-page');

      // 1. Marquer le lien de la page courante pour l'accessibilité
      if (currentPage) {
        const navLinks = document.querySelectorAll('[data-nav-page]');
        navLinks.forEach(function (link) {
          if (link.getAttribute('data-nav-page') === currentPage) {
            link.classList.add('is-active');
            link.setAttribute('aria-current', 'page');
          } else {
            link.classList.remove('is-active');
            link.removeAttribute('aria-current');
          }
        });
      }

      // 2. Effet pilule flottante au scroll (style Image 3) et bouton retour en haut
      const siteHeader = document.getElementById('site-header');
      const backTopBtn = document.getElementById('nav-back-top');

      if (siteHeader) {
        const updateHeaderOnScroll = function () {
          if (window.scrollY > 50) {
            siteHeader.classList.add('is-scrolled');
          } else {
            siteHeader.classList.remove('is-scrolled');
          }
        };

        updateHeaderOnScroll();
        window.addEventListener('scroll', updateHeaderOnScroll, { passive: true });
      }

      if (backTopBtn) {
        backTopBtn.addEventListener('click', function () {
          window.scrollTo({ top: 0, behavior: 'smooth' });
        });
      }

      // 3. Menu mobile (hamburger)
      const toggleBtn = document.getElementById('nav-toggle');
      const navMenu = document.getElementById('nav-menu');

      if (toggleBtn && navMenu) {
        const getMenuLabel = function (isOpen) {
          const I18n = window.Ecoville.I18n;
          if (I18n) {
            return I18n.t(isOpen ? 'common.closeMenu' : 'common.openMenu');
          }
          return isOpen ? 'Fermer le menu de navigation' : 'Ouvrir le menu de navigation';
        };

        const closeMenu = function () {
          navMenu.classList.remove('is-open');
          toggleBtn.setAttribute('aria-expanded', 'false');
          toggleBtn.setAttribute('aria-label', getMenuLabel(false));
        };

        toggleBtn.addEventListener('click', function () {
          const isOpen = navMenu.classList.toggle('is-open');
          toggleBtn.setAttribute('aria-expanded', String(isOpen));
          toggleBtn.setAttribute('aria-label', getMenuLabel(isOpen));
        });

        document.addEventListener('ecoville:lang-changed', function () {
          const isOpen = navMenu.classList.contains('is-open');
          toggleBtn.setAttribute('aria-label', getMenuLabel(isOpen));
        });

        // Fermer le menu via la touche Échap
        document.addEventListener('keydown', function (event) {
          if (event.key === 'Escape' && navMenu.classList.contains('is-open')) {
            closeMenu();
            toggleBtn.focus();
          }
        });

        // Fermer le menu après clic sur un lien
        navMenu.querySelectorAll('a').forEach(function (link) {
          link.addEventListener('click', closeMenu);
        });
      }

      // 3. Bouton discret de réinitialisation des données de démonstration
      const resetButtons = document.querySelectorAll('[data-action="reset-demo"]');
      resetButtons.forEach(function (btn) {
        btn.addEventListener('click', function () {
          const confirmed = window.confirm(
            'Réinitialiser les signalements ? Les ajouts et modifications enregistrés dans ce navigateur seront remplacés par le jeu initial.'
          );
          if (!confirmed) return;

          if (window.Ecoville.Storage) {
            window.Ecoville.Storage.resetDemoData();
            UI.showToast('Les données ont été réinitialisées.', 'success');
          }
        });
      });

      // 4. Mise à jour des icônes Lucide
      this.refreshIcons();
    }
  };

  window.Ecoville.UI = UI;

  document.addEventListener('DOMContentLoaded', function () {
    UI.initNavigation();
  });
})();
