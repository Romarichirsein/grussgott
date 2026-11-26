import React from 'react';
import { motion } from 'motion/react';
import { Award, Car, Check, ArrowRight, Shield } from 'lucide-react';
import { Language } from '../types';
import { translations } from '../translations';

interface HeroSectionProps {
  currentLanguage: Language;
  onNavigateSection: (sectionId: 'languages' | 'driving' | 'register') => void;
}

export const HeroSection: React.FC<HeroSectionProps> = ({ currentLanguage, onNavigateSection }) => {
  const t = translations[currentLanguage];

  return (
    <div className="relative min-h-[92vh] lg:min-h-screen w-full flex flex-col justify-center overflow-hidden bg-neutral-950 text-white py-16 md:py-24 px-4 sm:px-6 md:px-10 lg:px-16 shadow-2xl">
      {/* -------------------------------------------------------------
          BACKGROUND BANNER: Attentive African students in class with zoom animation
          ------------------------------------------------------------- */}
      <div className="absolute inset-0 w-full h-full overflow-hidden pointer-events-none">
        <img
          src="/images/african_students_classroom.jpg"
          alt="Élèves africains attentifs en plein cours au centre linguistique Grüss Gott à Yaoundé"
          className="w-full h-full object-cover object-center animate-hero-zoom scale-100 transform-gpu"
        />

        {/* Calque noir en superposition avec opacité diminuée (permettant d'identifier nettement l'image des élèves en arrière-plan) */}
        <div className="absolute inset-0 bg-black/55 md:bg-black/50 transition-opacity" />

        {/* Dégradés cinématiques subtils pour accentuer le contraste et la lisibilité des textes */}
        <div className="absolute inset-0 bg-gradient-to-t from-neutral-950 via-transparent to-neutral-950/75" />
        <div className="absolute inset-0 bg-gradient-to-r from-neutral-950/80 via-black/35 to-neutral-950/60" />
      </div>

      {/* Decorative Subtle Grid Pattern for modern structure */}
      <div className="absolute inset-0 bg-[linear-gradient(to_bottom,rgba(255,255,255,0.02)_1px,transparent_1px),linear-gradient(to_right,rgba(255,255,255,0.02)_1px,transparent_1px)] bg-[size:36px_36px] pointer-events-none" />

      {/* Ambient glows */}
      <div className="absolute top-0 left-1/4 w-96 h-96 bg-brand-maroon-700/20 rounded-full blur-[140px] pointer-events-none" />
      <div className="absolute bottom-10 right-10 w-96 h-96 bg-brand-gold/15 rounded-full blur-[140px] pointer-events-none" />

      {/* Main Content Container */}
      <div className="relative z-10 max-w-7xl mx-auto w-full flex flex-col gap-10 md:gap-14 my-auto">
        {/* Upper Heading */}
        <div className="text-center md:text-left space-y-4 max-w-4xl">
          <motion.div
            initial={{ opacity: 0, y: -15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="inline-flex items-center gap-2 px-3.5 py-1.5 bg-black/60 backdrop-blur-md border border-white/15 rounded-full text-xs font-mono tracking-wider text-brand-gold shadow-lg"
          >
            <span className="w-2 h-2 bg-brand-gold rounded-full animate-pulse" />
            <span className="uppercase font-bold tracking-widest">{t.heroPromoBadge}</span>
          </motion.div>
          
          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.1 }}
            className="text-3xl sm:text-4xl md:text-6xl font-display font-extrabold tracking-tight leading-[1.15] drop-shadow-md"
          >
            {t.heroTitleLine1}{' '}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-amber-400 via-rose-400 to-brand-maroon-400 underline decoration-brand-gold/40">
              {t.heroTitleAccent}
            </span>
          </motion.h1>

          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.2 }}
            className="text-sm sm:text-base md:text-lg text-neutral-200 max-w-2xl font-sans leading-relaxed drop-shadow"
          >
            {t.tagline}
          </motion.p>
        </div>

        {/* Dual Split Visual Column Selectors with Glassmorphism */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 md:gap-8">
          {/* Section 1: CARREFOUR DE LANGUES ALLEMAND */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ type: 'spring', duration: 0.8, delay: 0.25 }}
            whileHover={{ y: -6, borderColor: 'rgba(217,119,6,0.5)' }}
            className="group relative flex flex-col justify-between bg-black/50 hover:bg-black/65 backdrop-blur-md border border-white/15 rounded-3xl p-6 md:p-8 transition-all shadow-2xl cursor-pointer"
            onClick={() => onNavigateSection('languages')}
          >
            {/* Soft decorative background illustration circle */}
            <div className="absolute top-6 right-6 w-12 h-12 rounded-2xl bg-emerald-500/15 flex items-center justify-center text-emerald-400 border border-emerald-400/30 group-hover:scale-110 transition-transform">
              <Award className="w-6 h-6 animate-pulse" />
            </div>

            <div className="space-y-4">
              <span className="text-[11px] uppercase font-mono tracking-widest text-emerald-400 font-bold bg-emerald-950/60 px-2.5 py-1 rounded-full border border-emerald-500/30 inline-block">
                {t.heroTagLanguage}
              </span>
              <h2 className="text-2xl md:text-3xl font-display font-bold text-white group-hover:text-brand-gold transition-colors">
                🇩🇪 {currentLanguage === 'fr' ? "Cours d'Allemand Intensif" : "German Education Academy"}
              </h2>
              <p className="text-xs md:text-sm text-neutral-300 leading-relaxed font-sans max-w-md">
                {t.heroSubLanguages}
              </p>

              {/* Specific features */}
              <div className="grid grid-cols-2 gap-3 pt-4 text-[12px] text-neutral-200 font-mono">
                <div className="flex items-center gap-2">
                  <Check className="w-4 h-4 text-emerald-400 shrink-0" />
                  <span>A1 - A2 - B1 - B2 - C1 - C2</span>
                </div>
                <div className="flex items-center gap-2">
                  <span className="text-emerald-400 shrink-0">✔</span>
                  <span>Prépa Goethe / ÖSD / telc</span>
                </div>
                <div className="flex items-center gap-2">
                  <span className="text-emerald-400 shrink-0">✔</span>
                  <span>Frais : 110.000 FCFA</span>
                </div>
                <div className="flex items-center gap-2">
                  <span className="text-emerald-400 shrink-0">✔</span>
                  <span>Assistance Visa & Dossier</span>
                </div>
              </div>
            </div>

            {/* Quick interactive trigger */}
            <div className="mt-8 pt-4 border-t border-white/10 flex items-center justify-between">
              <span className="text-xs uppercase font-mono tracking-wider text-neutral-300 group-hover:text-brand-gold transition-colors flex items-center gap-1.5 font-bold">
                <span>{t.heroExploreBtn}</span>
                <ArrowRight className="w-4 h-4 transform group-hover:translate-x-1.5 transition-transform" />
              </span>
              
              <div className="flex -space-x-2">
                <div className="w-7 h-7 rounded-full bg-[#1E3A8A] text-[10px] flex items-center justify-center font-bold border-2 border-neutral-900 shadow">DE</div>
                <div className="w-7 h-7 rounded-full bg-[#B45309] text-[10px] flex items-center justify-center font-bold border-2 border-neutral-900 shadow">AT</div>
                <div className="w-7 h-7 rounded-full bg-[#0D9488] text-[10px] flex items-center justify-center font-bold border-2 border-neutral-900 shadow">CH</div>
              </div>
            </div>
          </motion.div>

          {/* Section 2: AUTO-ÉCOLE */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ type: 'spring', duration: 0.8, delay: 0.25 }}
            whileHover={{ y: -6, borderColor: 'rgba(180,83,9,0.5)' }}
            className="group relative flex flex-col justify-between bg-black/50 hover:bg-black/65 backdrop-blur-md border border-white/15 rounded-3xl p-6 md:p-8 transition-all shadow-2xl cursor-pointer"
            onClick={() => onNavigateSection('driving')}
          >
            {/* Soft decorative background illustration circle */}
            <div className="absolute top-6 right-6 w-12 h-12 rounded-2xl bg-amber-500/15 flex items-center justify-center text-brand-gold border border-brand-gold/30 group-hover:scale-110 transition-transform">
              <Car className="w-6 h-6 animate-pulse" />
            </div>

            <div className="space-y-4">
              <span className="text-[11px] uppercase font-mono tracking-widest text-amber-400 font-bold bg-amber-950/60 px-2.5 py-1 rounded-full border border-amber-500/30 inline-block">
                {t.heroTagDriving}
              </span>
              <h2 className="text-2xl md:text-3xl font-display font-bold text-white group-hover:text-brand-gold transition-colors">
                🚗 {currentLanguage === 'fr' ? "Auto-École Grüss Gott" : "Elite Driving Academy"}
              </h2>
              <p className="text-xs md:text-sm text-neutral-300 leading-relaxed font-sans max-w-md">
                {t.heroSubDriving}
              </p>

              {/* Specific features */}
              <div className="grid grid-cols-2 gap-3 pt-4 text-[12px] text-neutral-200 font-mono">
                <div className="flex items-center gap-2">
                  <Check className="w-4 h-4 text-brand-gold shrink-0" />
                  <span>Permis B - 30 Jours flat</span>
                </div>
                <div className="flex items-center gap-2">
                  <span className="text-brand-gold shrink-0">✔</span>
                  <span>Motos (A) & Lourds (C/D)</span>
                </div>
                <div className="flex items-center gap-2">
                  <span className="text-brand-gold shrink-0">✔</span>
                  <span>Sécurité Routière & Code</span>
                </div>
                <div className="flex items-center gap-2">
                  <span className="text-brand-gold shrink-0">✔</span>
                  <span>Moniteurs ultra expérimentés</span>
                </div>
              </div>
            </div>

            {/* Quick interactive trigger */}
            <div className="mt-8 pt-4 border-t border-white/10 flex items-center justify-between">
              <span className="text-xs uppercase font-mono tracking-wider text-neutral-300 group-hover:text-brand-gold transition-colors flex items-center gap-1.5 font-bold">
                <span>{t.drivingContactQuote}</span>
                <ArrowRight className="w-4 h-4 transform group-hover:translate-x-1.5 transition-transform" />
              </span>
              
              <div className="flex items-center gap-1.5 text-[11px] font-mono bg-amber-500/15 text-amber-300 px-3 py-1 rounded-full border border-amber-500/30 font-bold shadow-sm">
                <Shield className="w-4 h-4 text-amber-400" />
                <span>100% Assurance Conduite</span>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Global Stats Footer inside Hero */}
        <div className="bg-black/55 backdrop-blur-md rounded-2xl p-6 border border-white/15 shadow-2xl">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 text-center md:text-left divide-y md:divide-y-0 md:divide-x divide-white/10">
            <div className="space-y-1 pt-2 md:pt-0">
              <h4 className="text-2xl md:text-3xl font-display font-extrabold text-brand-gold">98.4%</h4>
              <p className="text-[11px] font-mono text-neutral-300 uppercase tracking-wider font-semibold">
                {currentLanguage === 'fr' ? "Réussite Examens Officiels" : "Official Exams Success Rate"}
              </p>
            </div>
            <div className="space-y-1 pt-4 md:pt-0 md:pl-6">
              <h4 className="text-2xl md:text-3xl font-display font-extrabold text-white">30 Jours</h4>
              <p className="text-[11px] font-mono text-neutral-300 uppercase tracking-wider font-semibold">
                {currentLanguage === 'fr' ? "Moyenne Permis Débutant" : "Average License Time"}
              </p>
            </div>
            <div className="space-y-1 pt-4 md:pt-0 md:pl-6">
              <h4 className="text-2xl md:text-3xl font-display font-extrabold text-white">800+</h4>
              <p className="text-[11px] font-mono text-neutral-300 uppercase tracking-wider font-semibold">
                {currentLanguage === 'fr' ? "Candidats à Munich & Autriche" : "Students Living in EU"}
              </p>
            </div>
            <div className="space-y-1 pt-4 md:pt-0 md:pl-6">
              <h4 className="text-xl md:text-2xl font-display font-extrabold text-amber-400">Face Hôtel Prestige</h4>
              <p className="text-[11px] font-mono text-neutral-300 uppercase tracking-wider font-semibold">
                {currentLanguage === 'fr' ? "Yaoundé Biyem-Assi" : "Yaounde Branch Block"}
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
