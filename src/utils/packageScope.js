import { ADDONS, PACKAGES } from "../data/catalogData.js";

const DATABASE = "addon-mysql-crud";
export const CUSTOM_FEATURE = "addon-custom-module";

/** A static package has no backend for logins, payments or system documents until the database extra is chosen. */
export const lacksDatabase = (pkg, item, ids) =>
  !!item.needsDatabase && !pkg.includedAddonIds.includes(DATABASE) && !ids.includes(DATABASE);

/**
 * Extras sorted for a package: `common` suit it best, `others` are unusual but can still be chosen,
 * `included` are already paid for. The database and the extras that wait for it
 * sit next to each other: at the end of `common` and the start of `others`.
 */
export function packageAddons(pkg) {
  const included = ADDONS.filter(item => pkg.includedAddonIds.includes(item.id));
  const open = ADDONS.filter(item => !included.includes(item));
  const rank = item => lacksDatabase(pkg, item, []) ? 2 : item.id === DATABASE ? 1 : 0;
  return {
    common: open.filter(item => pkg.addonIds.includes(item.id)).sort((a, b) => rank(a) - rank(b)),
    others: open.filter(item => !pkg.addonIds.includes(item.id)).sort((a, b) => rank(b) - rank(a)),
    included
  };
}

/** The chosen extras that count towards the estimate. */
export const fitAddons = (pkg, ids) =>
  ADDONS.filter(item => ids.includes(item.id) && !pkg.includedAddonIds.includes(item.id) && !lacksDatabase(pkg, item, ids)).map(item => item.id);

/** Names of chosen extras that the package already covers. */
export const coveredAddons = (pkg, ids) =>
  packageAddons(pkg).included.filter(item => ids.includes(item.id)).map(item => item.name);

/**
 * Read a draft through its package: purpose, and features never leave the package details, and extras it already covers are not charged.
 * The draft itself keeps every choice, so returning to an earlier package restores them.
 */
export function fitToPackage(draft) {
  const pkg = PACKAGES.find(item => item.id === draft.selectedPackageId) || PACKAGES[1];
  const selectedAddonIds = fitAddons(pkg, draft.selectedAddonIds);
  return {
    ...draft,
    projectCategory: pkg.purposes.includes(draft.projectCategory) ? draft.projectCategory : pkg.purposes[0],
    functionalFeatures: pkg.features.filter(item => !draft.skippedFeatures.includes(item)),
    selectedAddonIds,
    customModuleRequest: selectedAddonIds.includes(CUSTOM_FEATURE) ? draft.customModuleRequest : ""
  };
}
