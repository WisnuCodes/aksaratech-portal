import { formatPriceRange as price, formatWorkdays } from "../../utils/displayFormat";
import AnimatedPrice from "../molecules/AnimatedPrice";
import { Fragment, useRef, useLayoutEffect } from "react";
import { flushSync } from "react-dom";
import { lightUnlocked, slideIn } from "../../utils/motion";
import { ArrowLeft, ArrowRight, Check, RotateCcw, Printer, Send, Wallet } from "../atoms/StudioIcons";
import { useOrderForm } from "../../hooks/useOrderForm";
import { ADDONS, PACKAGES } from "../../data/catalogData";
import { CUSTOM_FEATURE, lacksDatabase, packageAddons } from "../../utils/packageScope";
import { formatRupiah, terbilangRupiah } from "../../utils/documentEngine";
import { addonTime } from "../../utils/projectEstimate";
import PenMark from "../atoms/PenMark";
import AddonQuantity from "../molecules/AddonQuantity";
import AddonScope from "../molecules/AddonScope";
import StepIndicator from "../molecules/StepIndicator";
import { DesignStudio } from "./DesignStudio";
import { describeDesign, preset } from "../../data/designs";

const steps = [
  ["Kontak", "Kontak dan nama proyek", "Kami menggunakan data ini untuk menghubungi Anda dan menyiapkan penawaran."],
  ["Paket layanan", "Pilih paket layanan", "Bandingkan harga dan waktu pengerjaan. Estimasi biaya mengikuti pilihan Anda."],
  ["Tujuan", "Tujuan proyek", "Pilihan di bawah mengikuti paket {paket}. Pilih yang paling sesuai dengan proyek Anda."],
  ["Fitur", "Fitur yang dibutuhkan", "Semua fitur ini sudah termasuk dalam paket {paket}. Hapus centang fitur yang tidak Anda perlukan. Estimasi biaya tetap sama."],
  ["Materi dan desain", "Materi dan desain", "Beri tahu kami materi yang sudah tersedia dan tampilan yang Anda inginkan."],
  ["Layanan tambahan", "Layanan tambahan", "Pilih hanya yang Anda perlukan. Harga dan tambahan waktu tertulis di setiap pilihan. Lewati jika paket utama sudah cukup."],
  ["Ringkasan", "Periksa permintaan Anda", "Pilih langkah sebelumnya untuk mengubah isian. Setelah Anda setuju, tinjau draf pesan di WhatsApp sebelum mengirimnya."]
];
const materials = [
  "Lengkap (Logo, Teks, dan Gambar Siap)",
  "Sebagian (Hanya Logo dan Teks Kasar, butuh perapihan)",
  "Belum Ada (Butuh Dibantu Rancangkan)"
];

const addonGroups = [["Feature", "Fitur"], ["Document", "Dokumen"], ["Maintenance", "Pemeliharaan"]];
const customFeature = ADDONS.find(item => item.id === CUSTOM_FEATURE);

function Choice({ selected, disabled, onClick, children }) {
  return (
    <button type="button" className="brief-choice" aria-pressed={selected} disabled={disabled} onClick={onClick}>
      <span className="choice-mark">{selected && <Check size={15}/>}</span>
      <span>{children}</span>
    </button>
  );
}

