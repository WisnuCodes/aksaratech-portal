import { sanitizeText, sanitizeUrl, sanitizePhone } from '../utils/securitySanitizer';
import { recordActionAttempt } from '../utils/rateLimiter';
import { useState, useEffect } from 'react';
import { estimateProject } from '../utils/projectEstimate';
import { CUSTOM_FEATURE, coveredAddons, fitToPackage } from '../utils/packageScope';
import { PACKAGES } from '../data/catalogData';
import { generateInquiryId, createWhatsAppPayload } from '../utils/documentEngine';
import { nudge } from '../utils/motion';
import { useLocalStorage } from './useLocalStorage';
const INITIAL_FORM_STATE = {
  inquiryId: '',
  clientName: '',
  clientPhone: '',
  clientEmail: '',
  projectTitle: '',
  selectedPackageId: 'umkm-katalog', // default popular
  projectCategory: '',
  projectGoal: '',
  skippedFeatures: [], // Fitur paket yang tidak diperlukan klien
  customFeatures: '', // Penjelasan fitur paket yang diketik sendiri
  designReadiness: 'Belum Ada (Butuh Dibantu Rancangkan)',
  designReference: '',
  designPreference: null,
  attachedFiles: [], // Berkas aset visual yang disiapkan untuk dikirim ke WA
  assetDriveUrl: '', // Tautan Google Drive / Cloud
  selectedAddonIds: [],
  addonQuantities: {},
  customModuleRequest: '', // Permintaan modul khusus custom chat
  specialNotes: '',
  serverExclusionAgreed: false,
  termsAgreed: false,
};

