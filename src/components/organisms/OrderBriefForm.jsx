import { formatPriceRange as price, formatWorkdays } from "../../utils/displayFormat";
import AnimatedPrice from "../molecules/AnimatedPrice";
import { useRef, useEffect } from "react";
import { ArrowLeft, ArrowRight, Check, RotateCcw, Printer, Send, Wallet } from "../atoms/StudioIcons";
import { useOrderForm } from "../../hooks/useOrderForm";
import { PACKAGES, ADDONS } from "../../data/catalogData";
import { formatRupiah, terbilangRupiah } from "../../utils/documentEngine";
import AddonQuantity from "../molecules/AddonQuantity";
import StepIndicator from "../molecules/StepIndicator";
import { DesignStudio } from "./DesignStudio";
import { describeDesign, preset } from "../../data/designs";

const steps = [
  ["Kontak", "Kontak dan nama proyek", "Kami menggunakan data ini untuk menghubungi Anda dan menyiapkan penawaran."],
  ["Paket layanan", "Pilih paket layanan", "Bandingkan harga dan waktu pengerjaan. Estimasi biaya mengikuti pilihan Anda."],
  ["Tujuan", "Tujuan proyek", "Pilih kategori yang paling sesuai dengan penggunaan aplikasi."],
  ["Fitur", "Fitur yang dibutuhkan", "Pilih fitur yang Anda perlukan. Pilihan di sini tidak mengubah estimasi. Biaya tambahan dihitung pada langkah 6."],
  ["Materi dan desain", "Materi dan desain", "Beri tahu kami materi yang sudah tersedia dan tampilan yang Anda inginkan."],
  ["Layanan tambahan", "Layanan tambahan", "Lewati langkah ini jika paket utama sudah cukup. Pilihan tambahan akan masuk ke estimasi biaya."],
  ["Ringkasan", "Periksa permintaan Anda", "Pilih langkah sebelumnya untuk mengubah isian. Setelah Anda setuju, tinjau draf pesan di WhatsApp sebelum mengirimnya."]
];
const categories = ["UMKM & Bisnis", "Korporat / Agensi", "Toko Online / Retail", "Tugas Kuliah", "Organisasi / Portofolio"];
const materials = [
  "Lengkap (Logo, Teks, dan Gambar Siap)",
  "Sebagian (Hanya Logo dan Teks Kasar, butuh perapihan)",
  "Belum Ada (Butuh Dibantu Rancangkan)"
];
const featureOptions = [
  "Formulir Kontak / WA", "Etalase Katalog Produk Interaktif",
  "Database MySQL & CRUD", "Sistem Autentikasi Login & Multi-Role",
  "Ringkasan Dokumen Rekayasa SRS & SDD Formal", "Pemodelan UML Lengkap (Class, ERD, Use Case, Sequence)",
  "Keranjang Belanja & Checkout WhatsApp", "Pencarian & Filter Data Real-time",
  "Laporan & Rekapitulasi Data (Cetak / Ekspor)", "Optimasi SEO On-Page Dasar"
];



function Choice({ selected, onClick, children }) {
  return (
    <button type="button" className="brief-choice" aria-pressed={selected} onClick={onClick}>
      <span className="choice-mark">{selected && <Check size={15}/>}</span>
      <span>{children}</span>
    </button>
  );
}

