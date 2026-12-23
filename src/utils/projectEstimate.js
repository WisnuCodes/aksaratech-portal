import { ADDONS } from "../data/catalogData.js";

export const units = {
  "addon-new-page": { label: "halaman", max: 10 },
  "addon-maintenance-daily": { label: "hari", max: 14 }
};

const extraDays = {
  "addon-payment-gateway": 2,
  "addon-auth-multi-role": 1,
  "addon-srs-sdd": 1,
  "addon-maintenance-daily": 1,
  "addon-blog": 1,
  "addon-shipping-cost": 1
};

export const addonTime = id => extraDays[id]
  ? (id === "addon-maintenance-daily" ? "Setiap hari pemeliharaan menambah " : "Menambah ") + extraDays[id] + " hari kerja."
  : "Tidak menambah hari kerja.";

export function estimateProject(pkg, ids, quantities = {}) {
  let minPrice = pkg.minPrice;
  let maxPrice = pkg.maxPrice;
  let maxDays = pkg.maxDays;
  const addons = ADDONS.filter(item => ids.includes(item.id)).map(item => {
    const unit = units[item.id];
    const count = quantities[item.id];
    const quantity = unit && Number.isInteger(count) ? Math.min(unit.max, Math.max(1, count)) : 1;
    minPrice += item.minPrice * quantity;
    maxPrice += item.maxPrice * quantity;
    maxDays += (extraDays[item.id] || 0) * quantity;
    return {
      ...item,
      name: unit ? item.name + " (" + quantity + " " + unit.label + ")" : item.name,
      minPrice: item.minPrice * quantity,
      maxPrice: item.maxPrice * quantity,
      quantity
    };
  });
  return {
    addons, minPrice, maxPrice, minDays: pkg.minDays, maxDays,
    dpMin: Math.round(minPrice / 2), dpMax: Math.round(maxPrice / 2)
  };
}
