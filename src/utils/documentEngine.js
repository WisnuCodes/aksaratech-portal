import { formatRupiah, formatWorkdays } from "./displayFormat.js";
import { BUSINESS_INFO } from "../data/catalogData.js";
export { formatRupiah };
import { describeDesign } from "../data/designs.js";
// Utility for Indonesian currency formatting, numbers-to-words (Terbilang), and ID generators

// Convert numbers to Indonesian words (Terbilang)
export function angkaTerbilang(nilai) {
  const angka = Math.floor(Math.abs(Number(nilai) || 0));
  const bilangan = [
    "", "Satu", "Dua", "Tiga", "Empat", "Lima",
    "Enam", "Tujuh", "Delapan", "Sembilan", "Sepuluh", "Sebelas"
  ];

  if (angka < 12) {
    return bilangan[angka];
  } else if (angka < 20) {
    return angkaTerbilang(angka - 10) + " Belas";
  } else if (angka < 100) {
    return angkaTerbilang(Math.floor(angka / 10)) + " Puluh " + angkaTerbilang(angka % 10);
  } else if (angka < 200) {
    return "Seratus " + angkaTerbilang(angka - 100);
  } else if (angka < 1000) {
    return angkaTerbilang(Math.floor(angka / 100)) + " Ratus " + angkaTerbilang(angka % 100);
  } else if (angka < 2000) {
    return "Seribu " + angkaTerbilang(angka - 1000);
  } else if (angka < 1000000) {
    return angkaTerbilang(Math.floor(angka / 1000)) + " Ribu " + angkaTerbilang(angka % 1000);
  } else if (angka < 1000000000) {
    return angkaTerbilang(Math.floor(angka / 1000000)) + " Juta " + angkaTerbilang(angka % 1000000);
  } else if (angka < 1000000000000) {
    return angkaTerbilang(Math.floor(angka / 1000000000)) + " Miliar " + angkaTerbilang(angka % 1000000000);
  }
  return String(nilai);
}

export function terbilangRupiah(nilai) {
  const hasil = angkaTerbilang(nilai).trim();
  if (!hasil) return "Nol Rupiah";
  return (hasil + " Rupiah").replace(/\s+/g, " ");
}

export function generateInquiryId() {
  const dateStr = new Date().toLocaleDateString("sv-SE", { timeZone: "Asia/Jakarta" }).replace(/-/g, "");
  const randomStr = Math.random().toString(36).substring(2, 6).toUpperCase();
  return `INQ-AT-${dateStr}-${randomStr}`;
}

const field = (label, value) => value && label + ": " + value;
const section = (title, lines) => {
  const filled = lines.filter(Boolean);
  return filled.length > 0 && ["*" + title + "*", ...filled].join("\n");
};

export function createWhatsAppPayload(data, pkg, addons, costs) {
  const phone = data.clientPhone.replace(/\D/g, "").replace(/^(?:62|0)/, "").replace(/^(\d{3})(\d{4})(\d+)$/, "$1-$2-$3");
  const materials = data.designReadiness && data.designReadiness[0] + data.designReadiness.slice(1).toLowerCase();
  const message = [
    "*PERMINTAAN PENAWARAN PROYEK*\nNo. " + data.inquiryId,
    "Halo Aksara Tech, saya ingin meminta penawaran resmi untuk proyek berikut.",
    section("DATA PROYEK", [
      field("Nama proyek", data.projectTitle),
      field("Jenis paket", pkg.name),
      field("Digunakan untuk", data.projectCategory),
      field("Tujuan", data.projectGoal),
      field("WhatsApp", "+62 " + phone),
      field("Email", data.clientEmail)
    ]),
    section("FITUR DALAM PAKET", data.functionalFeatures.map(feature => "- " + feature)),
    section("KEBUTUHAN KHUSUS", [
      field("Detail fitur", data.customFeatures),
      field("Fitur di luar paket", data.customModuleRequest),
      field("Materi", materials),
      field("Tautan materi", data.assetDriveUrl),
      field("Gaya desain", describeDesign(data.designPreference)),
      field("Referensi desain", data.designReference),
      field("Catatan", data.specialNotes)
    ]),
    section("RINCIAN BIAYA", [
      "Paket utama",
      "- " + pkg.name + ": " + formatRupiah(pkg.minPrice),
      addons.length > 0 && "\nLayanan tambahan",
      ...addons.map(item => "- " + item.name + ": " + formatRupiah(item.minPrice)),
      "\n*Total estimasi: " + formatRupiah(costs.minPrice) + "*",
      field("DP 50%", formatRupiah(costs.dpMin)),
      field("Pelunasan 50%", formatRupiah(costs.minPrice - costs.dpMin)),
      field("Anggaran saya", data.budget && formatRupiah(data.budget)),
      field("Waktu pengerjaan", formatWorkdays(costs.minDays, costs.maxDays))
    ]),
    section("KETENTUAN YANG SAYA SETUJUI", [
      "- Revisi maksimal 3 kali",
      "- DP tidak dapat dikembalikan setelah pengerjaan kode dimulai",
      "- Garansi perbaikan bug 7 hari kalender setelah serah terima",
      "- Biaya hosting dan domain terpisah"
    ]),
    "Mohon konfirmasi cakupan pekerjaan, biaya akhir, dan jadwal mulai. Terima kasih."
  ].filter(Boolean).join("\n\n");

  return "https://wa.me/" + BUSINESS_INFO.waNumber + "?text=" + encodeURIComponent(message);
}
