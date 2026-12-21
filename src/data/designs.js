export const concepts = [
  { name: "Sela Studio", type: "Arsitektur", packageId: "company-profile", color: "#936143", style: "Editorial",
    title: "Ruang untuk pulang.", action: "Lihat proyek", details: ["Hunian tropis dengan taman dalam dan ruang keluarga terbuka.", "Batu alam dan kisi kayu untuk ruang kerja yang teduh.", "Vila dua lantai dengan teras menghadap perbukitan."], items: ["Rumah Sore", "Paviliun Batu", "Vila Utara"] },
  { name: "Kopi Karsa", type: "Katalog kopi", packageId: "umkm-katalog", color: "#186452", style: "Minimalis",
    title: "Seduh cerita baru.", action: "Lihat kopi", details: ["Aceh / Cokelat dan rempah / 200 g", "Bali / Jeruk dan karamel / 200 g", "Sulawesi / Kakao dan kacang / 200 g"], items: ["Gayo", "Kintamani", "Toraja"] },
  { name: "Lintas", type: "Wisata alam", packageId: "landing-page", color: "#254ed5", style: "Tegas",
    title: "Lepas ke alam.", action: "Lihat rute", details: ["Dieng / Kemah satu malam di punggung bukit.", "Jawa Timur / Tur fajar dan lautan pasir.", "Lombok / Pendakian tiga hari bersama pemandu."], items: ["Prau", "Bromo", "Rinjani"] },
  { name: "Saji", type: "Restoran", packageId: "umkm-katalog", color:"#a6422a", style:"Editorial",
    title:"Rasa dari kebun.", action:"Lihat menu", details:["Sayuran segar, tomat ceri, dan saus jeruk.", "Pasta segar dengan tomat panggang dan basil.", "Labu panggang dengan krim dan roti renyah."], items:["Salad kebun","Pasta tomat","Sup labu"] },
  { name: "Ruang Ilmu", type: "Pendidikan", packageId:"company-profile",color:"#254ed5",style:"Minimalis",
    title:"Belajar lewat karya.", action:"Lihat kelas", details:["Buat satu poster digital dalam empat sesi.", "Susun hierarki huruf untuk majalah digital.", "Bangun prototipe responsif untuk portofolio."], items:["Ilustrasi","Tipografi","Desain web"] },
  { name:"Nadi", type:"Klinik", packageId:"landing-page",color:"#186452",style:"Minimalis",
    title:"Sehat bersama.", action:"Lihat layanan", details:["Jadwal dokter umum tersedia Senin hingga Jumat.", "Pendaftaran pemeriksaan tersedia mulai pukul 08.00.", "Hubungi petugas untuk ketersediaan jadwal vaksinasi."], items:["Konsultasi","Cek kesehatan","Vaksinasi"] }
];

export function preset(index = 0) {
  const { style, color } = concepts[index];
  return { index, style, color, theme: "Terang", font: "Otomatis", shape: "Otomatis" };
}

export function describeDesign(value) {
  if (!value) return "";
  const { index, style, color, theme } = value;
  return [concepts[index]?.name, style, color, "Tema " + theme,
    value.font && value.font!=="Otomatis" && "Huruf " + value.font,
    value.shape && value.shape!=="Otomatis" && "Tombol " + value.shape].filter(Boolean).join(" · ");
}
