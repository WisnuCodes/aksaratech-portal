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

export function createWhatsAppPayload(data, pkg, addons, costs) {
  const phone = data.clientPhone.replace(/[\s-]/g, "").replace(/^(?:\+62|62|0)/, "");
  const design = [describeDesign(data.designPreference), data.designReference].filter(Boolean).join(" · ");
  const message = [
    "Halo Aksara Tech, saya ingin meminta penawaran untuk proyek berikut.",
    null,
    "*" + data.projectTitle + "*",
    "Referensi " + data.inquiryId,
    "WhatsApp +62 " + phone,
    data.clientEmail && "Email " + data.clientEmail,
    "Kategori " + data.projectCategory,
    data.projectGoal && "Tujuan — " + data.projectGoal,
    null,
    "*Kebutuhan proyek*",
    ...data.functionalFeatures.map(feature => "• " + feature),
    data.customFeatures && "Fitur lain — " + data.customFeatures,
    data.customModuleRequest && "Modul khusus — " + data.customModuleRequest,
    data.designReadiness && "Materi — " + data.designReadiness,
    design && "Referensi desain — " + design,
    data.assetDriveUrl && "Tautan materi — " + data.assetDriveUrl,
    data.specialNotes && "Catatan — " + data.specialNotes,
    null,
    "*Estimasi biaya dan waktu*",
    pkg.name + " · " + formatRupiah(pkg.minPrice),
    ...addons.map(item => "• " + item.name + " · " + formatRupiah(item.minPrice)),
    data.budget && "Anggaran " + formatRupiah(data.budget),
    "Total " + formatRupiah(costs.minPrice),
    "DP 50% " + formatRupiah(costs.dpMin),
    "Pelunasan " + formatRupiah(costs.minPrice - costs.dpMin),
    "Pengerjaan " + formatWorkdays(costs.minDays, costs.maxDays),
    null,
    "Saya memahami batas 3 putaran revisi dan garansi perbaikan bug selama 7 hari kalender setelah serah terima. Hosting dan domain terpisah.",
    "Mohon konfirmasi cakupan, biaya akhir, dan jadwal pengerjaan. Terima kasih."
  ].filter(line => line === null || Boolean(line)).join("\n");

  return "https://wa.me/" + BUSINESS_INFO.waNumber + "?text=" + encodeURIComponent(message);
}