function Review({ data, pkg, addons, costs }) {
  const rows = [
    ["WhatsApp", "+62 " + data.clientPhone], ["Email", data.clientEmail],
    ["Proyek", data.projectTitle], ["Kategori", data.projectCategory], ["Tujuan", data.projectGoal],
    ["Fitur", data.functionalFeatures.join(", ")], ["Fitur lain", data.customFeatures],
    ["Materi", data.designReadiness], ["Tautan materi", data.assetDriveUrl],
    ["Preferensi desain", describeDesign(data.designPreference)],
    ["Anggaran", data.budget && formatRupiah(data.budget)],
    ["Referensi", data.designReference], ["Modul khusus", data.customModuleRequest],
    ["Catatan", data.specialNotes], ["Paket", pkg.name + " · " + price(pkg.minPrice,pkg.maxPrice)],
    ...addons.map(item => [item.name,price(item.minPrice,item.maxPrice)]),
    ["Pengerjaan", formatWorkdays(costs.minDays, costs.maxDays)],
    ["Total estimasi", price(costs.minPrice,costs.maxPrice)],
    ["Terbilang", costs.minPrice === costs.maxPrice && terbilangRupiah(costs.minPrice)],
    ["DP 50%", price(costs.dpMin,costs.dpMax)],
    ["Pelunasan", price(costs.minPrice-costs.dpMin,costs.maxPrice-costs.dpMax)]
  ];
  return (
    <dl className="brief-review">
      {rows.filter(([,value]) => value).map(([label,value]) => (
        <div key={label}><dt>{label}</dt><dd>{value}</dd></div>
      ))}
    </dl>
  );
}

