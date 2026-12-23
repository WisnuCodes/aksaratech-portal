import { ADDONS, PACKAGES } from "../data/catalogData.js";
import { units } from "./projectEstimate.js";

export const DEFAULT_PACKAGE = "umkm-katalog";
export const BUDGET = { min: 50000, max: 1500000, step: 5000 };

// Example: ?paket=e-commerce&tambahan=seo.new-page_3&anggaran=600000
export function estimateQuery(packageId, addonIds, quantities = {}, budget = null) {
  const params = new URLSearchParams({ paket: packageId });
  const extras = ADDONS.filter(item => addonIds.includes(item.id)).map(({ id }) =>
    id.replace("addon-", "") + (units[id] && quantities[id] > 1 ? "_" + quantities[id] : ""));
  if (extras.length) params.set("tambahan", extras.join("."));
  if (budget) params.set("anggaran", budget);
  return "?" + params;
}

// Links are visitor input: unknown packages, extras, quantities and budgets fall back to safe values.
export function readEstimate(params) {
  const packageId = PACKAGES.find(pkg => pkg.id === params.get("paket"))?.id || DEFAULT_PACKAGE;
  const addonIds = [];
  const quantities = {};
  for (const part of (params.get("tambahan") || "").split(".")) {
    const [name, count] = part.split("_");
    const id = "addon-" + name;
    if (!ADDONS.some(item => item.id === id) || addonIds.includes(id)) continue;
    addonIds.push(id);
    if (units[id] && /^\d+$/.test(count)) quantities[id] = Math.min(units[id].max, Math.max(1, Number(count)));
  }
  const amount = params.get("anggaran");
  const budget = /^\d+$/.test(amount)
    ? Math.min(BUDGET.max, Math.max(BUDGET.min, Math.round(amount / BUDGET.step) * BUDGET.step)) : null;
  return { packageId, addonIds, quantities, budget };
}

// Example: ?bandingkan=umkm-katalog.e-commerce
export function compareQuery(ids) {
  return ids.length ? "?" + new URLSearchParams({ bandingkan: ids.join(".") }) : "";
}

export function readComparison(params) {
  const ids = (params.get("bandingkan") || "").split(".");
  return PACKAGES.map(pkg => pkg.id).filter(id => ids.includes(id)).slice(0, 3);
}

/** Keep the address bar shareable. The router would scroll to the top on every change. */
export function showInAddress(query) {
  window.history.replaceState(window.history.state, "", window.location.pathname + query + window.location.hash);
}
