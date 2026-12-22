const rupiah = new Intl.NumberFormat("id-ID", { maximumFractionDigits: 0 });

export function formatRupiah(amount) {
  const number = Number(amount);
  return (number < 0 ? "−" : "") + "Rp" + rupiah.format(Number.isFinite(number) ? Math.abs(number) : 0);
}

export function formatPriceRange(min, max = min) {
  return min === max ? formatRupiah(min) : formatRupiah(min) + "–" + formatRupiah(max);
}

export function formatWorkdays(min, max = min) {
  return (min === max ? String(min) : min + "–" + max) + " hari kerja";
}
