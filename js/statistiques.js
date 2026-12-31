/* ==========================================================================
   Ecoville Rabat — Logique du tableau de bord (pages/statistiques.html)
   Calcule tous les indicateurs et génère les graphiques Chart.js à partir
   des données réelles présentes dans Ecoville.Storage (LocalStorage).
   ========================================================================== */

(function () {
  const CATEGORY_COLORS = {
    dechets: '#145C43',
    eau: '#1B5E8A',
    air: '#4F9E78',
    littoral: '#4A93C4',
    sonore: '#E9A23B',
    autres: '#6E7F78'
  };

  let categoriesChart = null;
  let evolutionChart = null;
  let quartiersChart = null;

  function t(key) {
    return window.Ecoville.I18n ? window.Ecoville.I18n.t(key) : key;
  }

  function formatMonthLabel(monthKey) {
    const parts = monthKey.split('-');
    if (parts.length !== 2) return monthKey;
    const date = new Date(Number(parts[0]), Number(parts[1]) - 1, 1);
    const locale = window.Ecoville.I18n ? window.Ecoville.I18n.getLocale() : 'fr-FR';
    return date.toLocaleDateString(locale, { month: 'short', year: 'numeric' });
  }

  function destroyCharts() {
    if (categoriesChart) { categoriesChart.destroy(); categoriesChart = null; }
    if (evolutionChart) { evolutionChart.destroy(); evolutionChart = null; }
    if (quartiersChart) { quartiersChart.destroy(); quartiersChart = null; }
  }

  function renderKpis(stats) {
    document.getElementById('dash-total').textContent = String(stats.total);
    document.getElementById('dash-traites').textContent = String(stats.traites);
    document.getElementById('dash-taux').textContent = stats.tauxResolution + ' %';
    document.getElementById('dash-attente').textContent = String(stats.enAttente);
    document.getElementById('dash-encours').textContent = String(stats.enCours);
  }

  function renderCategoryBreakdown(stats) {
    const container = document.getElementById('category-breakdown');
    if (!container) return;

    const UI = window.Ecoville.UI;
    const I18n = window.Ecoville.I18n;
    const categories = window.Ecoville.CATEGORIES || [];

    container.innerHTML = categories.map(function (rawCat) {
      const cat = I18n ? I18n.getCategory(rawCat) : rawCat;
      const count = stats.parCategorie[cat.id] || 0;
      const pct = stats.total > 0 ? Math.round((count / stats.total) * 100) : 0;
      const color = CATEGORY_COLORS[cat.id] || '#145C43';

      return (
        '<div class="breakdown-row">' +
          '<span class="breakdown-row__label">' +
            '<span class="breakdown-row__dot" style="background-color:' + color + ';" aria-hidden="true"></span>' +
            UI.escapeHTML(cat.label) +
          '</span>' +
          '<span class="breakdown-row__val">' + count + ' (' + pct + ' %)</span>' +
        '</div>'
      );
    }).join('');
  }

  function renderCharts(stats, reports) {
    if (!window.Chart) {
      const UI = window.Ecoville.UI;
      ['chart-categories', 'chart-evolution', 'chart-quartiers'].forEach(function (id) {
        const canvas = document.getElementById(id);
        if (canvas && canvas.parentNode) {
          canvas.parentNode.innerHTML =
            '<div class="map-fallback">' +
              '<strong>' + UI.escapeHTML(t('stats.chartOfflineTitle')) + '</strong>' +
              '<span>' + UI.escapeHTML(t('stats.chartOfflineText')) + '</span>' +
            '</div>';
        }
      });
      return;
    }

    destroyCharts();

    const I18n = window.Ecoville.I18n;
    const categories = window.Ecoville.CATEGORIES || [];

    // 1. Répartition par catégorie (Doughnut)
    const catLabels = categories.map(function (c) {
      return I18n ? I18n.getCategory(c).label : c.label;
    });
    const catValues = categories.map(function (c) { return stats.parCategorie[c.id] || 0; });
    const catColors = categories.map(function (c) { return CATEGORY_COLORS[c.id] || '#145C43'; });

    categoriesChart = new window.Chart(document.getElementById('chart-categories'), {
      type: 'doughnut',
      data: {
        labels: catLabels,
        datasets: [{
          data: catValues,
          backgroundColor: catColors,
          borderWidth: 2,
          borderColor: '#FFFFFF'
        }]
      },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        cutout: '62%',
        plugins: {
          legend: {
            display: false
          }
        }
      }
    });

    // 2. Évolution mensuelle (Line)
    const sortedMonthKeys = Object.keys(stats.parMois).sort();
    const monthLabels = sortedMonthKeys.map(formatMonthLabel);
    const monthValues = sortedMonthKeys.map(function (k) { return stats.parMois[k]; });

    evolutionChart = new window.Chart(document.getElementById('chart-evolution'), {
      type: 'line',
      data: {
        labels: monthLabels,
        datasets: [{
          label: t('stats.evoDataset'),
          data: monthValues,
          borderColor: '#145C43',
          backgroundColor: 'rgba(20, 92, 67, 0.1)',
          borderWidth: 2.5,
          tension: 0.3,
          fill: true,
          pointBackgroundColor: '#145C43',
          pointBorderColor: '#FFFFFF',
          pointBorderWidth: 2,
          pointRadius: 5
        }]
      },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        plugins: {
          legend: { display: false }
        },
        scales: {
          y: {
            beginAtZero: true,
            ticks: { precision: 0, color: '#54645E' },
            grid: { color: '#E6EAE8' }
          },
          x: {
            ticks: { color: '#54645E' },
            grid: { display: false }
          }
        }
      }
    });

    // 3. Signalements par quartier (Bar horizontal)
    const quartierCounts = {};
    reports.forEach(function (r) {
      const q = r.quartier || t('stats.otherDistrict');
      quartierCounts[q] = (quartierCounts[q] || 0) + 1;
    });

    const sortedQuartiers = Object.keys(quartierCounts).sort(function (a, b) {
      return quartierCounts[b] - quartierCounts[a];
    });
    const quartierLabels = sortedQuartiers.map(function (q) {
      return I18n ? I18n.getDistrictLabel(q) : q;
    });

    quartiersChart = new window.Chart(document.getElementById('chart-quartiers'), {
      type: 'bar',
      data: {
        labels: quartierLabels,
        datasets: [{
          label: t('stats.distDataset'),
          data: sortedQuartiers.map(function (q) { return quartierCounts[q]; }),
          backgroundColor: '#1B5E8A',
          borderRadius: 6,
          maxBarThickness: 28
        }]
      },
      options: {
        indexAxis: 'y',
        responsive: true,
        maintainAspectRatio: false,
        plugins: {
          legend: { display: false }
        },
        scales: {
          x: {
            beginAtZero: true,
            ticks: { precision: 0, color: '#54645E' },
            grid: { color: '#E6EAE8' }
          },
          y: {
            ticks: { color: '#16241F' },
            grid: { display: false }
          }
        }
      }
    });
  }

  function refreshDashboard() {
    window.Ecoville.Storage.init();
    const stats = window.Ecoville.Storage.getStats();
    const reports = window.Ecoville.Storage.getAll();

    renderKpis(stats);
    renderCategoryBreakdown(stats);
    renderCharts(stats, reports);
  }

  document.addEventListener('DOMContentLoaded', function () {
    refreshDashboard();
    document.addEventListener('ecoville:data-updated', refreshDashboard);
    document.addEventListener('ecoville:lang-changed', refreshDashboard);
  });
})();
