/* ==========================================================================
   Ecoville Rabat — Couche d'accès aux données (Storage)
   --------------------------------------------------------------------------
   Rôle pédagogique & architecture évolutive :
   Ce fichier centralise TOUTES les opérations de lecture/écriture des
   signalements. En phase 1, les données sont stockées dans le navigateur
   via LocalStorage.

   Pour connecter plus tard une API Node.js ou Supabase :
   Il suffira de remplacer le contenu de ces méthodes par des appels
   asynchrones (fetch / supabase.from('signalements')) sans devoir modifier
   la structure HTML ni le design de l'application.
   ========================================================================== */

(function () {
  window.Ecoville = window.Ecoville || {};

  const STORAGE_KEY = 'ecoville_rabat_signalements_v5';

  /**
   * Copie profonde simple pour éviter de modifier accidentellement les
   * données de démonstration d'origine en mémoire.
   */
  function cloneData(data) {
    return JSON.parse(JSON.stringify(data));
  }

  /**
   * Vérifie si LocalStorage est disponible (ex. navigation privée restrictive).
   */
  function canUseLocalStorage() {
    try {
      const testKey = '__ecoville_test__';
      window.localStorage.setItem(testKey, '1');
      window.localStorage.removeItem(testKey);
      return true;
    } catch (error) {
      return false;
    }
  }

  let memoryFallback = null;

  function readRaw() {
    if (!canUseLocalStorage()) {
      return memoryFallback;
    }
    try {
      const raw = window.localStorage.getItem(STORAGE_KEY);
      if (!raw) return null;
      const parsed = JSON.parse(raw);
      return Array.isArray(parsed) ? parsed : null;
    } catch (error) {
      return null;
    }
  }

  function writeRaw(items) {
    if (!canUseLocalStorage()) {
      memoryFallback = cloneData(items);
      return { ok: true, fallback: true };
    }
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(items));
      return { ok: true, fallback: false };
    } catch (error) {
      // Ex. QuotaExceededError lorsqu'une photo Base64 est trop volumineuse
      return { ok: false, error: error };
    }
  }

  /**
   * Génère un identifiant unique lisible (ex. SR-2026-010).
   */
  function generateId(existingItems) {
    const year = new Date().getFullYear();
    const prefix = 'SR-' + year + '-';
    let maxSeq = 0;

    existingItems.forEach(function (item) {
      if (typeof item.id === 'string' && item.id.indexOf(prefix) === 0) {
        const num = parseInt(item.id.slice(prefix.length), 10);
        if (!isNaN(num) && num > maxSeq) {
          maxSeq = num;
        }
      }
    });

    const nextSeq = String(maxSeq + 1).padStart(3, '0');
    return prefix + nextSeq;
  }

  const Storage = {
    STORAGE_KEY: STORAGE_KEY,

    /**
     * Initialise le stockage avec les signalements de démonstration s'il est vide.
     */
    init: function () {
      const existing = readRaw();
      if (!existing || existing.length === 0) {
        const initial = cloneData(window.Ecoville.DEMO_SIGNALEMENTS || []);
        writeRaw(initial);
        return initial;
      }
      return existing;
    },

    /**
     * Retourne tous les signalements triés du plus récent au plus ancien.
     */
    getAll: function () {
      const items = this.init();
      return items.slice().sort(function (a, b) {
        return new Date(b.dateCreation).getTime() - new Date(a.dateCreation).getTime();
      });
    },

    /**
     * Recherche un signalement par son identifiant.
     */
    getById: function (id) {
      if (!id) return null;
      const items = this.init();
      return items.find(function (item) {
        return item.id === id;
      }) || null;
    },

    /**
     * Crée et enregistre un nouveau signalement citoyen.
     */
    create: function (payload) {
      const items = this.init();
      const nowIso = new Date().toISOString();
      const categories = window.Ecoville.CATEGORIES || [];
      const catObj = categories.find(function (c) { return c.id === payload.categorie; });
      const fallbackPhoto = catObj ? catObj.defaultImage : 'assets/images/demo-autres.svg';

      const newReport = {
        id: generateId(items),
        titre: (payload.titre || '').trim(),
        categorie: payload.categorie || 'autres',
        description: (payload.description || '').trim(),
        quartier: (payload.quartier || '').trim(),
        adresse: (payload.adresse || '').trim(),
        latitude: typeof payload.latitude === 'number' ? payload.latitude : null,
        longitude: typeof payload.longitude === 'number' ? payload.longitude : null,
        photo: payload.photo || fallbackPhoto,
        dateCreation: nowIso,
        statut: 'en_attente',
        dateMiseAJour: nowIso,
        noteAgent: '',
        photoApres: ''
      };

      items.push(newReport);
      const result = writeRaw(items);

      if (!result.ok) {
        return { success: false, error: 'storage_quota', report: null };
      }

      document.dispatchEvent(new CustomEvent('ecoville:data-updated', { detail: { action: 'create', report: newReport } }));
      return { success: true, report: newReport };
    },

    /**
     * Met à jour un signalement existant (utilisé notamment par l'espace agent).
     */
    update: function (id, patch) {
      const items = this.init();
      const index = items.findIndex(function (item) { return item.id === id; });

      if (index === -1) {
        return { success: false, error: 'not_found', report: null };
      }

      const updated = Object.assign({}, items[index], patch, {
        id: items[index].id, // Empêche la modification accidentelle de l'ID
        dateMiseAJour: new Date().toISOString()
      });

      items[index] = updated;
      const result = writeRaw(items);

      if (!result.ok) {
        return { success: false, error: 'storage_quota', report: null };
      }

      document.dispatchEvent(new CustomEvent('ecoville:data-updated', { detail: { action: 'update', report: updated } }));
      return { success: true, report: updated };
    },

    /**
     * Calcule dynamiquement tous les indicateurs à partir des données stockées.
     */
    getStats: function () {
      const items = this.getAll();
      const categories = window.Ecoville.CATEGORIES || [];

      const parCategorie = {};
      categories.forEach(function (cat) {
        parCategorie[cat.id] = 0;
      });

      const parMois = {};
      let traites = 0;
      let enAttente = 0;
      let enCours = 0;

      items.forEach(function (item) {
        if (item.statut === 'traite') traites += 1;
        else if (item.statut === 'en_cours') enCours += 1;
        else enAttente += 1;

        if (parCategorie.hasOwnProperty(item.categorie)) {
          parCategorie[item.categorie] += 1;
        } else {
          parCategorie[item.categorie] = 1;
        }

        const dateObj = new Date(item.dateCreation);
        if (!isNaN(dateObj.getTime())) {
          const monthKey = dateObj.getUTCFullYear() + '-' + String(dateObj.getUTCMonth() + 1).padStart(2, '0');
          parMois[monthKey] = (parMois[monthKey] || 0) + 1;
        }
      });

      const total = items.length;
      const tauxResolution = total > 0 ? Math.round((traites / total) * 100) : 0;

      return {
        total: total,
        traites: traites,
        enAttente: enAttente,
        enCours: enCours,
        tauxResolution: tauxResolution,
        parCategorie: parCategorie,
        parMois: parMois
      };
    },

    /**
     * Réinitialise le stockage avec les données de démonstration d'origine.
     */
    resetDemoData: function () {
      const initial = cloneData(window.Ecoville.DEMO_SIGNALEMENTS || []);
      writeRaw(initial);
      document.dispatchEvent(new CustomEvent('ecoville:data-updated', { detail: { action: 'reset' } }));
      return initial;
    }
  };

  window.Ecoville.Storage = Storage;
})();
