import test from 'node:test';
import assert from 'node:assert/strict';
import { createHash } from 'node:crypto';
import { readFileSync } from 'node:fs';
import { ADDONS, PACKAGES, BUSINESS_INFO } from '../src/data/catalogData.js';
import { sanitizeUrl } from '../src/utils/securitySanitizer.js';
import { pages } from '../src/data/seo.js';
import { estimateProject } from '../src/utils/projectEstimate.js';
import { createWhatsAppPayload } from '../src/utils/documentEngine.js';
import { formatRupiah, formatWorkdays } from '../src/utils/displayFormat.js';

// Independent price and lead-time baseline. Review these when the catalogue changes.
const packages = {
  'landing-page': [200000, 3, 5],
  'umkm-katalog': [300000, 4, 7],
  'company-profile': [400000, 5, 8],
  'e-commerce': [450000, 6, 9],
  'skripsi-akademik': [500000, 5, 10],
  'tugas-kuliah-harian': [100000, 1, 3],
};
const extras = {
  'addon-srs-sdd': [50000, 1],
  'addon-uml': [50000, 0],
  'addon-new-page': [35000, 0],
  'addon-seo': [40000, 0],
  'addon-multilanguage': [45000, 0],
  'addon-mysql-crud': [60000, 0],
  'addon-custom-module': [50000, 0],
  'addon-auth-multi-role': [65000, 1],
  'addon-payment-gateway': [75000, 2],
  'addon-maintenance-daily': [50000, 1],
};

test('All public packages and extras are included', () => {
  assert.deepEqual(PACKAGES.map(p => p.id).sort(), Object.keys(packages).sort());
  assert.deepEqual(ADDONS.map(p => p.id).sort(), Object.keys(extras).sort());
});

for (const pkg of PACKAGES) {
  test(pkg.id + ' · every combination of extras', () => {
    const [base, min, max] = packages[pkg.id];
    const keys = Object.keys(extras);
    for (let mask = 0; mask < 2 ** keys.length; mask++) {
      const selected = keys.filter((_, i) => mask & (1 << i));
      const cost = selected.reduce((sum,id) => sum + extras[id][0], base);
      const days = selected.reduce((sum,id) => sum + extras[id][1], max);
      const result = estimateProject(pkg, selected);
      assert.equal(result.minPrice, cost);
      assert.equal(result.maxPrice, cost);
      assert.equal(result.dpMin, cost / 2);
      assert.equal(result.dpMax, cost / 2);
      assert.equal(result.minPrice - result.dpMin, cost / 2);
      assert.deepEqual([result.minDays,result.maxDays], [min,days]);
    }
  });

  test(pkg.id + ' · quantities, totals and WhatsApp draft', () => {
    const ids = ['addon-new-page','addon-maintenance-daily'];
    for (const [input, count, days] of [[-1,1,1],[2,2,2],[99,10,14]]) {
      const result = estimateProject(pkg, [...ids,ids[0]], Object.fromEntries(ids.map(id => [id,input])));
      assert.equal(result.minPrice, pkg.minPrice + count*35000 + days*50000);
      assert.equal(result.maxDays, pkg.maxDays + days);
      const data = {
        projectTitle:'Katalog & promosi', projectGoal:'Diskon 20% + gratis ongkir',
        inquiryId:'INQ-TEST', clientPhone:'81234567890', projectCategory:'Bisnis', functionalFeatures:[]
      };
      const url = new URL(createWhatsAppPayload(data, pkg, result.addons, result));
      assert.equal(BUSINESS_INFO.waNumber,'6285600386692');
      assert.equal(url.origin + url.pathname,'https://wa.me/6285600386692');
      const message = url.searchParams.get('text');
      for (const value of [data.projectTitle, data.projectGoal, pkg.name, formatRupiah(result.minPrice),
        formatRupiah(result.dpMin), formatWorkdays(pkg.minDays,result.maxDays)]) {
        assert.ok(message.includes(value), value);
      }
      assert.doesNotMatch(message,/undefined|NaN/);
    }
  });
}

test('Every public URL has a hosting rule and local preview image', () => {
  const config = JSON.parse(readFileSync('vercel.json','utf8'));
  for (const path of Object.keys(pages)) {
    if (path === '/') continue;
    const rule = config.rewrites.find(r => new RegExp('^'+r.source.replace(/:(page|slug)/,'')+'$').test(path));
    assert.ok(rule, path);
    const name = path.slice(1).replace('/', '-');
    assert.equal(rule.destination.replace(/:(page|slug)/,path.split('/').at(-1)), '/'+name+'.html');
    assert.ok(readFileSync('public/social/'+name+'.jpg').length);
  }
});

test('Hosting policies allow the inline startup and offline scripts', () => {
  const config = JSON.parse(readFileSync('vercel.json','utf8'));
  const policy = config.headers[0].headers.find(h=>h.key==='Content-Security-Policy').value;
  assert.ok(readFileSync('public/.htaccess','utf8').includes(policy));
  for (const file of ['index.html','public/offline.html']) {
    for (const [,script] of readFileSync(file,'utf8').matchAll(/<script>([\s\S]*?)<\/script>/g)) {
      const hash = createHash('sha256').update(script.replace(/\r\n?/g,'\n')).digest('base64');
      assert.ok(policy.includes("'sha256-"+hash+"'"),file+' needs updated script hashes');
    }
  }
});

test('Material links keep encoded paths and omit credentials', () => {
  assert.equal(sanitizeUrl('https://example.com/brief%20web'), 'https://example.com/brief%20web');
  assert.equal(sanitizeUrl('https://user:pass@example.com/'), '');
  assert.equal(sanitizeUrl('file:///draft'), '');
});
