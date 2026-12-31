/* ==========================================================================
   Ecoville Rabat — Authentification de l'espace agent (sessionStorage)
   --------------------------------------------------------------------------
   Remarque pédagogique :
   Dans cette version frontend (HTML/CSS/JS), la connexion agent repose sur
   sessionStorage avec des identifiants locaux prédéfinis.
   Pour passer en production (Supabase Auth ou API Node.js), seule cette
   couche devra être remplacée.
   ========================================================================== */

(function () {
  window.Ecoville = window.Ecoville || {};

  const SESSION_KEY = 'ecoville_agent_session_v1';
  const DEFAULT_CREDENTIALS = {
    username: 'agent.rabat',
    password: 'ecoville2026',
    fullName: 'Équipe Propreté Rabat',
    zone: 'Ville de Rabat'
  };

  function getSession() {
    try {
      const raw = window.sessionStorage.getItem(SESSION_KEY);
      return raw ? JSON.parse(raw) : null;
    } catch (error) {
      return null;
    }
  }

  const AgentAuth = {
    CREDENTIALS: DEFAULT_CREDENTIALS,

    login: function (username, password) {
      const cleanUser = String(username || '').trim().toLowerCase();
      const cleanPass = String(password || '').trim();

      if (cleanUser === DEFAULT_CREDENTIALS.username && cleanPass === DEFAULT_CREDENTIALS.password) {
        const session = {
          username: DEFAULT_CREDENTIALS.username,
          fullName: DEFAULT_CREDENTIALS.fullName,
          zone: DEFAULT_CREDENTIALS.zone,
          connectedAt: new Date().toISOString()
        };
        try {
          window.sessionStorage.setItem(SESSION_KEY, JSON.stringify(session));
        } catch (error) {
          // Ignore les erreurs de stockage privé
        }
        return { success: true, agent: session };
      }

      const errMsg = window.Ecoville.I18n
        ? window.Ecoville.I18n.t('agent.login.error')
        : 'Identifiant ou mot de passe incorrect.';
      return { success: false, error: errMsg };
    },

    logout: function () {
      try {
        window.sessionStorage.removeItem(SESSION_KEY);
      } catch (error) {
        // Ignore
      }
      window.location.href = 'connexion.html';
    },

    isAuthenticated: function () {
      return Boolean(getSession());
    },

    getAgent: function () {
      return getSession();
    },

    requireAuth: function () {
      if (!this.isAuthenticated()) {
        window.location.replace('connexion.html');
        return false;
      }
      return true;
    }
  };

  window.Ecoville.AgentAuth = AgentAuth;
})();
