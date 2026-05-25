import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { X, Check, ArrowRight, FileText, Smartphone, Calendar, Mail, FileCheck } from 'lucide-react';
import { Language } from '../types';
import { translations } from '../translations';

interface PreRegistrationModalProps {
  isOpen: boolean;
  onClose: () => void;
  currentLanguage: Language;
  preselectedService?: string; // 'a1', 'a2', 'b1', 'b2', 'c1', 'c2', 'driving_b', 'driving_a'
  preselectedType?: 'register' | 'quote';
}

export const PreRegistrationModal: React.FC<PreRegistrationModalProps> = ({
  isOpen,
  onClose,
  currentLanguage,
  preselectedService = '',
  preselectedType = 'register'
}) => {
  const t = translations[currentLanguage];

  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    service: 'Language_German',
    inquiryType: 'register',
    startDate: '',
    message: ''
  });

  const [submitted, setSubmitted] = useState(false);
  const [submissionCode, setSubmissionCode] = useState('');
  const [errorMsg, setErrorMsg] = useState('');

  // Map incoming preselectedService helper text 
  useEffect(() => {
    if (preselectedService) {
      if (preselectedService.startsWith('driving')) {
        setFormData(prev => ({ ...prev, service: 'Driving_School', inquiryType: preselectedType }));
      } else {
        setFormData(prev => ({ 
          ...prev, 
          service: 'Language_German', 
          inquiryType: preselectedType,
          message: `Niveau visé : ${preselectedService.toUpperCase()}`
        }));
      }
    } else {
      setFormData(prev => ({ ...prev, inquiryType: preselectedType }));
    }
  }, [preselectedService, preselectedType, isOpen]);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const calculateEstimate = () => {
    if (formData.service === 'Language_German') {
      return '110.000 FCFA (Frais standard de niveau)';
    } else if (formData.service === 'Language_Other') {
      return '90.000 FCFA (Anglais/Français)';
    } else if (formData.service === 'Driving_School') {
      return 'Tarif Promotionnel Permis B disponible sur place / WhatsApp';
    } else if (formData.service === 'Visa_Assistance') {
      return 'Devis personnalisé selon votre université ou pays cible';
    }
    return 'Devis personnalisé en cours d\'établissement';
  };

  const handleFormSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name.trim() || !formData.phone.trim()) {
      setErrorMsg(t.regRequired);
      return;
    }
    setErrorMsg('');
    const randomCode = 'GG-' + Math.floor(100000 + Math.random() * 900000);
    setSubmissionCode(randomCode);

    // Save in localStorage to persist user interaction locally as requested
    const savedRequests = JSON.parse(localStorage.getItem('grussgott_requests') || '[]');
    const newRequest = {
      ...formData,
      id: randomCode,
      dateSubmitted: new Date().toISOString(),
      estimate: calculateEstimate()
    };
    savedRequests.push(newRequest);
    localStorage.setItem('grussgott_requests', JSON.stringify(savedRequests));

    setSubmitted(true);
  };

  const handleCloseAndReset = () => {
    setSubmitted(false);
    setFormData({
      name: '',
      email: '',
      phone: '',
      service: 'Language_German',
      inquiryType: 'register',
      startDate: '',
      message: ''
    });
    onClose();
  };

  // Generate WhatsApp Redirect Link for Submitting and directly connecting on device
  const getWhatsAppSubmitLink = () => {
    const defaultPhone = '237696536805'; // Primary German Admission
    const formatType = formData.inquiryType === 'register' ? 'PRÉ-INSCRIPTION SITE' : 'DEMANDE DE DEVIS CLIENT';
    
    const messageBody = `*${formatType} - GRÜSS GOTT* ⭐\n\n` +
      `• *Nom complet:* ${formData.name}\n` +
      `• *Téléphone:* ${formData.phone}\n` +
      `• *Email:* ${formData.email || 'Non précisé'}\n` +
      `• *Service demandé:* ${formData.service}\n` +
      `• *Date estimée:* ${formData.startDate || 'Dès que possible'}\n` +
      `• *Message/Note:* ${formData.message || 'Aucun message particulier'}\n\n` +
      `• *Numéro de dossier:* \`${submissionCode}\`\n\n` +
      `🎯 _Merci de valider et de m'envoyer les modalités par retour de message._`;

    return `https://wa.me/${defaultPhone}?text=${encodeURIComponent(messageBody)}`;
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      {/* Dimmed backdrop */}
      <motion.div 
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        onClick={handleCloseAndReset}
        className="absolute inset-0 bg-neutral-900/60 backdrop-blur-sm"
      />

      {/* Main Container */}
      <motion.div
        initial={{ opacity: 0, scale: 0.95, y: 30 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.95, y: 30 }}
        transition={{ type: 'spring', duration: 0.5 }}
        className="relative bg-white w-full max-w-xl rounded-2xl shadow-[0_20px_50px_rgba(128,0,32,0.25)] overflow-hidden border border-brand-maroon-100 flex flex-col max-h-[90vh]"
      >
        {/* Banner with logo style */}
        <div className="bg-gradient-to-r from-brand-maroon-800 to-brand-maroon-900 p-6 text-white relative">
          <div className="absolute top-4 right-4 z-10">
            <button
              onClick={handleCloseAndReset}
              className="p-1 px-2.5 rounded-full bg-white/10 hover:bg-white/20 transition-colors text-white font-bold"
              id="btn-close-modal"
            >
              ×
            </button>
          </div>
          <div>
            <div className="flex items-center gap-2 mb-2">
              <span className="text-[10px] uppercase tracking-widest font-mono py-0.5 px-2 bg-brand-gold rounded font-bold text-white">
                {formData.inquiryType === 'register' ? 'ADMISSION' : 'DEVIS DIRECT'}
              </span>
              <span className="text-white text-xs opacity-75 font-mono">Biyem-Assi Office</span>
            </div>
            <h3 className="text-xl font-display font-bold">{t.regFormTitle}</h3>
            <p className="text-xs text-brand-maroon-100/90 mt-1">{t.regFormSubtitle}</p>
          </div>
          
          {/* Visual abstract details for premium budget design */}
          <div className="absolute right-0 bottom-0 opacity-10 pointer-events-none transform translate-y-1/4 scale-150">
            <svg width="200" height="200" fill="currentColor" viewBox="0 0 100 100">
              <circle cx="50" cy="50" r="40" />
            </svg>
          </div>
        </div>

        {/* Dynamic Content Body */}
        <div className="overflow-y-auto p-6 flex-1">
          {errorMsg && (
            <div className="mb-4 p-3 bg-red-50 text-red-600 rounded-lg text-xs font-medium border border-red-200">
              {errorMsg}
            </div>
          )}

          {!submitted ? (
            <form onSubmit={handleFormSubmit} className="space-y-4">
              {/* Type Switcher Tab */}
              <div className="grid grid-cols-2 gap-2 bg-neutral-100 p-1 rounded-xl">
                <button
                  type="button"
                  onClick={() => setFormData(prev => ({ ...prev, inquiryType: 'register' }))}
                  className={`py-2 px-3 text-xs font-display font-bold rounded-lg transition-all ${
                    formData.inquiryType === 'register'
                      ? 'bg-white text-brand-maroon-800 shadow-sm'
                      : 'text-neutral-500 hover:text-neutral-800'
                  }`}
                  id="tab-inquiry-register"
                >
                  {t.regLabelType1}
                </button>
                <button
                  type="button"
                  onClick={() => setFormData(prev => ({ ...prev, inquiryType: 'quote' }))}
                  className={`py-2 px-3 text-xs font-display font-bold rounded-lg transition-all ${
                    formData.inquiryType === 'quote'
                      ? 'bg-white text-brand-maroon-800 shadow-sm'
                      : 'text-neutral-500 hover:text-neutral-800'
                  }`}
                  id="tab-inquiry-quote"
                >
                  {t.regLabelType2}
                </button>
              </div>

              {/* Form Grid */}
              <div className="space-y-3">
                {/* Full name */}
                <div>
                  <label className="block text-xs font-semibold text-neutral-700 mb-1">
                    {t.regLabelName} <span className="text-red-500">*</span>
                  </label>
                  <div className="relative">
                    <span className="absolute left-3 top-2.5 text-neutral-400">
                      <FileText className="w-4 h-4" />
                    </span>
                    <input
                      type="text"
                      name="name"
                      required
                      placeholder="e.g. Jean-Pierre Ndi"
                      value={formData.name}
                      onChange={handleChange}
                      className="w-full pl-9 pr-3 py-2 text-sm border border-neutral-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-brand-maroon-700"
                    />
                  </div>
                </div>

                {/* WhatsApp Phone */}
                <div>
                  <label className="block text-xs font-semibold text-neutral-700 mb-1">
                    {t.regLabelPhone} <span className="text-red-500">*</span>
                  </label>
                  <div className="relative">
                    <span className="absolute left-3 top-2.5 text-neutral-400">
                      <Smartphone className="w-4 h-4" />
                    </span>
                    <input
                      type="tel"
                      name="phone"
                      required
                      placeholder="e.g. 696 536 805"
                      value={formData.phone}
                      onChange={handleChange}
                      className="w-full pl-9 pr-3 py-2 text-sm border border-neutral-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-brand-maroon-700"
                    />
                  </div>
                  <span className="text-[10px] text-neutral-400 font-mono mt-0.5 block">
                    Format : +237 ... (Numéro WhatsApp actif préféré)
                  </span>
                </div>

                {/* Email Address */}
                <div>
                  <label className="block text-xs font-semibold text-neutral-700 mb-1">
                    {t.regLabelEmail}
                  </label>
                  <div className="relative">
                    <span className="absolute left-3 top-2.5 text-neutral-400">
                      <Mail className="w-4 h-4" />
                    </span>
                    <input
                      type="email"
                      name="email"
                      placeholder="e.g. name@example.com"
                      value={formData.email}
                      onChange={handleChange}
                      className="w-full pl-9 pr-3 py-2 text-sm border border-neutral-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-brand-maroon-700"
                    />
                  </div>
                </div>

                {/* Desired Service Selection */}
                <div>
                  <label className="block text-xs font-semibold text-neutral-700 mb-1">
                    {t.regLabelService}
                  </label>
                  <select
                    name="service"
                    value={formData.service}
                    onChange={handleChange}
                    className="w-full px-3 py-2 text-sm border border-neutral-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-brand-maroon-700 bg-white"
                  >
                    <option value="Language_German">{t.regLabelService1}</option>
                    <option value="Driving_School">{t.regLabelService2}</option>
                    <option value="Language_Other">{t.regLabelService3}</option>
                    <option value="Visa_Assistance">{t.regLabelService4}</option>
                    <option value="Other_Services">{t.regLabelService5}</option>
                  </select>
                </div>

                {/* Start Date */}
                <div>
                  <label className="block text-xs font-semibold text-neutral-700 mb-1">
                    {t.regLabelStart}
                  </label>
                  <div className="relative">
                    <span className="absolute left-3 top-2.5 text-neutral-400">
                      <Calendar className="w-4 h-4" />
                    </span>
                    <input
                      type="date"
                      name="startDate"
                      value={formData.startDate}
                      onChange={handleChange}
                      className="w-full pl-9 pr-3 py-2 text-sm border border-neutral-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-brand-maroon-700"
                    />
                  </div>
                </div>

                {/* Brief Message / Details */}
                <div>
                  <label className="block text-xs font-semibold text-neutral-700 mb-1">
                    {t.regLabelMsg}
                  </label>
                  <textarea
                    name="message"
                    rows={2}
                    placeholder="Précisez un niveau (A1..), le type de permis (B..) ou vos questions..."
                    value={formData.message}
                    onChange={handleChange}
                    className="w-full px-3 py-2 text-sm border border-neutral-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-brand-maroon-700 resize-none font-sans"
                  />
                </div>
              </div>

              {/* Estimate Calculation Preview */}
              <div className="p-3.5 bg-neutral-50 rounded-xl border border-neutral-100 flex items-start gap-2">
                <div className="p-1 rounded-full bg-brand-maroon-100/50 text-brand-maroon-800">
                  <FileCheck className="w-4 h-4" />
                </div>
                <div>
                  <h5 className="text-[11px] font-mono font-bold uppercase tracking-wider text-neutral-500">
                    {currentLanguage === 'fr' ? 'Estimation Tarifaire Initiale' : 'Initial Rates Estimation'}
                  </h5>
                  <p className="text-xs font-bold text-brand-maroon-700 mt-0.5">
                    {calculateEstimate()}
                  </p>
                </div>
              </div>

              {/* Action Buttons */}
              <button
                type="submit"
                className="w-full py-3 rounded-xl bg-gradient-to-r from-brand-maroon-700 to-brand-maroon-900 text-white font-display font-medium text-sm tracking-wide shadow-md shadow-brand-maroon-700/20 hover:shadow-lg transition-all cursor-pointer flex items-center justify-center gap-2"
                id="btn-submit-registration"
              >
                <span>{t.regSubmitBtn}</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </form>
          ) : (
            /* Successful Registration Screen */
            <motion.div 
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              className="text-center py-6 space-y-6"
            >
              <div className="w-16 h-16 bg-emerald-100 text-emerald-600 rounded-full flex items-center justify-center mx-auto shadow-sm">
                <Check className="w-8 h-8" />
              </div>
              
              <div className="space-y-2">
                <h4 className="text-lg font-display font-bold text-neutral-900">
                  {currentLanguage === 'fr' ? 'Dossier Envoyé avec succès' : 'Inquiry Filed Successfully'}
                </h4>
                <div className="font-mono text-xs px-3 py-1 bg-neutral-100 rounded-full inline-block font-bold text-neutral-600">
                  ID: {submissionCode}
                </div>
                <p className="text-xs text-neutral-500 max-w-sm mx-auto px-4">
                  {t.regSuccess}
                </p>
              </div>

              {/* Form Details Preview for the user */}
              <div className="bg-neutral-50 border border-neutral-100 rounded-2xl p-4 text-left text-xs max-w-sm mx-auto space-y-2 text-neutral-600 font-sans">
                <div className="flex justify-between border-b pb-1">
                  <span className="font-semibold text-neutral-500">Nom :</span>
                  <span className="font-medium text-neutral-800">{formData.name}</span>
                </div>
                <div className="flex justify-between border-b pb-1">
                  <span className="font-semibold text-neutral-500">Option :</span>
                  <span className="font-medium text-neutral-800">
                    {formData.service === 'Language_German' ? 'Allemand (Standard)' : formData.service === 'Driving_School' ? 'Auto-école' : 'Autre Service'}
                  </span>
                </div>
                <div className="flex justify-between border-b pb-1">
                  <span className="font-semibold text-neutral-500">WhatsApp :</span>
                  <span className="font-medium font-mono text-neutral-800">{formData.phone}</span>
                </div>
                <div className="flex justify-between">
                  <span className="font-semibold text-neutral-500">Frais estimé :</span>
                  <span className="font-bold text-brand-maroon-700">{calculateEstimate()}</span>
                </div>
              </div>

              {/* Dual Action: direct WhatsApp submittal */}
              <div className="pt-2 max-w-sm mx-auto space-y-3">
                <a
                  href={getWhatsAppSubmitLink()}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="block w-full py-3.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-display font-bold text-xs tracking-wider uppercase shadow-[0_4px_15px_rgba(16,185,129,0.3)] transition-all flex items-center justify-center gap-2"
                  id="btn-whatsapp-instant-submit"
                >
                  <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24">
                    <path d="M.057 24l1.687-6.163c-1.041-1.804-1.588-3.849-1.587-5.946C.06 5.348 5.397.01 12.008.01c3.202.001 6.212 1.246 8.477 3.517 2.266 2.27 3.51 5.276 3.508 8.48-.003 6.66-5.338 11.999-11.95 11.999-2.005-.001-3.973-.5-5.734-1.451L0 24zm6.59-4.846c1.6.95 3.188 1.449 4.825 1.451 5.436 0 9.86-4.413 9.863-9.83.001-2.624-1.023-5.09-2.885-6.953C16.588 1.964 14.12 1.04 11.499 1.04c-5.437 0-9.863 4.414-9.866 9.831-.001 1.902.501 3.757 1.456 5.4l-.953 3.477 3.571-.937zm11.367-7.469c-.274-.136-1.62-.8-1.87-.891-.252-.09-.434-.136-.617.136-.182.273-.706.891-.865 1.072-.16.182-.32.204-.593.069-.272-.136-1.15-.424-2.19-1.353-.809-.722-1.356-1.615-1.515-1.888-.16-.273-.017-.42.119-.556.124-.121.273-.32.41-.48.136-.16.182-.273.272-.455.091-.182.046-.341-.023-.48-.069-.136-.617-1.48-.846-2.029-.222-.536-.466-.462-.617-.469-.15-.007-.32-.008-.49-.008-.17 0-.448.064-.682.316-.234.253-.893.873-.893 2.129 0 1.256.911 2.467 1.037 2.637.126.17 1.79 2.731 4.337 3.824.605.261 1.08.417 1.452.535.609.193 1.164.166 1.603.1.49-.074 1.62-.663 1.85-1.302.23-.637.23-1.183.16-1.302-.07-.11-.274-.204-.548-.34z" />
                  </svg>
                  <span>Envoyer ma fiche par WhatsApp</span>
                </a>

                <button
                  onClick={handleCloseAndReset}
                  className="block w-full py-2.5 rounded-xl border border-neutral-200 text-neutral-600 hover:bg-neutral-50 font-display font-medium text-xs tracking-wide transition-all"
                  id="btn-finished-modal"
                >
                  {currentLanguage === 'fr' ? 'Fermer le guichet' : 'Close enrollment desk'}
                </button>
              </div>
            </motion.div>
          )}
        </div>
      </motion.div>
    </div>
  );
};
