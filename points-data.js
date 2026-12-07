/* Combine official chart years without changing the generated bundles. */
(() => {
  const current = window.DVC_POINTS;
  if (!current) return;
  const prior = window.DVC_POINTS_2026;
  const next = window.DVC_POINTS_2028;
  const datasets = [prior, current, next].filter(Boolean);
  current.startDate = prior?.startDate || `${current.year}-01-01`;
  current.endDate = `${datasets.at(-1).year}-12-31`;
  current.years = datasets.map(dataset => dataset.year);

  for (const resort of current.resorts) {
    resort.sources = {};
    resort.periods = datasets.flatMap(dataset => {
      const chart = dataset.resorts.find(item => item.id === resort.id);
      if (!chart) return [];
      const year = dataset.year;
      resort.sources[year] = { url: chart.source, sha256: chart.sourceSha256 };
      if (dataset === prior) return chart.periods;
      return chart.periods.map(period => ({
        ...period,
        id: dataset === current ? period.id : `${year}-${period.id}`,
        label: `${year} · ${period.label}`
      }));
    });
  }
})();