export default function OrderBriefForm({ preselectedPackageId }) {
  const {
    formData: data, currentStep, errors, selectedPackage: pkg, selectedAddons,
    calculations, updateField, toggleArrayItem, nextStep, prevStep, goToStep, resetForm, submitToWhatsApp
  } = useOrderForm(preselectedPackageId);
  const dialog = useRef(null);
  const stepHeading = useRef(null);
  const previousStep = useRef(currentStep);
  useEffect(()=>{
    if (previousStep.current !== currentStep) stepHeading.current?.focus({ preventScroll:true });
    previousStep.current = currentStep;
  }, [currentStep]);
  const [,title,description] = steps[currentStep-1];
  const bind = key => ({value: data[key] || "", onChange: event => updateField(key,event.target.value)});
  const note = (key,label,example) => (
    <label className="brief-field">{label}
      <textarea rows={3} placeholder={example} {...bind(key)}/>
    </label>
  );
  const agreement = (key,text) => (
    <div>
      <label className="brief-consent">
        <input type="checkbox" checked={!!data[key]} onChange={event => updateField(key,event.target.checked)}/>
        {text}
      </label>
      {errors[key] && <p role="alert">{errors[key]}</p>}
    </div>
  );

  return (
    <>
      <header className="brief-heading">
        <div>
          <h1>Mulai <span>proyek Anda</span></h1>
          <p>Draf disimpan di browser ini. Tinjau isinya sebelum membuka WhatsApp dan hindari mencantumkan kata sandi.</p>
        </div>
        <img src="/project-brief.svg" width="232" height="128" alt=""/>
      </header>
      <section id="order-form" className="order-brief-card" aria-label="Formulir proyek">
        <aside>
          <StepIndicator steps={steps} currentStep={currentStep} onStepClick={goToStep}/>
          <div className="brief-estimate" aria-live="polite">
            <div><Wallet size={18}/>Estimasi biaya</div>
            <strong>{calculations.minPrice===calculations.maxPrice ? <AnimatedPrice amount={calculations.minPrice}/> : price(calculations.minPrice,calculations.maxPrice)}</strong>
            {data.budget && <small>{data.budget >= calculations.maxPrice ? "Sisa anggaran " : "Melebihi anggaran "}{formatRupiah(Math.abs(data.budget-calculations.maxPrice))}</small>}
            <small>{pkg.shortName}{selectedAddons.length > 0 && " + " + selectedAddons.length + " tambahan"}</small>
          </div>
        </aside>
        <form onSubmit={event => {
          event.preventDefault();
          if (currentStep === steps.length) submitToWhatsApp();
          else nextStep();
        }}>
          <div className="brief-meta">
            <span>ID permintaan <b>{data.inquiryId}</b></span>
            <button type="button" onClick={() => dialog.current.showModal()}><RotateCcw size={16}/>Atur ulang</button>
          </div>
          <h2 tabIndex={-1} ref={stepHeading}>{title}</h2>
          <p>{description}</p>
          <div key={currentStep} className="brief-fields">
            {currentStep === 1 && <>
              <label className="brief-field">Nama proyek *
                <input className="form-input" placeholder="Contoh: Website katalog furnitur" aria-required="true"
                  aria-invalid={!!errors.projectTitle} {...bind("projectTitle")}/>
                {errors.projectTitle && <small role="alert">{errors.projectTitle}</small>}
              </label>
              <div className="brief-grid">
                <label className="brief-field">Nomor WhatsApp *
                  <span className="brief-phone">
                    <span>+62</span>
                    <input type="tel" className="form-input" autoComplete="tel-national" placeholder="812 3456 7890"
                      aria-required="true" aria-invalid={!!errors.clientPhone} value={data.clientPhone || ""}
                      onChange={event => updateField("clientPhone",event.target.value.replace(/[^\d\s-]/g,"").replace(/^(0|62)/,""))}/>
                  </span>
                  {errors.clientPhone ? <small role="alert">{errors.clientPhone}</small> : <small>Masukkan nomor tanpa angka 0 di awal.</small>}
                </label>
                <label className="brief-field">Email (opsional)
                  <input type="email" autoComplete="email" placeholder="nama@perusahaan.com" {...bind("clientEmail")}/>
                </label>
              </div>
              {errors.clientName && <p role="alert">{errors.clientName}</p>}
            </>}
            {currentStep === 2 && <>
              {data.budget && <div>Anggaran {formatRupiah(data.budget)} <button type="button"
                onClick={()=>updateField("budget",null)}>Hapus batas anggaran</button></div>}
              <div className="brief-grid">
                {PACKAGES.map(item => (
                  <Choice key={item.id} selected={data.selectedPackageId===item.id} onClick={() => updateField("selectedPackageId",item.id)}>
                    {item.name}<b>{price(item.minPrice,item.maxPrice)}</b>
                    <small>{formatWorkdays(item.minDays, item.maxDays)} · Hingga 3 revisi</small>
                    <small>{item.description}</small>
                  </Choice>
                ))}
              </div>
              {errors.selectedPackageId && <p role="alert">{errors.selectedPackageId}</p>}
            </>}
            {currentStep === 3 && <>
              <div className="brief-grid">
                {categories.map(item => <Choice key={item} selected={data.projectCategory===item} onClick={() => updateField("projectCategory",item)}>{item}</Choice>)}
              </div>
              {errors.projectCategory && <p role="alert">{errors.projectCategory}</p>}
              {note("projectGoal","Tujuan utama","Apa yang ingin Anda capai dengan aplikasi ini?")}
            </>}
            {currentStep === 4 && <>
              <div className="brief-grid">
                {[...new Set([...featureOptions,...data.functionalFeatures])].map(item =>
                  <Choice key={item} selected={data.functionalFeatures.includes(item)} onClick={() => toggleArrayItem("functionalFeatures",item)}>{item}</Choice>
                )}
              </div>
              {note("customFeatures","Fitur lainnya","Jelaskan alur atau fitur khusus yang Anda butuhkan.")}
            </>}
            {currentStep === 5 && <>
              <label className="brief-field">Kesiapan materi
                <select value={data.designReadiness} onChange={event => {
                  const value = event.target.value;
                  updateField("designReadiness",value);
                  if (value.startsWith("Belum Ada")) {
                    updateField("attachedFiles",[]);
                    updateField("assetDriveUrl","");
                  }
                }}>
                  {materials.map(item => <option key={item}>{item}</option>)}
                </select>
              </label>
              {data.designReadiness?.startsWith("Belum Ada") ?
                <p>Kami bisa membantu menyiapkan tata letak awal dan contoh konten. Anda belum perlu melampirkan berkas.</p> :
                <label className="brief-field">Tautan materi (opsional)
                  <input type="url" placeholder="https://drive.google.com/..." aria-invalid={!!errors.assetDriveUrl} {...bind("assetDriveUrl")}/>
                  {errors.assetDriveUrl && <small role="alert">{errors.assetDriveUrl}</small>}
                  <small>Bagikan tautan Google Drive, Dropbox, Figma, atau OneDrive dengan izin lihat untuk tim kami.</small>
                </label>
              }
              <div className="brief-design">
                <b>Preferensi desain (opsional)</b>
                {data.designPreference ? <>
                  <DesignStudio value={data.designPreference} onChange={value=>updateField("designPreference",value)}/>
                  <button type="button" onClick={()=>updateField("designPreference",null)}>Hapus preferensi</button>
                </> : <div><button data-action="secondary" type="button" onClick={()=>updateField("designPreference",preset())}>Coba gaya dan warna</button></div>}
              </div>
              {note("designReference","Referensi desain (opsional)","Warna, gaya visual, atau situs yang Anda sukai.")}
            </>}
            {currentStep === 6 && <>
              <div className="brief-grid">
                {ADDONS.map(item => (
                  <Choice key={item.id} selected={data.selectedAddonIds.includes(item.id)} onClick={() => toggleArrayItem("selectedAddonIds",item.id)}>
                    {item.name}<b>{item.priceDisplay}</b><small>{item.description}</small>
                  </Choice>
                ))}
              </div>
              {selectedAddons.map(item => (
                <AddonQuantity key={item.id} item={item} onChange={count =>
                  updateField("addonQuantities", {...data.addonQuantities,[item.id]:count})}/>
              ))}
              {note("customModuleRequest","Permintaan modul khusus","Jelaskan modul agar kami bisa menilai kompleksitas dan biayanya.")}
              {note("specialNotes","Catatan tambahan (opsional)","Hal lain yang perlu kami ketahui.")}
            </>}
            {currentStep === 7 && <>
              <div className="paper-title">Aksara Tech / Ringkasan kebutuhan proyek</div>
              <button type="button" className="brief-print" onClick={()=>window.print()}><Printer size={17}/>Cetak ringkasan</button>
              <Review data={data} pkg={pkg} addons={selectedAddons} costs={calculations}/>
              <p>Garansi perbaikan bug kode berlaku selama 7 hari kalender.</p>
              {agreement("serverExclusionAgreed","Saya memahami bahwa sewa hosting, pembelian domain, dan pemeliharaan server fisik atau cloud tidak termasuk dalam layanan Aksara Tech.")}
              {agreement("termsAgreed","Saya menyetujui ketentuan layanan Aksara Tech, termasuk maksimal 3 kali revisi, DP 50% yang tidak dapat dikembalikan setelah pengerjaan kode dimulai, dan kebijakan privasi.")}
            </>}
          </div>
          <div className="brief-actions">
            {currentStep > 1 ? <button data-action="secondary" type="button" onClick={prevStep}><ArrowLeft size={17}/>Kembali</button> : <small>* Wajib diisi</small>}
            {currentStep === steps.length ?
              <button data-action="primary" type="submit" className="brief-primary"><Send size={17}/>Buka WhatsApp</button> :
              <button data-action="primary" type="submit" className="brief-primary">Lanjut ke {steps[currentStep][0].toLowerCase()} <ArrowRight size={18}/></button>}
          </div>
        </form>
      </section>
      <dialog ref={dialog} aria-labelledby="reset-title">
        <h2 id="reset-title">Atur ulang formulir?</h2>
        <p>Semua isian draf ini akan dihapus dan ID permintaan baru akan dibuat.</p>
        <div className="brief-actions">
          <button data-action="secondary" type="button" onClick={() => dialog.current.close()}>Batal</button>
          <button data-action="danger" type="button" className="brief-primary" onClick={() => {dialog.current.close(); resetForm();}}>Atur ulang</button>
        </div>
      </dialog>
    </>
  );
}
