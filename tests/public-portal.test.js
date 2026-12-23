import test from 'node:test';
import assert from 'node:assert/strict';
import { createHash } from 'node:crypto';
import { readFileSync } from 'node:fs';
import { ADDONS, PACKAGES, BUSINESS_INFO } from '../src/data/catalogData.js';
import { sanitizeUrl } from '../src/utils/securitySanitizer.js';
import { pages } from '../src/data/seo.js';
import { estimateProject } from '../src/utils/projectEstimate.js';
import { compareQuery, estimateQuery, readComparison, readEstimate } from '../src/utils/estimateLink.js';
import { quizBudgets, quizGoals, recommendPackage } from '../src/utils/packageQuiz.js';
import { coveredAddons, fitToPackage, packageAddons } from '../src/utils/packageScope.js';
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
  'addon-google-maps': [25000, 0],
  'addon-dark-mode': [30000, 0],
  'addon-blog': [55000, 1],
  'addon-shipping-cost': [60000, 1],
  'addon-email-notification': [40000, 0],
  'addon-export-report': [45000, 0],
  'addon-user-manual': [35000, 0],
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
      assert.ok(message.includes("Jenis paket: " + pkg.name));
      assert.doesNotMatch(message,/undefined|NaN|null|false/);
      assert.doesNotMatch(message,/FITUR DALAM PAKET|KEBUTUHAN KHUSUS/); // empty sections are left out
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

test('Estimate links restore the same choices and ignore bad input', () => {
  const ids = ['addon-new-page','addon-seo'];
  const link = estimateQuery('e-commerce', ids, {'addon-new-page':3});
  assert.equal(link, '?paket=e-commerce&tambahan=new-page_3.seo');
  assert.deepEqual(readEstimate(new URLSearchParams(link)),
    {packageId:'e-commerce', addonIds:ids, quantities:{'addon-new-page':3}, budget:null});
  assert.deepEqual(readEstimate(new URLSearchParams('?paket=x&tambahan=zz.seo_9.seo.new-page_999.maintenance-daily_-4')),
    {packageId:'umkm-katalog', addonIds:['addon-seo','addon-new-page','addon-maintenance-daily'], quantities:{'addon-new-page':10}, budget:null});
  assert.deepEqual(readEstimate(new URLSearchParams('')), {packageId:'umkm-katalog', addonIds:[], quantities:{}, budget:null});
  assert.equal(readEstimate(new URLSearchParams(estimateQuery('e-commerce', [], {}, 600000))).budget, 600000);
  for (const [text,budget] of [['1',50000],['99999999',1500000],['602000',600000],['-5',null],['1e6',null]]) {
    assert.equal(readEstimate(new URLSearchParams({anggaran:text})).budget, budget, text);
  }
});

test('Comparison links keep up to three known packages', () => {
  assert.equal(compareQuery([]), '');
  assert.deepEqual(readComparison(new URLSearchParams(compareQuery(['umkm-katalog','e-commerce']))), ['umkm-katalog','e-commerce']);
  assert.deepEqual(readComparison(new URLSearchParams('?bandingkan=x.e-commerce.e-commerce')), ['e-commerce']);
  assert.equal(readComparison(new URLSearchParams({bandingkan:PACKAGES.map(pkg=>pkg.id).join('.')})).length, 3);
});

test('The package quiz reaches every package and never exceeds the chosen budget', () => {
  const reached = new Set();
  for (const goal of quizGoals) for (const [need] of goal.needs) {
    assert.equal(recommendPackage(need, null).pkg.id, need);
    for (const budget of quizBudgets(goal.id)) {
      const { pkg, ideal } = recommendPackage(need, budget);
      assert.ok(pkg.minPrice <= budget, need + ' ' + budget);
      if (ideal.minPrice <= budget) assert.equal(pkg, ideal);
      reached.add(pkg.id);
    }
  }
  assert.equal(reached.size, PACKAGES.length);
  assert.equal(recommendPackage('e-commerce', 400000).pkg.id, 'umkm-katalog');
});

test('Order drafts stay inside the chosen package', () => {
  const all = ADDONS.map(item => item.id);
  for (const pkg of PACKAGES) {
    assert.ok([...pkg.addonIds, ...pkg.includedAddonIds].every(id => all.includes(id)), pkg.id);
    // An extra is common, unusual or included, never two at once.
    const { common, others, included } = packageAddons(pkg);
    assert.equal(new Set([...common, ...others, ...included]).size, all.length);
    assert.equal(common.length + others.length + included.length, all.length);
    const draft = {selectedPackageId:pkg.id, projectCategory:'Tidak ada', skippedFeatures:[pkg.features[0]], selectedAddonIds:all};
    const fitted = fitToPackage(draft);
    assert.equal(fitted.projectCategory, pkg.purposes[0]);
    assert.deepEqual(fitted.functionalFeatures, pkg.features.slice(1));
    assert.deepEqual(fitted.selectedAddonIds, all.filter(id => !pkg.includedAddonIds.includes(id)));
    assert.equal(coveredAddons(pkg, all).length, included.length);
    assert.equal(fitToPackage({...draft, projectCategory:pkg.purposes[1]}).projectCategory, pkg.purposes[1]);
  }
  // Without a backend, login and system documents wait for the database extra.
  const draft = {selectedPackageId:'landing-page', skippedFeatures:[], customModuleRequest:'Jadwal', selectedAddonIds:['addon-uml','addon-srs-sdd','addon-auth-multi-role','addon-seo']};
  assert.deepEqual(fitToPackage(draft).selectedAddonIds, ['addon-seo']);
  assert.equal(fitToPackage(draft).customModuleRequest, '');
  const complete = fitToPackage({...draft, selectedAddonIds:[...draft.selectedAddonIds,'addon-mysql-crud','addon-custom-module']});
  assert.equal(complete.selectedAddonIds.length, 6);
  assert.equal(complete.customModuleRequest, 'Jadwal');
  assert.ok(fitToPackage({...draft, selectedPackageId:'umkm-katalog'}).selectedAddonIds.includes('addon-uml'));
  // On a static package the database sits directly above everything it unlocks.
  const { common, others } = packageAddons(PACKAGES.find(pkg => pkg.id === 'landing-page'));
  const order = [...common, ...others];
  const database = order.findIndex(item => item.id === 'addon-mysql-crud');
  const waiting = order.filter(item => item.needsDatabase).length;
  assert.ok(order.slice(database + 1, database + 1 + waiting).every(item => item.needsDatabase));
  // Unusual extras stay available, but a payment gateway needs a backend on a static package.
  const chosen = (selectedPackageId, ...selectedAddonIds) => fitToPackage({...draft, selectedPackageId, selectedAddonIds}).selectedAddonIds;
  assert.deepEqual(chosen('skripsi-akademik','addon-payment-gateway'), ['addon-payment-gateway']);
  assert.deepEqual(chosen('landing-page','addon-payment-gateway'), []);
  assert.equal(chosen('landing-page','addon-payment-gateway','addon-mysql-crud').length, 2);
  // Extras already covered by a package must not be charged again.
  const offered = id => chosen(id, ...all);
  for (const id of ['umkm-katalog','e-commerce','skripsi-akademik','tugas-kuliah-harian']) assert.ok(!offered(id).includes('addon-mysql-crud'), id);
  for (const id of ['skripsi-akademik','tugas-kuliah-harian']) assert.ok(!offered(id).includes('addon-auth-multi-role'), id);
  for (const id of ['addon-srs-sdd','addon-uml']) assert.ok(!offered('skripsi-akademik').includes(id), id);
});
