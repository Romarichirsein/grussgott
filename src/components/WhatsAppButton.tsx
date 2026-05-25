import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { MessageSquare, Phone, X, Check, Award, Car } from 'lucide-react';
import { Language } from '../types';

interface WhatsAppButtonProps {
  currentLanguage: Language;
}

export const WhatsAppButton: React.FC<WhatsAppButtonProps> = ({ currentLanguage }) => {
  const [isOpen, setIsOpen] = useState(false);

  const contactOptions = [
    {
      role: currentLanguage === 'fr' ? 'Secrétariat Allemand & Admissions' : 'German Language Academy',
      phone: '+237696536805',
      displayPhone: '+237 696-536-805',
      icon: Award,
      color: 'bg-emerald-600',
      prefilled: currentLanguage === 'fr' 
        ? 'Bonjour, je souhaiterais obtenir des informations sur l\'admission aux cours d\'allemand Grüss Gott.'
        : 'Hello, I would like to get information about enrolling in the Grüss Gott German language courses.'
    },
    {
      role: currentLanguage === 'fr' ? 'Guichet d\'Auto-École & Devis' : 'Driving School & Licensing Desk',
      phone: '+237675123746',
      displayPhone: '+237 675-123-746',
      icon: Car,
      color: 'bg-rose-700',
      prefilled: currentLanguage === 'fr'
        ? 'Bonjour, je souhaiterais m\'inscrire à l\'auto-école Grüss Gott ou obtenir un devis pour un permis de conduire.'
        : 'Hello, I would like to register with Grüss Gott Driving School or request a quote for a driving license.'
    }
  ];

  return (
    <div className="fixed bottom-6 right-6 z-50 flex flex-col items-end">
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: 15, scale: 0.9 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 15, scale: 0.9 }}
            transition={{ type: 'spring', damping: 20, stiffness: 300 }}
            className="mb-4 w-80 bg-white rounded-2xl shadow-[0_10px_30px_rgba(128,0,32,0.15)] border border-neutral-100 overflow-hidden"
          >
            {/* Header */}
            <div className="bg-gradient-to-r from-brand-maroon-700 to-brand-maroon-900 p-4 text-white flex items-center justify-between">
              <div className="flex items-center gap-2">
                <span className="w-2.5 h-2.5 bg-emerald-400 rounded-full animate-ping absolute" />
                <span className="w-2.5 h-2.5 bg-emerald-400 rounded-full relative" />
                <div>
                  <h4 className="font-display font-bold text-sm tracking-wide">
                    {currentLanguage === 'fr' ? 'Discutez avec Grüss Gott' : 'Chat with Grüss Gott'}
                  </h4>
                  <p className="text-[10px] text-brand-maroon-100 font-mono">
                    {currentLanguage === 'fr' ? 'Support instantané Biyem-Assi' : 'Instant Web Support'}
                  </p>
                </div>
              </div>
              <button
                onClick={() => setIsOpen(false)}
                className="p-1 hover:bg-white/10 rounded-full transition-colors"
                id="btn-close-wa-popup"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {/* Prompt text */}
            <div className="p-4 bg-neutral-50/50 text-xs text-neutral-600 border-b border-neutral-100">
              {currentLanguage === 'fr'
                ? 'Choisissez le service à contacter pour lancer votre discussion directement sur WhatsApp :'
                : 'Select the department you wish to contact to start your conversation on WhatsApp:'}
            </div>

            {/* Contacts list */}
            <div className="p-3 flex flex-col gap-2">
              {contactOptions.map((opt, i) => {
                const Icon = opt.icon;
                const encodedMsg = encodeURIComponent(opt.prefilled);
                const waUrl = `https://wa.me/${opt.phone}?text=${encodedMsg}`;
                
                return (
                  <a
                    key={i}
                    href={waUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center justify-between p-3 rounded-xl hover:bg-neutral-50 border border-transparent hover:border-neutral-100 transition-all group"
                  >
                    <div className="flex items-center gap-3">
                      <div className={`p-2 rounded-lg text-white ${opt.color} group-hover:scale-110 transition-transform`}>
                        <Icon className="w-4 h-4" />
                      </div>
                      <div className="text-left">
                        <p className="text-xs font-semibold text-neutral-800">{opt.role}</p>
                        <p className="text-[11px] font-mono text-neutral-500">{opt.displayPhone}</p>
                      </div>
                    </div>
                    <div className="w-8 h-8 rounded-full bg-emerald-50 text-emerald-600 flex items-center justify-center group-hover:bg-emerald-600 group-hover:text-white transition-colors">
                      <Phone className="w-3.5 h-3.5" />
                    </div>
                  </a>
                );
              })}
            </div>

            {/* Quick Email link */}
            <div className="p-3 bg-neutral-50 uppercase text-[9px] font-mono tracking-wider text-center text-neutral-400 border-t border-neutral-100">
              Email: doumbesolange1@gmail.com
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <motion.button
        onClick={() => setIsOpen(!isOpen)}
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
        className="flex items-center gap-2 px-4 py-3.5 rounded-full bg-gradient-to-r from-emerald-600 via-emerald-500 to-green-600 text-white shadow-[0_8px_30px_rgba(16,185,129,0.35)] border border-emerald-400/20 cursor-pointer group hover:bg-emerald-700 transition-all"
        id="btn-wa-floating-trigger"
      >
        <span className="relative flex h-3 w-3">
          <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-white opacity-75"></span>
          <span className="relative inline-flex rounded-full h-3 w-3 bg-white"></span>
        </span>
        <MessageSquare className="w-5 h-5 animate-pulse" />
        <span className="font-display font-medium text-sm tracking-wide shadow-sm max-w-0 overflow-hidden group-hover:max-w-xs transition-all duration-500 ease-in-out whitespace-nowrap">
          {currentLanguage === 'fr' ? 'Discutez avec nous' : 'Chat with us'}
        </span>
      </motion.button>
    </div>
  );
};