export function useOrderForm(initialPackageId = null) {
  const [draft, setFormData] = useLocalStorage('aksara_order_brief_v1', {
    ...INITIAL_FORM_STATE,
    inquiryId: generateInquiryId(),
    selectedPackageId: initialPackageId || 'umkm-katalog'
  });

  // The estimator can create a partial draft with just package and add-on IDs.
  const completeDraft = { ...INITIAL_FORM_STATE, ...draft };
  const formData = fitToPackage(completeDraft);
  const [currentStep, setCurrentStep] = useState(1);
  const [errors, setErrors] = useState({});
  // Sync initialPackageId if changed from package selector outside
  useEffect(() => {
    if (initialPackageId) {
      setFormData(prev => ({
        ...prev,
        selectedPackageId: initialPackageId
      }));
    }
  }, [initialPackageId, setFormData]);

  // Ensure inquiry ID and client ID are generated
  useEffect(() => {
    setFormData(prev => {
      const activeId = prev.inquiryId || generateInquiryId();
      const activeName = prev.clientName && prev.clientName.trim().length > 0 ? prev.clientName : activeId;
      if (prev.inquiryId !== activeId || prev.clientName !== activeName) {
        return {
          ...prev,
          inquiryId: activeId,
          clientName: activeName
        };
      }
      return prev;
    });
  }, [setFormData]);

  // Active selected package object
  const selectedPackage = PACKAGES.find(p => p.id === formData.selectedPackageId) || PACKAGES[1];

  const calculations = estimateProject(selectedPackage, formData.selectedAddonIds, formData.addonQuantities);
  const selectedAddons = calculations.addons;
  const excludedAddons = coveredAddons(selectedPackage, completeDraft.selectedAddonIds);
  // Field change handler
  const updateField = (field, value) => {
    setFormData(prev => ({ ...prev, [field]: value }));
    // Clear field-specific error on change
    if (errors[field]) {
      setErrors(prev => {
        const next = { ...prev };
        delete next[field];
        return next;
      });
    }
  };

  // Toggle selection for array fields (features or addons)
  const toggleArrayItem = (field, item) => {
    setFormData(prev => {
      const list = prev[field] || INITIAL_FORM_STATE[field];
      const exists = list.includes(item);
      const updated = exists ? list.filter(i => i !== item) : [...list, item];
      return { ...prev, [field]: updated };
    });
  };

  // Step Validation Logic
  const validateStep = (stepNumber) => {
    const newErrors = {};

    if (stepNumber === 1) {
      const activeClientId = formData.clientName || formData.inquiryId;
      if (!activeClientId || activeClientId.trim().length < 2) {
        newErrors.clientName = 'ID Klien / ID Inquiry wajib terisi secara otomatis.';
      }
      const rawPhone = (formData.clientPhone || '').replace(/[\s-]/g, '');
      const digitsOnly = rawPhone.replace(/^(?:\+62|62|0)/, '');
      if (!digitsOnly || digitsOnly.length < 8 || digitsOnly.length > 13) {
        newErrors.clientPhone = 'Nomor WhatsApp aktif wajib diisi (8–13 digit nomor seluler).';
      } else if (!/^8[0-9]{7,12}$/.test(digitsOnly)) {
        newErrors.clientPhone = 'Nomor WhatsApp tidak valid. Masukkan nomor seluler Indonesia yang aktif.';
      }
      if (!formData.projectTitle || formData.projectTitle.trim().length < 2) {
        newErrors.projectTitle = 'Nama proyek website wajib diisi (min. 2 karakter).';
      }
    }

    if (stepNumber === 2) {
      if (!formData.selectedPackageId) {
        newErrors.selectedPackageId = 'Silakan pilih salah satu paket layanan utama.';
      }
    }

    if (stepNumber === 3) {
      if (!formData.projectCategory) {
        newErrors.projectCategory = 'Silakan pilih kategori tujuan proyek.';
      }
    }

    if (stepNumber === 4 && formData.selectedAddonIds.includes(CUSTOM_FEATURE) && !formData.customModuleRequest.trim()) {
      newErrors.customModuleRequest = 'Jelaskan fitur yang Anda butuhkan, atau hapus centang fitur lain.';
    }

    if (stepNumber === 5 && formData.assetDriveUrl && !sanitizeUrl(formData.assetDriveUrl)) {
      newErrors.assetDriveUrl = 'Gunakan tautan HTTP atau HTTPS tanpa nama pengguna dan kata sandi.';
    }

    if (stepNumber === 7) {
      if (!formData.serverExclusionAgreed) {
        newErrors.serverExclusionAgreed = 'Anda wajib menyetujui dan memahami Kebijakan Eksklusi Server Aksara Tech.';
      }
      if (!formData.termsAgreed) {
        newErrors.termsAgreed = 'Anda wajib menyetujui Ketentuan Layanan & Kuota Maksimal 3x Revisi.';
      }
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const scrollToFormTop = () => {
    const performScroll = () => {
      const card = document.querySelector('.order-brief-card') || document.getElementById('order-form');
      if (card) {
        const rect = card.getBoundingClientRect();
        const scrollTop = window.pageYOffset || document.documentElement.scrollTop;
        const targetY = Math.max(0, rect.top + scrollTop - 75);
        window.scrollTo({ top: targetY, behavior: 'auto' });
      } else {
        window.scrollTo({ top: 0, behavior: 'auto' });
      }
    };

    performScroll();
    setTimeout(performScroll, 50);
  };

  // Wait for the messages to render, then point at every field that needs attention.
  const showErrors = () => setTimeout(() => {
    const fields = [...document.querySelectorAll('.order-brief-card [role="alert"]')].map(alert => alert.parentElement);
    fields.forEach(nudge);
    const input = fields[0]?.querySelector('input, textarea');
    input?.scrollIntoView({ behavior: 'auto', block: 'center' });
    input?.focus();
  }, 60);

  const nextStep = () => {
    if (validateStep(currentStep)) {
      if (currentStep < 7) {
        setCurrentStep(prev => prev + 1);
        scrollToFormTop();
      }
    } else {
      showErrors();
    }
  };

  const prevStep = () => {
    if (currentStep > 1) {
      setCurrentStep(prev => prev - 1);
      scrollToFormTop();
    }
  };

  const goToStep = (step) => {
    if (step < currentStep || validateStep(currentStep)) {
      setCurrentStep(step);
      scrollToFormTop();
    }
  };

  const resetForm = () => {
    const newId = generateInquiryId();
    setFormData({
      ...INITIAL_FORM_STATE,
      inquiryId: newId
    });
    setCurrentStep(1);
    setErrors({});
  };

  const submitToWhatsApp = () => {
    if (!validateStep(7)) {
      showErrors();
      return;
    }

    // 1. Real-time Offline network check (HTTP 503)
    if (typeof navigator !== 'undefined' && !navigator.onLine) {
      window.location.href = '/error/503?reason=offline';
      return;
    }

    // 2. Real-time Rate Limiter Anti-Spam (HTTP 429)
    const rateCheck = recordActionAttempt('order_submission');
    if (!rateCheck.allowed) {
      window.location.href = `/error/429?retryAfter=${rateCheck.retryAfterSeconds}`;
      return;
    }

    // 3. Sanitize inputs against XSS and SQL injection patterns
    const sanitizedData = {
      ...formData,
      clientName: sanitizeText(formData.clientName),
      clientPhone: sanitizePhone(formData.clientPhone),
      projectTitle: sanitizeText(formData.projectTitle),
      designReference: sanitizeText(formData.designReference),
      projectGoal: sanitizeText(formData.projectGoal),
      customFeatures: sanitizeText(formData.customFeatures),
      customModuleRequest: sanitizeText(formData.customModuleRequest),
      specialNotes: sanitizeText(formData.specialNotes),
      assetDriveUrl: sanitizeUrl(formData.assetDriveUrl)
    };

    const waUrl = createWhatsAppPayload(sanitizedData, selectedPackage, selectedAddons, calculations);

    // Open WhatsApp in new tab
    window.open(waUrl, '_blank', 'noopener,noreferrer');
  };

  return {
    formData,
    currentStep,
    errors,
    selectedPackage,
    selectedAddons,
    excludedAddons,
    calculations,
    updateField,
    toggleArrayItem,
    nextStep,
    prevStep,
    goToStep,
    resetForm,
    submitToWhatsApp
  };
}
