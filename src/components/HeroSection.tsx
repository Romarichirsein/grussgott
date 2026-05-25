import React from 'react';
import { motion } from 'motion/react';
import { Award, Car, Check, Calendar, ArrowRight, Star, Shield, Users, Mail, Sparkles } from 'lucide-react';
import { Language } from '../types';
import { translations } from '../translations';

interface HeroSectionProps {
  currentLanguage: Language;
  onNavigateSection: (sectionId: 'languages' | 'driving' | 'register') => void;
}

export const HeroSection: React.FC<HeroSectionProps> = ({ currentLanguage, onNavigateSection }) => {
  const t = translations[currentLanguage];

  return (
    <div className="relative min-h-[85vh] flex flex-col justify-center overflow-hidden bg-neutral-900 text-white rounded-3xl p-6 md:p-12 border border-white/10 shadow-2xl">
      {/* Decorative High-End Ambient Glows (reflecting the $10,000 developer request) */}
      <div className="absolute top-[-10%] left-[-10%] w-[50%] aspect-square rounded-full bg-brand-maroon-900/40 blur-[120px] pointer-events-none" />
      <div className="absolute bottom-[-10%] right-[-10%] w-[50%] aspect-square rounded-full bg-brand-gold/10 blur-[120px] pointer-events-none" />
      <div className="absolute top-[40%] left-[55%] w-[20%] aspect-square rounded-full bg-emerald-600/10 blur-[80px] pointer-events-none" />

      {/* Grid Pattern overlays for that modern structural touch */}
      <div className="absolute inset-0 bg-[linear-gradient(to_bottom,rgba(255,255,255,0.02)_1px,transparent_1px),linear-gradient(to_right,rgba(255,255,255,0.02)_1px,transparent_1px)] bg-[size:32px_32px] pointer-events-none rounded-3xl" />

      <div className="relative z-10 max-w-7xl mx-auto w-full flex flex-col gap-12">
        {/* Upper Heading */}
        <div className="text-center md:text-left space-y-4 max-w-4xl">
          <div className="inline-flex items-center gap-2 px-3 py-1 bg-white/5 border border-white/10 rounded-full text-xs font-mono tracking-wider text-brand-gold">
            <span className="w-2 h-2 bg-brand-gold rounded-full animate-pulse" />
            <span className="uppercase font-bold tracking-widest">{t.heroPromoBadge}</span>
          </div>
          
          <h1 className="text-4xl md:text-6xl font-display font-extrabold tracking-tight leading-[1.1]">
            {t.heroTitleLine1}{' '}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-brand-gold via-red-500 to-brand-maroon-500 underline decoration-brand-gold/40">
              {t.heroTitleAccent}
            </span>
          </h1>

          <p className="text-sm md:text-base text-neutral-400 max-w-2xl font-sans">
            {t.tagline}
          </p>
        </div>

        {/* Dual Split Visual Column Selectors */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Section 1: CARREFOUR DE LANGUES ALLEMAND */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ type: 'spring', duration: 0.8 }}
            whileHover={{ y: -8, borderColor: 'rgba(217,119,6,0.3)' }}
            className="group relative flex flex-col justify-between bg-gradient-to-br from-white/5 to-white/[1%] border border-white/10 rounded-2xl p-6 md:p-8 transition-all hover:bg-white/[3%] cursor-pointer"
            onClick={() => onNavigateSection('languages')}
          >
            {/* Soft decorative background illustration circle */}
            <div className="absolute top-4 right-4 w-12 h-12 rounded-full bg-emerald-600/10 flex items-center justify-center text-emerald-400 border border-emerald-400/20 group-hover:scale-110 transition-transform">
              <Award className="w-6 h-6 animate-pulse" />
            </div>

            <div className="space-y-4">
              <span className="text-[10px] uppercase font-mono tracking-widest text-[#0D9488] font-bold">
                {t.heroTagLanguage}
              </span>
              <h2 className="text-2xl md:text-3xl font-display font-bold text-white group-hover:text-brand-gold transition-colors">
                🇩🇪 {currentLanguage === 'fr' ? "Cours d'Allemand" : "German Education"}
              </h2>
              <p className="text-xs md:text-sm text-neutral-400 leading-relaxed font-sans max-w-md">
                {t.heroSubLanguages}
              </p>

              {/* Specific features */}
              <div className="grid grid-cols-2 gap-3 pt-4 text-[11px] text-neutral-300 font-mono">
                <div className="flex items-center gap-1.5">
                  <Check className="w-3.5 h-3.5 text-emerald-500" />
                  <span>A1 - A2 - B1 - B2 - C1 - C2</span>
                </div>
                <div className="flex items-center gap-1.5">
                  <span className="text-emerald-500">✔</span>
                  <span>Prépa Goethe / ÖSD / telc</span>
                </div>
                <div className="flex items-center gap-1.5">
                  <span className="text-emerald-500">✔</span>
                  <span>Frais : 110.000 FCFA</span>
                </div>
                <div className="flex items-center gap-1.5">
                  <span className="text-emerald-500">✔</span>
                  <span>Assistance Visa & Dossier</span>
                </div>
              </div>
            </div>

            {/* Quick interactive trigger */}
            <div className="mt-8 pt-4 border-t border-white/5 flex items-center justify-between">
              <span className="text-xs uppercase font-mono tracking-wider text-neutral-400 group-hover:text-brand-gold transition-colors flex items-center gap-1">
                <span>{t.heroExploreBtn}</span>
                <ArrowRight className="w-3.5 h-3.5 transform group-hover:translate-x-1.5 transition-transform" />
              </span>
              
              <div className="flex -space-x-2">
                <div className="w-6 h-6 rounded-full bg-[#1E3A8A] text-[9px] flex items-center justify-center font-bold border border-neutral-900">DE</div>
                <div className="w-6 h-6 rounded-full bg-[#B45309] text-[9px] flex items-center justify-center font-bold border border-neutral-900">AT</div>
                <div className="w-6 h-6 rounded-full bg-[#0D9488] text-[9px] flex items-center justify-center font-bold border border-neutral-900">CH</div>
              </div>
            </div>
          </motion.div>

          {/* Section 2: AUTO-ÉCOLE */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ type: 'spring', duration: 0.8 }}
            whileHover={{ y: -8, borderColor: 'rgba(128,0,32,0.5)' }}
            className="group relative flex flex-col justify-between bg-gradient-to-br from-white/5 to-white/[1%] border border-white/10 rounded-2xl p-6 md:p-8 transition-all hover:bg-white/[3%] cursor-pointer"
            onClick={() => onNavigateSection('driving')}
          >
            {/* Soft decorative background illustration circle */}
            <div className="absolute top-4 right-4 w-12 h-12 rounded-full bg-brand-maroon-700/20 flex items-center justify-center text-brand-maroon-500 border border-brand-maroon-500/20 group-hover:scale-110 transition-transform">
              <Car className="w-6 h-6 animate-pulse" />
            </div>

            <div className="space-y-4">
              <span className="text-[10px] uppercase font-mono tracking-widest text-[#931032] font-bold">
                {t.heroTagDriving}
              </span>
              <h2 className="text-2xl md:text-3xl font-display font-bold text-white group-hover:text-brand-gold transition-colors">
                🚗 {currentLanguage === 'fr' ? "Auto-École Grüss Gott" : "Driving Academy"}
              </h2>
              <p className="text-xs md:text-sm text-neutral-400 leading-relaxed font-sans max-w-md">
                {t.heroSubDriving}
              </p>

              {/* Specific features */}
              <div className="grid grid-cols-2 gap-3 pt-4 text-[11px] text-neutral-300 font-mono">
                <div className="flex items-center gap-1.5">
                  <Check className="w-3.5 h-3.5 text-brand-gold" />
                  <span>Permis B - 30 Jours flat</span>
                </div>
                <div className="flex items-center gap-1.5">
                  <span className="text-brand-gold">✔</span>
                  <span>Motos (A) & Lourds (C/D)</span>
                </div>
                <div className="flex items-center gap-1.5">
                  <span className="text-brand-gold">✔</span>
                  <span>Sécurité Routière & Code</span>
                </div>
                <div className="flex items-center gap-1.5">
                  <span className="text-brand-gold">✔</span>
                  <span>Moniteurs ultra expérimentés</span>
                </div>
              </div>
            </div>

            {/* Quick interactive trigger */}
            <div className="mt-8 pt-4 border-t border-white/5 flex items-center justify-between">
              <span className="text-xs uppercase font-mono tracking-wider text-neutral-400 group-hover:text-brand-gold transition-colors flex items-center gap-1">
                <span>{t.drivingContactQuote}</span>
                <ArrowRight className="w-3.5 h-3.5 transform group-hover:translate-x-1.5 transition-transform" />
              </span>
              
              <div className="flex items-center gap-1 text-[10px] font-mono bg-brand-gold/10 text-brand-gold px-2.5 py-1 rounded-full border border-brand-gold/20">
                <Shield className="w-3.5 h-3.5" />
                <span>100% Assurance Conduite</span>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Global Stats Footer inside Hero */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 pt-6 border-t border-white/5 text-center md:text-left">
          <div className="space-y-1">
            <h4 className="text-2xl font-display font-extrabold text-brand-gold">98.4%</h4>
            <p className="text-[10px] font-mono text-neutral-400 uppercase tracking-wider">
              {currentLanguage === 'fr' ? "Réussite Examens Officiels" : "Official Exams Success Rate"}
            </p>
          </div>
          <div className="space-y-1">
            <h4 className="text-2xl font-display font-extrabold text-white">30 Jours</h4>
            <p className="text-[10px] font-mono text-neutral-400 uppercase tracking-wider">
              {currentLanguage === 'fr' ? "Moyenne Permis Débutant" : "Average License Time"}
            </p>
          </div>
          <div className="space-y-1">
            <h4 className="text-2xl font-display font-extrabold text-white">800+</h4>
            <p className="text-[10px] font-mono text-neutral-400 uppercase tracking-wider">
              {currentLanguage === 'fr' ? "Candidats à Munich & Autriche" : "Students Living in EU"}
            </p>
          </div>
          <div className="space-y-1">
            <h4 className="text-2xl font-display font-extrabold text-brand-gold">Face Hôtel Prestige</h4>
            <p className="text-[10px] font-mono text-neutral-400 uppercase tracking-wider">
              {currentLanguage === 'fr' ? "Yaoundé Biyem-Assi" : "Yaounde Branch Block"}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};
