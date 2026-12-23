import { PACKAGES } from "../data/catalogData.js";

export const quizGoals = [
  { id: "promosi", label: "Mempromosikan produk atau acara", needs: [
    ["landing-page", "Satu halaman berisi penjelasan dan kontak"],
    ["umkm-katalog", "Daftar produk yang bisa dicari pengunjung"],
    ["company-profile", "Beberapa halaman tentang usaha dan layanan"]
  ]},
  { id: "usaha", label: "Memperkenalkan perusahaan atau organisasi", needs: [
    ["company-profile", "Profil 5–8 halaman dengan formulir kontak"],
    ["landing-page", "Profil ringkas dalam satu halaman"],
    ["umkm-katalog", "Profil sekaligus katalog produk atau jasa"]
  ]},
  { id: "jualan", label: "Menjual produk secara daring", needs: [
    ["umkm-katalog", "Katalog produk, pesanan lewat WhatsApp"],
    ["e-commerce", "Keranjang belanja dan checkout WhatsApp"],
    ["landing-page", "Satu halaman untuk satu produk utama"]
  ]},
  { id: "kuliah", label: "Tugas kuliah atau skripsi", needs: [
    ["tugas-kuliah-harian", "Modul praktikum atau proyek sederhana"],
    ["skripsi-akademik", "Aplikasi penelitian lengkap dengan SRS, SDD, dan UML"]
  ]}
];

// The closest cheaper package that still serves the same purpose.
const lighter = {
  "e-commerce": "umkm-katalog",
  "umkm-katalog": "landing-page",
  "company-profile": "landing-page",
  "skripsi-akademik": "tugas-kuliah-harian"
};
const find = id => PACKAGES.find(pkg => pkg.id === id);

// Budgets come from catalogue prices, so every option fits at least one package.
export function quizBudgets(goalId) {
  const business = goalId !== "kuliah";
  return [...new Set(PACKAGES.filter(pkg => (pkg.number <= 4) === business).map(pkg => pkg.minPrice))]
    .sort((a, b) => a - b);
}

/** budget is null when the visitor has not decided. */
export function recommendPackage(needId, budget) {
  const ideal = find(needId);
  let pkg = ideal;
  while (budget !== null && pkg.minPrice > budget && lighter[pkg.id]) pkg = find(lighter[pkg.id]);
  return { pkg, ideal };
}
