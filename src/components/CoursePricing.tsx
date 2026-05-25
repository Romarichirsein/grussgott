import React from 'react';
import { motion } from 'motion/react';
import { BadgeHelp, Compass, Globe, Award, Laptop, Ship, Languages, Hotel, HelpCircle, PhoneCall, Check, ExternalLink, Sparkles } from 'lucide-react';
import { Language, CourseLevel } from '../types';
import { courseLevels } from '../mockData';
import { translations } from '../translations';

interface CoursePricingProps {
  currentLanguage: Language;
  onOpenRegWithService: (serviceId: string) => void;
}

export const CoursePricing: React.FC<CoursePricingProps> = ({ currentLanguage, onOpenRegWithService }) => {
  const t = translations[currentLanguage];

  // Icons registry for additional services from flyer
  const extraServicesData = [
    { name: t.otherEnglish, icon: Languages, price: '90.000 FCFA', highlight: true },
    { name: t.otherChinois, icon: Globe, price: 'Sur demande / On demand', highlight: false },
    { name: t.otherIT, icon: Laptop, price: 'Sur demande / On demand', highlight: false },
    { name: t.otherLogistics, icon: Ship, price: 'Sur demande / On demand', highlight: false },
    { name: t.otherTranslation, icon: Languages, price: 'Par page / Per page', highlight: false },
    { name: t.otherHotel, icon: Hotel, price: 'Sur demande / On demand', highlight: false },
    { name: t.otherTourism, icon: Compass, price: 'Sur demande / On demand', highlight: false },
    { name: t.otherVisa, icon: Award, price: 'Accompagnement / Support', highlight: true },
    { name: t.otherSpanish, icon: Globe, price: 'Sur demande / On demand', highlight: false },
  ];

  const handleWhatsAppDirectBuy = (levelName: string, price: string) => {
    const text = currentLanguage === 'fr' 
      ? `Bonjour ! Je souhaite m'inscrire au niveau d'allemand ${levelName} à 110.000 FCFA à l'école Grüss Gott.`
      : `Hello! I would like to register for the ${levelName} German level starting courses at Grüss Gott Academy.`;
    
    window.open(`https://wa.me/237696536805?text=${encodeURIComponent(text)}`, '_blank');
  };

  return (
    <div className="space-y-16">
      {/* German School Level Grid */}
      <div className="space-y-8">
        <div className="text-center max-w-2xl mx-auto space-y-3">
          <span className="text-xs uppercase font-mono tracking-widest text-brand-maroon-700 font-bold bg-brand-maroon-100/50 px-3 py-1 rounded-full">
            {currentLanguage === 'fr' ? 'TARIFS OFFICIELS D\'ADMISSION' : 'OFFICIAL ACADEMY FEES'}
          </span>
          <h3 className="text-3xl font-display font-bold text-neutral-900 tracking-tight">
            {t.langSectionTitle}
          </h3>
          <p className="text-sm text-neutral-500">
            {t.langSectionSubtitle}
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {courseLevels.map((lvl) => (
            <motion.div
              key={lvl.id}
              whileHover={{ y: -6, boxShadow: '0 12px 30px rgba(128,0,32,0.08)' }}
              className="bg-white rounded-2xl border border-neutral-100 p-6 flex flex-col justify-between transition-all hover:border-brand-maroon-200 shadow-sm relative overflow-hidden group"
            >
              {/* Premium Glow Accents */}
              <div className="absolute top-0 left-0 right-0 h-1.5 bg-gradient-to-r from-brand-maroon-600 to-brand-gold opacity-80" />

              <div className="space-y-4">
                {/* Level Title and Badging */}
                <div className="flex justify-between items-center">
                  <div className="flex items-center gap-1.5">
                    <span className="w-2 h-2 bg-emerald-500 rounded-full" />
                    <h4 className="text-2xl font-display font-bold text-neutral-900">
                      {t.langCardLevel} <span className="text-brand-maroon-700">{lvl.name}</span>
                    </h4>
                  </div>
                  <span className="text-[10px] font-mono font-bold bg-neutral-100 text-neutral-500 px-2 py-0.5 rounded uppercase">
                    Certifié CEFR / GER
                  </span>
                </div>

                {/* Level description */}
                <p className="text-xs text-neutral-500 leading-relaxed min-h-[48px] font-sans">
                  {currentLanguage === 'fr' ? lvl.descriptionFr : lvl.descriptionEn}
                </p>

                {/* Logistics */}
                <div className="pt-3 border-t border-neutral-50 grid grid-cols-2 gap-4 text-xs">
                  <div>
                    <span className="text-neutral-400 block text-[10px] uppercase font-mono tracking-wider">
                      {t.langCardDuration}
                    </span>
                    <span className="font-semibold text-neutral-800">{lvl.duration}</span>
                  </div>
                  <div>
                    <span className="text-neutral-400 block text-[10px] uppercase font-mono tracking-wider">
                      {t.langCardStart}
                    </span>
                    <span className="font-semibold text-neutral-800 text-[11px] font-sans block truncate" title={lvl.startDate}>
                      {lvl.startDate.split('/')[0]}
                    </span>
                  </div>
                </div>

                {/* Price tag */}
                <div className="py-2.5 px-3.5 bg-neutral-50 rounded-xl flex items-center justify-between border border-neutral-100/50">
                  <span className="text-[10px] text-neutral-400 font-mono tracking-wider uppercase">
                    {t.langCardPrice}
                  </span>
                  <span className="text-lg font-display font-extrabold text-brand-maroon-800">
                    {lvl.price}
                  </span>
                </div>
              </div>

              {/* CTAs */}
              <div className="mt-6 pt-4 border-t border-neutral-50 grid grid-cols-2 gap-2">
                <button
                  onClick={() => onOpenRegWithService(lvl.id)}
                  className="py-2 bg-neutral-900 hover:bg-black text-white text-xs font-display font-bold uppercase rounded-lg transition-all text-center cursor-pointer shadow-sm"
                >
                  {currentLanguage === 'fr' ? 'S\'inscrire' : 'Register'}
                </button>
                <button
                  onClick={() => handleWhatsAppDirectBuy(lvl.name, lvl.price)}
                  className="py-2 bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-display font-bold uppercase rounded-lg transition-all flex items-center justify-center gap-1 cursor-pointer shadow-sm shadow-emerald-600/10"
                >
                  <span>WhatsApp</span>
                  <ExternalLink className="w-3 h-3" />
                </button>
              </div>
            </motion.div>
          ))}

          {/* Exam Prep Card (From flyer Prepa: 50.000 FCFA) */}
          <motion.div
            whileHover={{ y: -6, boxShadow: '0 12px 30px rgba(217,119,6,0.1)' }}
            className="bg-brand-maroon-900 text-white rounded-2xl p-6 flex flex-col justify-between transition-all border border-brand-gold/30 shadow-md relative overflow-hidden"
          >
            {/* Visual Gold Corner Sticker */}
            <div className="absolute top-0 right-0 w-16 h-16 pointer-events-none overflow-hidden">
              <div className="bg-brand-gold absolute transform rotate-45 text-center text-[8px] font-mono font-bold py-1 w-24 top-2 right-[-24px] uppercase tracking-widest shadow-sm">
                POPULAIRE
              </div>
            </div>

            <div className="space-y-4">
              <div className="flex items-center gap-1.5">
                <Sparkles className="w-4 h-4 text-brand-gold" />
                <h4 className="text-xl font-display font-bold text-white uppercase tracking-tight">
                  {t.prepaCardTitle}
                </h4>
              </div>

              <p className="text-xs text-brand-maroon-100 leading-relaxed font-sans">
                {t.prepaCardDesc}
              </p>

              <div className="py-2 bg-white/10 rounded-xl px-3 flex items-center justify-between border border-white/10">
                <span className="text-[10px] text-brand-maroon-100 font-mono tracking-wider uppercase">
                  {currentLanguage === 'fr' ? 'Frais forfait' : 'Crash course fee'}
                </span>
                <span className="text-lg font-display font-extrabold text-brand-gold">
                  {t.prepaCardPrice}
                </span>
              </div>

              {/* Included list */}
              <div className="space-y-1 text-[11px] text-brand-maroon-100/90 font-sans pt-2">
                <div className="flex items-center gap-1.5">
                  <Check className="w-3.5 h-3.5 text-brand-gold" />
                  <span>Examens blancs hebdomadaires</span>
                </div>
                <div className="flex items-center gap-1.5">
                  <Check className="w-3.5 h-3.5 text-brand-gold" />
                  <span>Astuces de gestion du temps</span>
                </div>
                <div className="flex items-center gap-1.5">
                  <Check className="w-3.5 h-3.5 text-brand-gold" />
                  <span>Coaching audio et expressions</span>
                </div>
              </div>
            </div>

            <div className="mt-8">
              <button
                onClick={() => onOpenRegWithService('prepa_exam')}
                className="w-full py-2.5 bg-brand-gold hover:bg-brand-gold-hover text-white text-xs font-display font-bold uppercase rounded-lg transition-all text-center cursor-pointer shadow-md"
              >
                Inscrivez-vous maintenant
              </button>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Other options also available (ÉGALEMENT DISPONIBLE section) */}
      <div className="bg-neutral-50 rounded-3xl p-8 border border-neutral-100 shadow-sm space-y-8">
        <div className="text-center max-w-xl mx-auto space-y-2">
          <BadgeHelp className="w-7 h-7 text-brand-maroon-700 mx-auto" />
          <h4 className="text-xl font-display font-bold text-neutral-800 uppercase tracking-tight">
            {t.otherTitle}
          </h4>
          <p className="text-xs text-neutral-500">
            {t.otherSubtitle}
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {extraServicesData.map((svc, i) => {
            const Icon = svc.icon;
            return (
              <div
                key={i}
                className={`p-4 rounded-xl border transition-all flex items-center justify-between ${
                  svc.highlight
                    ? 'bg-white border-brand-maroon-200/60 shadow-sm hover:border-brand-maroon-400'
                    : 'bg-white/60 border-neutral-100 hover:bg-white hover:border-neutral-200'
                }`}
              >
                <div className="flex items-center gap-2.5">
                  <div className={`p-2 rounded-lg ${svc.highlight ? 'bg-brand-maroon-50 text-brand-maroon-700' : 'bg-neutral-100 text-neutral-500'}`}>
                    <Icon className="w-4 h-4" />
                  </div>
                  <div className="text-left">
                    <p className="text-xs font-semibold text-neutral-800">{svc.name}</p>
                    <p className="text-[10px] font-mono text-neutral-400 mt-0.5">{i === 7 ? '90.000 FCFA / term' : i === 0 ? '90.000 FCFA' : svc.price}</p>
                  </div>
                </div>
                
                <button
                  onClick={() => onOpenRegWithService(`other_${i}`)}
                  className="p-1 px-2 border border-neutral-200 hover:border-brand-maroon-700 rounded text-[9px] uppercase font-mono text-neutral-500 hover:text-brand-maroon-700 transition-colors"
                >
                  Info
                </button>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};
