const assert = require('node:assert/strict');
const { readFileSync } = require('node:fs');
const { join } = require('node:path');
const test = require('node:test');
const { runInNewContext } = require('node:vm');
const { rateForDate } = require('../app.js');

const read = path => readFileSync(join(__dirname, '..', path), 'utf8');
const html = read('index.html');
const window = {};
for (const [, script] of html.matchAll(/<script src="(points-[^"]+\.js)"><\/script>/g)) {
  runInNewContext(read(script), { window });
}
const pointData = window.DVC_POINTS;

test('the 2028 bundle matches the JSON and covers each night for all 17 resorts', () => {
  const chart = JSON.parse(read('points-2028.json'));
  assert.deepEqual(JSON.parse(JSON.stringify(window.DVC_POINTS_2028)), chart);
  assert.equal(chart.resorts.length, 17);
  assert.equal(pointData.startDate, '2026-10-20');
  assert.equal(pointData.endDate, '2028-12-31');
  assert.deepEqual(Array.from(pointData.years), [2026, 2027, 2028]);

  for (const resort of chart.resorts) {
    const mergedResort = pointData.resorts.find(({ id }) => id === resort.id);
    assert.equal(mergedResort.sources[2028].url, resort.source);
    assert.deepEqual(JSON.parse(JSON.stringify(mergedResort.categories)), resort.categories);
    assert.equal(new Set(mergedResort.periods.map(({ id }) => id)).size, mergedResort.periods.length);
    const covered = new Set();
    for (const period of resort.periods) {
      assert.equal(period.rates.length, resort.categories.length);
      for (const range of period.ranges) {
        const end = new Date(range.end + 'T00:00:00Z');
        for (const date = new Date(range.start + 'T00:00:00Z'); date <= end; date.setUTCDate(date.getUTCDate() + 1)) {
          assert.equal(date.getUTCFullYear(), 2028, resort.id);
          const iso = date.toISOString().slice(0, 10);
          assert.ok(!covered.has(iso), resort.id + ' overlaps on ' + iso);
          covered.add(iso);
        }
      }
    }
    assert.equal(covered.size, 366, resort.id);
  }
});

test('Saratoga Springs uses the official seasonal and weekday rates on each stay night', () => {
  const comparison = { resort: 'SSR', room: 'Deluxe Studio', view: 'Standard' };
  const dates = ['2026-12-17', '2027-12-31', '2028-01-01', '2028-01-02', '2028-02-29', '2028-08-09', '2028-12-01', '2029-01-01'];
  const rates = dates.map(date => rateForDate(pointData, comparison, new Date(date + 'T00:00:00Z')));
  assert.deepEqual(rates, [13, 25, 15, 12, 15, 13, 16, null]);
});

test('manual points still apply outside the official chart dates', () => {
  const comparison = { resort: '', weekday: 0, weekend: 42 };
  assert.equal(rateForDate(pointData, comparison, new Date('2029-01-01T00:00:00Z')), 0);
});