function Review({ data, pkg, addons, costs }) {
  const rows = [
    ["WhatsApp", "+62 " + data.clientPhone], ["Email", data.clientEmail],
    ["Proyek", data.projectTitle], ["Kategori", data.projectCategory], ["Tujuan", data.projectGoal],
    ["Fitur", data.functionalFeatures.join(", ")], ["Detail fitur", data.customFeatures],
    ["Materi", data.designReadiness], ["Tautan materi", data.assetDriveUrl],
    ["Preferensi desain", describeDesign(data.designPreference)],
    ["Anggaran", data.budget && formatRupiah(data.budget)],
    ["Referensi", data.designReference], ["Fitur di luar paket", data.customModuleRequest],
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
    formData: data, currentStep, errors, selectedPackage: pkg, selectedAddons, excludedAddons,
    calculations, updateField, toggleArrayItem, nextStep, prevStep, goToStep, resetForm, submitToWhatsApp
  } = useOrderForm(preselectedPackageId);
  const { common, others } = packageAddons(pkg);
  const dialog = useRef(null);
  const stepHeading = useRef(null);
  const stepPanel = useRef(null);
  const previousStep = useRef(currentStep);
  useLayoutEffect(()=>{
    if (previousStep.current !== currentStep) {
      stepHeading.current?.focus({ preventScroll:true });
      slideIn(stepPanel.current, currentStep > previousStep.current ? 28 : -28);
    }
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
          <h1>Mulai <span><PenMark>proyek Anda</PenMark></span></h1>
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
          <div ref={stepPanel}>
          <h2 tabIndex={-1} ref={stepHeading}>{title}</h2>
          <p>{description.replace("{paket}", pkg.shortName)}</p>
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
                {pkg.purposes.map(item => <Choice key={item} selected={data.projectCategory===item} onClick={() => updateField("projectCategory",item)}>{item}</Choice>)}
              </div>
              {errors.projectCategory && <p role="alert">{errors.projectCategory}</p>}
              {note("projectGoal","Tujuan utama","Apa yang ingin Anda capai dengan aplikasi ini?")}
            </>}
            {currentStep === 4 && <>
              <div className="brief-grid">
                {pkg.features.map(item =>
                  <Choice key={item} selected={data.functionalFeatures.includes(item)} onClick={() => toggleArrayItem("skippedFeatures",item)}>{item}</Choice>
                )}
              </div>
              {note("customFeatures","Detail fitur (opsional)","Contoh: kategori produk, isi formulir, atau data yang dikelola.")}
              <h3>Butuh fitur lain?</h3>
              <Choice selected={data.selectedAddonIds.includes(CUSTOM_FEATURE)} onClick={() => toggleArrayItem("selectedAddonIds",CUSTOM_FEATURE)}>
                Tambah fitur di luar paket<b>Mulai {customFeature.priceDisplay}</b>
                <small>Tulis fiturnya, lalu kami periksa. Biaya akhir dikonfirmasi lewat WhatsApp sebelum pengerjaan.</small>
              </Choice>
              {data.selectedAddonIds.includes(CUSTOM_FEATURE) && <label className="brief-field">Fitur yang Anda butuhkan *
                <textarea rows={3} className="form-input" aria-required="true" aria-invalid={!!errors.customModuleRequest}
                  placeholder="Contoh: pemesanan jadwal, laporan penjualan bulanan" {...bind("customModuleRequest")}/>
                {errors.customModuleRequest && <small role="alert">{errors.customModuleRequest}</small>}
              </label>}
              <p>Tambahan umum seperti halaman baru tersedia di langkah 6.</p>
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
              <AddonScope pkg={pkg}/>
              {[...addonGroups.map(([type, label]) => [label, common.filter(item => item.type === type && item.id !== CUSTOM_FEATURE)]),
                ["Pilihan lain", others]].filter(([, items]) => items.length > 0).map(([label, items]) => <Fragment key={label}>
              <h3>{label}</h3>
              {items === others && <p>Jarang dipakai di paket {pkg.shortName}, tetapi tetap bisa ditambahkan dengan harga berikut.</p>}
              <div className="brief-grid">
                {items.map(item => {
                  const locked = lacksDatabase(pkg,item,data.selectedAddonIds);
                  return (
                    <Choice key={item.id} selected={data.selectedAddonIds.includes(item.id)} disabled={locked}
                      onClick={() => lightUnlocked(stepPanel.current, () => flushSync(() => toggleArrayItem("selectedAddonIds",item.id)))}>
                      {item.name}<b>{item.priceDisplay}</b>
                      <small>{locked ? "Perlu database. Pilih Integrasi Database MySQL & CRUD dulu." : item.description + " " + addonTime(item.id)}</small>
                    </Choice>
                  );
                })}
              </div>
              </Fragment>)}
              {excludedAddons.length > 0 && <p role="status">Tidak dihitung karena sudah termasuk dalam paket {pkg.shortName}: {excludedAddons.join(", ")}.</p>}
              {selectedAddons.map(item => (
                <AddonQuantity key={item.id} item={item} onChange={count =>
                  updateField("addonQuantities", {...data.addonQuantities,[item.id]:count})}/>
              ))}
              <p>Fitur khusus di luar paket diisi di langkah 4.</p>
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
