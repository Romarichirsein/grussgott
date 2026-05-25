import React, { useState } from 'react';
import { motion } from 'motion/react';
import { ShieldAlert, Compass, Star, Shield, Users, Landmark, Award, Laptop, CheckCircle, ChevronRight, Sparkles, MapPin, Building, Flag, Navigation, Locate, ArrowUpRight } from 'lucide-react';
import { Language } from '../types';

interface AboutUsPageProps {
  currentLanguage: Language;
  onNavigateToContact?: () => void;
}

interface TeamMember {
  name: string;
  roleFr: string;
  roleEn: string;
  descFr: string;
  descEn: string;
  badge: string;
}

export const AboutUsPage: React.FC<AboutUsPageProps> = ({ currentLanguage, onNavigateToContact }) => {
  const [activeFacility, setActiveFacility] = useState<number>(0);
  const [isLocating, setIsLocating] = useState<boolean>(false);
  const [geoError, setGeoError] = useState<string | null>(null);

  const handleGetRoute = () => {
    setIsLocating(true);
    setGeoError(null);

    if (!navigator.geolocation) {
      setGeoError(
        currentLanguage === 'fr'
          ? "La géolocalisation n'est pas supportée par votre navigateur."
          : "Geolocation is not supported by your browser."
      );
      setTimeout(() => {
        setIsLocating(false);
        const fallbackUrl = "https://www.google.com/maps/dir/?api=1&destination=H%C3%B4tel+Prestige,+Biyem-Assi,+Yaound%C3%A9,+Cameroun";
        window.open(fallbackUrl, '_blank');
      }, 1000);
      return;
    }

    navigator.geolocation.getCurrentPosition(
      (position) => {
        setIsLocating(false);
        const { latitude, longitude } = position.coords;
        // Grüss Gott / Prestige Hotel Biyem-Assi location coordinates
        const routeUrl = `https://www.google.com/maps/dir/?api=1&origin=${latitude},${longitude}&destination=3.8398,11.4883`;
        window.open(routeUrl, '_blank');
      },
      (error) => {
        setIsLocating(false);
        console.warn("User geolocation unavailable, using direct routing fallback:", error);
        const fallbackUrl = "https://www.google.com/maps/dir/?api=1&destination=H%C3%B4tel+Prestige,+Biyem-Assi,+Yaound%C3%A9,+Cameroun";
        window.open(fallbackUrl, '_blank');
      },
      { enableHighAccuracy: true, timeout: 6500 }
    );
  };

  const team: TeamMember[] = [
    {
      name: "Mme. Doumbe Solange",
      roleFr: "Directrice Générale & Conseillère d'Admission",
      roleEn: "General Manager & Admissions Officer",
      descFr: "Spécialiste de la diplomatique linguistique avec plus de 15 ans d'expérience. Elle gère personnellement l'intégration des dossiers d'études, visas de regroupement familial et certifications Goethe.",
      descEn: "Expert in linguistic administration with over 15 years of industry tenure. She personally facilitates study plans, spouse visas, and corporate Goethe registrations.",
      badge: "Founder & Lead Advisor"
    },
    {
      name: "Herr Franck Kemadjou",
      roleFr: "Directeur des Études Germaniques & Traducteur Agréé",
      roleEn: "Head of German Studies & Certified Translator",
      descFr: "Diplômé des universités de Sarrebruck. Franck supervise l'équipe d'enseignants natifs et élabore les manuels de préparation intense aux brevets d'allemand.",
      descEn: "Graduate from Saarbrücken University. Franck coordinates our multilingual teacher board and compiles test simulator manuals for Goethe/ÖSD boards.",
      badge: "DAAD Alumnus"
    },
    {
      name: "M. Simplice Mbida",
      roleFr: "Chef d'Instruction Routière, Expert en Sécurité Collective",
      roleEn: "Chief of Road Instruction & Tactical Safety Lead",
      descFr: "Instructeur certifié d'État possédant 18 d'expérience pratique. Simplice dirige les cours théoriques de conduite défensive et l'initiation aux pistes de Yaoundé.",
      descEn: "State-certified tactical trainer showing 18 years of on-field service. Simplice spearheads our daily Highway Code lectures and high-stress urban driving drills.",
      badge: "Elite Safety Coach"
    }
  ];

  const facilities = [
    {
      titleFr: "Le Cabinet de Traduction & Laboratoire de Langues",
      titleEn: "Official Translation Office & German Language Lab",
      descFr: "Une salle multimédia équipée de casques audio hautes performances, de dictionnaires juridiques officiels et de logiciels d'apprentissage immersifs pour préparer l'épreuve orale et écrite des certifications d'Europe.",
      descEn: "An advanced acoustic suite with dual-ear noise cancellation headsets, premium dictionaries, and immersive speech tools prep-built to raise score outputs for key speaking evaluations.",
      stats: "98% Success Ratio",
      accent: "Linguistics Hub"
    },
    {
      titleFr: "La Clinique du Code & Simulateurs de Conduite",
      titleEn: "The Code Clinic & Mechanical Simulator Rooms",
      descFr: "Nos locaux face à l'Hôtel Prestige hébergent des systèmes de projection vidéo et des postes d'entraînement individuel au Code de la Route camerounais, garantissant une assimilation accélérée de la signalisation routière.",
      descEn: "Our branch block facing Prestige Hotel holds computer-connected simulation seats and highway mock tests ensuring instant comprehension of the Cameroon safety regulatory indexes.",
      stats: "30-Day Speed Guaranteed",
      accent: "Driving Safety"
    },
    {
      titleFr: "La Flotte de Véhicules Double Commande",
      titleEn: "Standard & Pro Dual-Control Instruction Fleet",
      descFr: "Une flotte de voitures d'apprentissage modernes équipées de commandes d'assistance de sécurité intégrées pour les moniteurs, assurant une protection totale des débutants durant leurs leçons de conduite pratique.",
      descEn: "A high-security, responsive fleet of instruction vehicles fitted with mechanical side assist bars, ensuring rookie drivers gain complete confidence during live city traffic routes.",
      stats: "100% Risk Assured",
      accent: "Modern Tech Fleet"
    }
  ];

  return (
    <div className="space-y-24 text-left" id="about-us-view">
      
      {/* SECTION 1: CORE HERITAGE HERO INSIGHTS */}
      <section className="bg-gradient-to-br from-[#800020] to-[#510012] rounded-3xl p-8 md:p-14 text-white relative overflow-hidden shadow-2xl border border-brand-maroon-800">
        <div className="absolute inset-0 bg-[linear-gradient(to_bottom,rgba(255,255,255,0.02)_1px,transparent_1px),linear-gradient(to_right,rgba(255,255,255,0.02)_1px,transparent_1px)] bg-[size:24px_24px] opacity-20 pointer-events-none" />
        
        <div className="max-w-3xl space-y-6 relative z-10">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 bg-white/10 rounded-full border border-white/20 text-xs font-mono text-brand-gold font-bold">
            <Building className="w-3.5 h-3.5" />
            <span>{currentLanguage === 'fr' ? 'NOTRE INSTITUT DE RIGUEUR' : 'OUR ACADEMIC STANDARD'}</span>
          </div>

          <h2 className="text-3xl md:text-5xl font-display font-black tracking-tight leading-tight">
            {currentLanguage === 'fr' 
              ? 'Le pont par excellence entre le Cameroun et l’Allemagne' 
              : 'Constructing Elite Bridges between Cameroon & Germany'}
          </h2>

          <p className="text-sm md:text-base text-brand-maroon-100 leading-relaxed font-sans font-light">
            {currentLanguage === 'fr'
              ? 'Fondé pour répondre aux standards européens de réussite administrative et linguistique, Grüss Gott rassemble un laboratoire de formation interculturel d’élite et une auto-école d’excellence routière agréée. Situés au carrefour de Biyem-Assi à Yaoundé, nous cultivons la discipline d\'apprentissage allemande pour propulser votre avenir professionnel.'
              : 'Built to deliver absolute European administrative and linguistic standards, Grüss Gott combines a leading academic language hub and a government-licensed professional driving school. Based opposite Prestige Hotel in Yaounde, we instill German precision parameters to launch your international career.'}
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 pt-6 border-t border-brand-maroon-700/50">
            <div className="space-y-1">
              <span className="text-lg md:text-2xl font-display font-extrabold text-brand-gold">15ans+</span>
              <p className="text-[10px] text-brand-maroon-200 font-mono uppercase tracking-wider">
                {currentLanguage === 'fr' ? 'Soutien aux admis' : 'Advisory Tenure'}
              </p>
            </div>
            <div className="space-y-1">
              <span className="text-lg md:text-2xl font-display font-extrabold text-white">MINTRANS</span>
              <p className="text-[10px] text-brand-maroon-200 font-mono uppercase tracking-wider">
                {currentLanguage === 'fr' ? 'Agrément National Officiel' : 'Nationally Licensed'}
              </p>
            </div>
            <div className="space-y-1">
              <span className="text-lg md:text-2xl font-display font-extrabold text-brand-gold">98.4%</span>
              <p className="text-[10px] text-brand-maroon-200 font-mono uppercase tracking-wider">
                {currentLanguage === 'fr' ? 'Excellence certifiée' : 'Certified Success'}
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 2: MEET THE EXPERTS & BOARD DIRECTORS */}
      <section className="space-y-10">
        <div className="max-w-2xl space-y-3">
          <span className="text-xs uppercase font-mono tracking-widest text-brand-gold font-bold bg-brand-gold/10 px-3 py-1 rounded-full border border-brand-gold/20">
            {currentLanguage === 'fr' ? 'ENCADREMENT DE CLASSE MONDIALE' : 'WORLD-CLASS LEADERSHIP'}
          </span>
          <h3 className="text-2xl md:text-3xl font-display font-black text-neutral-900 tracking-tight">
            {currentLanguage === 'fr' ? 'Une équipe d’experts passionnés à votre service' : 'An Expert Panel Committed to Your Trajectory'}
          </h3>
          <p className="text-xs md:text-sm text-neutral-500 font-sans">
            {currentLanguage === 'fr'
              ? 'À Grüss Gott, chaque enseignant de langue d’allemand et chaque moniteur de conduite d’auto-école est individuellement agréé pour vous guider pas à pas.'
              : 'At Grüss Gott, every language educator and driving classroom supervisor is state-certified and backgroundchecked to help you rise.'}
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {team.map((member, i) => (
            <div 
              key={i}
              className="bg-white border border-neutral-100 rounded-2xl p-6 shadow-sm hover:shadow-md transition-shadow relative overflow-hidden flex flex-col justify-between space-y-6"
            >
              {/* Premium Top Line Accent */}
              <div className="absolute top-0 left-0 right-0 h-1 bg-brand-maroon-800" />

              <div className="space-y-3">
                <span className="inline-block px-2 py-0.5 bg-brand-maroon-50 text-brand-maroon-800 text-[9px] font-bold font-mono rounded uppercase">
                  {member.badge}
                </span>

                <div>
                  <h4 className="font-display font-bold text-base text-neutral-800">{member.name}</h4>
                  <p className="text-[10.5px] font-mono text-neutral-400 mt-1 uppercase font-bold">
                    {currentLanguage === 'fr' ? member.roleFr : member.roleEn}
                  </p>
                </div>

                <p className="text-[11.5px] text-neutral-500 leading-relaxed font-sans pt-2">
                  {currentLanguage === 'fr' ? member.descFr : member.descEn}
                </p>
              </div>

              <div className="pt-4 border-t border-neutral-50 flex items-center justify-between text-[10px] font-mono font-bold text-neutral-400">
                <span>Yaoundé Biyem-Assi</span>
                <span className="text-brand-gold">★ Verified Staff</span>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* SECTION 3: INTERACTIVE INFRASTRUCTURE ACCORDION TOUR */}
      <section className="bg-neutral-50 rounded-3xl p-6 md:p-10 border border-neutral-150 shadow-sm grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
        <div className="lg:col-span-5 space-y-6">
          <div className="space-y-2">
            <span className="text-xs uppercase font-mono tracking-widest text-[#1E3A8A] font-extrabold block">
              {currentLanguage === 'fr' ? 'CENTRE DE TECHNOLOGIE' : 'INFRASTRUCTURE HUB'}
            </span>
            <h3 className="text-2xl md:text-3xl font-display font-bold text-neutral-900 tracking-tight">
              {currentLanguage === 'fr' ? 'Nos installations à la pointe de l’innovation' : 'Modern Interactive Facilities Tour'}
            </h3>
            <p className="text-xs text-neutral-500 font-sans leading-relaxed">
              {currentLanguage === 'fr'
                ? "Cliquez sur chaque pôle pour explorer comment nos infrastructures exclusives facilitent l’intégration rapide des connaissances."
                : "Toggle each campus asset class below to witness how professional machinery boosts your daily intake efficiency."}
            </p>
          </div>

          <div className="flex flex-col gap-2">
            {facilities.map((fac, idx) => (
              <button
                key={idx}
                onClick={() => setActiveFacility(idx)}
                className={`p-3.5 rounded-xl text-left font-display text-xs font-bold transition-all border cursor-pointer flex items-center justify-between ${
                  activeFacility === idx
                    ? 'bg-brand-maroon-800 border-brand-maroon-900 text-white shadow-sm'
                    : 'bg-white border-neutral-100 text-neutral-600 hover:bg-neutral-100'
                }`}
              >
                <span>{currentLanguage === 'fr' ? fac.titleFr : fac.titleEn}</span>
                <ChevronRight className={`w-4 h-4 transition-transform ${activeFacility === idx ? 'rotate-90' : ''}`} />
              </button>
            ))}
          </div>
        </div>

        {/* Dynamic Display Area */}
        <div className="lg:col-span-7 bg-white rounded-2xl p-6 md:p-8 border border-neutral-200 shadow-sm min-h-[280px] flex flex-col justify-between space-y-6">
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <span className="px-2.5 py-1 bg-brand-gold/15 text-brand-gold text-[9px] uppercase font-mono rounded font-bold tracking-widest">
                {facilities[activeFacility].accent}
              </span>
              <span className="text-[11px] font-mono font-bold text-[#10B981]">
                ✔ {facilities[activeFacility].stats}
              </span>
            </div>

            <h4 className="text-lg md:text-xl font-display font-bold text-neutral-800 mt-2">
              {currentLanguage === 'fr' ? facilities[activeFacility].titleFr : facilities[activeFacility].titleEn}
            </h4>

            <p className="text-[12.5px] text-neutral-500 leading-relaxed font-sans">
              {currentLanguage === 'fr' ? facilities[activeFacility].descFr : facilities[activeFacility].descEn}
            </p>
          </div>

          <div className="pt-4 border-t border-neutral-100 flex items-center gap-3 text-xs font-mono font-bold text-[#4B5563]">
            <MapPin className="w-4 h-4 text-brand-maroon-700" />
            <span>{currentLanguage === 'fr' ? "Bâtiment Grüss Gott, Face de l'Hôtel Prestige" : "Grüss Gott Campus Block, Face to Prestige Hotel"}</span>
          </div>
        </div>
      </section>

      {/* SECTION 3.5: REAL-TIME GPS ROUTE PLANNER */}
      <section className="bg-[#fcf8f9] border border-brand-maroon-100 rounded-3xl p-6 md:p-8 shadow-sm text-left relative overflow-hidden" id="gps-route-planner-section">
        {/* Background decorative mesh details */}
        <div className="absolute top-0 right-0 w-48 h-48 bg-brand-maroon-50 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute -bottom-8 -left-8 w-36 h-36 bg-brand-gold/5 rounded-full blur-2xl pointer-events-none" />

        <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-center relative z-10">
          <div className="md:col-span-8 space-y-3">
            <span className="inline-flex items-center gap-1 px-2.5 py-0.5 bg-brand-maroon-100/60 text-brand-maroon-800 text-[10px] uppercase font-mono tracking-wider font-extrabold rounded-full">
              <Compass className="w-3 h-3 text-brand-maroon-700 animate-spin-slow" />
              <span>{currentLanguage === 'fr' ? 'PLANIFICATEUR D\'ITINÉRAIRE' : 'LIVE GPS PLOTTER'}</span>
            </span>
            <h3 className="text-xl md:text-2xl font-display font-black text-neutral-900 tracking-tight">
              {currentLanguage === 'fr' 
                ? 'Naviguez vers Biyem-Assi en Temps Réel' 
                : 'Interactive Campus GPS Route'}
            </h3>
            <p className="text-xs md:text-sm text-neutral-600 leading-relaxed max-w-2xl font-sans">
              {currentLanguage === 'fr'
                ? "Cliquez ci-dessous pour calculer instantanément l'itinéraire routier ou piéton le plus rapide depuis votre position GPS actuelle jusqu'à notre siège de Yaoundé (Hôtel Prestige). Les directions s'ouvriront directement dans l'application Google Maps."
                : "Instantly plot directions from your current location directly to our Biyem-Assi campus facing Prestige Hotel. Routes launch directly inside Google Maps."}
            </p>
            {geoError && (
              <p className="text-xs font-semibold text-rose-600 font-mono flex items-center gap-1">
                ⚠️ {geoError}
              </p>
            )}
          </div>
          <div className="md:col-span-4 flex justify-end w-full md:w-auto">
            <button
              onClick={handleGetRoute}
              disabled={isLocating}
              className={`w-full md:w-auto px-6 py-3.5 rounded-xl text-xs font-display font-black uppercase tracking-wider transition-all shadow-md flex items-center justify-center gap-2 cursor-pointer border ${
                isLocating
                  ? 'bg-neutral-150 border-neutral-200 text-neutral-400 cursor-wait'
                  : 'bg-brand-maroon-800 hover:bg-brand-maroon-900 border-brand-maroon-900 text-white hover:scale-[1.02] active:scale-95 shadow-brand-maroon-700/15'
              }`}
            >
              {isLocating ? (
                <>
                  <div className="w-4 h-4 border-2 border-neutral-400 border-t-neutral-600 rounded-full animate-spin" />
                  <span>{currentLanguage === 'fr' ? 'Géolocalisation...' : 'Locating...'}</span>
                </>
              ) : (
                <>
                  <Navigation className="w-4 h-4 transform rotate-45 text-white shrink-0 animate-pulse" />
                  <span>{currentLanguage === 'fr' ? "Tracer l'itinéraire" : "Plot GPS Route"}</span>
                  <ArrowUpRight className="w-4 h-4 opacity-75 shrink-0" />
                </>
              )}
            </button>
          </div>
        </div>
      </section>

      {/* SECTION 4: CONTACT OUR LEADERSHIP (HIGH-STAKES STRATEGY ACTION) */}
      <section className="bg-white border-2 border-brand-gold/30 rounded-3xl p-6 md:p-10 shadow-lg relative overflow-hidden text-left" id="leadership-cta-section">
        <div className="absolute top-0 right-0 w-32 h-32 bg-brand-gold/10 rounded-full blur-2xl pointer-events-none" />
        
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-8 space-y-4">
            <span className="inline-flex items-center gap-1.5 px-3 py-1 bg-brand-gold/15 text-brand-gold text-[10px] uppercase font-mono tracking-widest font-extrabold rounded-full">
              <Award className="w-3.5 h-3.5 text-brand-gold" />
              <span>{currentLanguage === 'fr' ? 'ENTRETIEN DIRECTEUR' : 'CAMPUS ADMISSION'}</span>
            </span>
            
            <h3 className="text-2xl md:text-3xl font-display font-black text-neutral-900 tracking-tight leading-snug">
              {currentLanguage === 'fr' 
                ? 'Dossiers Visa Complexes : Sollicitez un Entretien Réduisant vos Doutes' 
                : 'Visa Requirements: Request a Compliance Audit with the Director'}
            </h3>
            
            <p className="text-xs md:text-sm text-neutral-600 leading-relaxed font-sans">
              {currentLanguage === 'fr'
                ? "Pour les cas nécessitant des précisions (recrutement de personnel soignant, vérification de comptes bloqués étudiants, ou regroupements familiaux), Mme. Doumbe Solange reçoit sur rendez-vous pour guider la constitution de votre dossier selon les exigences consulaires."
                : "For specialized profiles (including nursing recruitment pathways, student blocked-account details, or residency requirements), our General Manager Mme. Doumbe Solange hosts designated sessions to guide your compliance file assembly."}
            </p>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-3 pt-2">
              <div className="flex items-center gap-2.5 text-xs text-neutral-700">
                <CheckCircle className="w-4 h-4 text-emerald-500 shrink-0" />
                <span>{currentLanguage === 'fr' ? "Audit d'orientation pré-consulaire gratuit" : "Complimentary pre-consular audit"}</span>
              </div>
              <div className="flex items-center gap-2.5 text-xs text-neutral-700">
                <CheckCircle className="w-4 h-4 text-emerald-500 shrink-0" />
                <span>{currentLanguage === 'fr' ? "Orientation personnalisée à Biyem-Assi" : "In-person orientation at Biyem-Assi"}</span>
              </div>
              <div className="flex items-center gap-2.5 text-xs text-neutral-700">
                <CheckCircle className="w-4 h-4 text-emerald-500 shrink-0" />
                <span>{currentLanguage === 'fr' ? "Planification d'études sur-mesure" : "Personalized academic timeline planning"}</span>
              </div>
              <div className="flex items-center gap-2.5 text-xs text-neutral-700">
                <CheckCircle className="w-4 h-4 text-emerald-500 shrink-0" />
                <span>{currentLanguage === 'fr' ? "Suivi rigoureux de l'intégration" : "Extensive student visa success track record"}</span>
              </div>
            </div>
          </div>

          <div className="lg:col-span-4 bg-neutral-100 rounded-2xl p-6 border border-neutral-100 space-y-4 text-center">
            <div className="space-y-1">
              <h4 className="font-display font-extrabold text-neutral-800 text-sm">Mme. Doumbe Solange</h4>
              <p className="text-[10px] font-mono uppercase text-brand-maroon-700 font-bold bg-brand-maroon-50 px-2 py-0.5 rounded inline-block">
                {currentLanguage === 'fr' ? "Directrice Générale" : "General Manager"}
              </p>
            </div>

            <div className="text-[11px] font-mono text-neutral-500 bg-white p-2.5 rounded-xl border border-neutral-100 flex justify-between items-center">
              <span>{currentLanguage === 'fr' ? "Cabinet Privé :" : "Private Cabinet:"}</span>
              <span className="font-bold text-emerald-600">
                {currentLanguage === 'fr' ? "Sur RDV uniquement" : "By Appointment Only"}
              </span>
            </div>

            <div className="space-y-2 pt-2">
              <a
                href={
                  currentLanguage === 'fr'
                    ? "https://wa.me/237696536805?text=Bonjour%20Mme%20Solange%20Doumbe%2C%20je%20sollicite%20un%20rendez-vous%20strat%C3%A9gique%20personnalis%C3%A9%20concernant%20un%20dossier%20d%27immigration%20complexe."
                    : "https://wa.me/237696536805?text=Hello%20Mrs.%20Solange%20Doumbe%2C%20I%20would%20like%20to%20schedule%20a%20personalized%20strategic%201-on-1%20consultation%20regarding%20a%20high-stakes%20migration%20scenario."
                }
                target="_blank"
                rel="noreferrer"
                className="w-full py-2.5 px-4 bg-[#25D366] hover:bg-[#20ba59] text-white text-xs font-display font-black uppercase tracking-wider rounded-xl transition-all shadow flex items-center justify-center gap-2 cursor-pointer no-underline"
              >
                <span>💬 WhatsApp Strategy Line</span>
              </a>

              {onNavigateToContact && (
                <button
                  onClick={onNavigateToContact}
                  className="w-full py-2 px-4 bg-brand-maroon-800 hover:bg-brand-maroon-900 text-white text-[10px] font-mono font-bold uppercase rounded-xl transition-all cursor-pointer"
                >
                  {currentLanguage === 'fr' ? "Remplir demande en ligne" : "Submit Case Details Online"}
                </button>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 5: PARTNER INSTITUTIONS */}
      <section className="bg-neutral-50/50 border border-neutral-100/70 rounded-3xl p-6 md:p-10 shadow-sm text-center relative overflow-hidden mt-12" id="partner-institutions-section">
        <div className="absolute top-0 left-0 w-32 h-32 bg-brand-gold/5 rounded-full blur-2xl pointer-events-none" />
        
        <div className="space-y-2 mb-8">
          <p className="text-[10px] font-mono uppercase tracking-widest text-[#800020] font-bold">
            {currentLanguage === 'fr' ? "Cadre de Référence Officiel" : "Official Educational References"}
          </p>
          <h3 className="text-xl md:text-2xl font-display font-black text-neutral-900 tracking-tight">
            {currentLanguage === 'fr' ? "Partenaires & Examens de Référence" : "Recognized Institutions & Exams"}
          </h3>
          <p className="text-xs text-neutral-500 max-w-xl mx-auto font-sans leading-relaxed">
            {currentLanguage === 'fr'
              ? "Nos cursus d'allemand et de sécurité routière s'alignent rigoureusement sur les standards d'évaluation du Cadre Européen Commun de Référence pour les Langues (CECRL) et les directives ministérielles nationales."
              : "Our language curricula and road training systems align meticulously with the Common European Framework of Reference for Languages (CEFR) and state standards."}
          </p>
        </div>

        {/* Style block for continuous layout marquee keyframes */}
        <style dangerouslySetInnerHTML={{ __html: `
          @keyframes marquee-scroll {
            0% { transform: translateX(0); }
            100% { transform: translateX(-50%); }
          }
          .animate-marquee-continuous {
            display: flex;
            width: max-content;
            gap: 1rem;
            animation: marquee-scroll 32s linear infinite;
          }
          .animate-marquee-continuous:hover {
            animation-play-state: paused;
          }
        `}} />

        {/* Beautiful continuous partner slider */}
        <div className="relative w-full overflow-hidden py-3" id="partner-marquee-container">
          {/* Edge Fades for a gorgeous premium aesthetic */}
          <div className="absolute top-0 bottom-0 left-0 w-12 md:w-28 bg-gradient-to-r from-neutral-50/95 via-neutral-50/70 to-transparent z-10 pointer-events-none" />
          <div className="absolute top-0 bottom-0 right-0 w-12 md:w-28 bg-gradient-to-l from-neutral-50/95 via-neutral-50/70 to-transparent z-10 pointer-events-none" />

          <div className="animate-marquee-continuous">
            {/* List Array items definition plotted twice for gapless looping */}
            {[
              {
                name: "Goethe-Institut",
                textFr: "Examen de Référence",
                textEn: "Exam benchmarks",
                titleClass: "font-display font-black text-[13px] text-neutral-800 tracking-tight uppercase group-hover:text-[#800020] transition-colors"
              },
              {
                name: "ÖSD",
                textFr: "Certificat Autrichien",
                textEn: "Austrian diploma",
                titleClass: "font-display font-black text-lg text-neutral-800 tracking-widest uppercase group-hover:text-[#800020] transition-colors"
              },
              {
                name: "telc",
                textFr: "Tests Professionnels",
                textEn: "Vocational tests",
                titleClass: "font-display font-black text-sm text-neutral-800 tracking-tight lowercase group-hover:text-[#800020] transition-colors"
              },
              {
                name: "MINEFOP",
                textFr: "Tutelle Ministérielle",
                textEn: "Ministry syllabus",
                titleClass: "font-display font-black text-[12px] text-neutral-800 tracking-tighter uppercase group-hover:text-[#800020] transition-colors"
              },
              {
                name: "MINESEC",
                textFr: "Enseignement Secondaire",
                textEn: "Secondary board",
                titleClass: "font-display font-black text-[12px] text-neutral-800 tracking-tighter uppercase group-hover:text-[#800020] transition-colors"
              }
            ].map((partner, index) => (
              <div 
                key={`partner-orig-${index}`}
                className="w-48 md:w-56 h-28 shrink-0 bg-white border border-neutral-105 rounded-xl p-5 shadow-sm hover:border-neutral-200 transition-all text-center flex flex-col justify-center items-center group relative overflow-hidden"
              >
                <div className={partner.titleClass}>{partner.name}</div>
                <div className="text-[8.5px] uppercase font-mono text-neutral-400 mt-1.5 tracking-wider">
                  {currentLanguage === 'fr' ? partner.textFr : partner.textEn}
                </div>
              </div>
            ))}

            {/* Loop Set Duplicate */}
            {[
              {
                name: "Goethe-Institut",
                textFr: "Examen de Référence",
                textEn: "Exam benchmarks",
                titleClass: "font-display font-black text-[13px] text-neutral-800 tracking-tight uppercase group-hover:text-[#800020] transition-colors"
              },
              {
                name: "ÖSD",
                textFr: "Certificat Autrichien",
                textEn: "Austrian diploma",
                titleClass: "font-display font-black text-lg text-neutral-800 tracking-widest uppercase group-hover:text-[#800020] transition-colors"
              },
              {
                name: "telc",
                textFr: "Tests Professionnels",
                textEn: "Vocational tests",
                titleClass: "font-display font-black text-sm text-neutral-800 tracking-tight lowercase group-hover:text-[#800020] transition-colors"
              },
              {
                name: "MINEFOP",
                textFr: "Tutelle Ministérielle",
                textEn: "Ministry syllabus",
                titleClass: "font-display font-black text-[12px] text-neutral-800 tracking-tighter uppercase group-hover:text-[#800020] transition-colors"
              },
              {
                name: "MINESEC",
                textFr: "Enseignement Secondaire",
                textEn: "Secondary board",
                titleClass: "font-display font-black text-[12px] text-neutral-800 tracking-tighter uppercase group-hover:text-[#800020] transition-colors"
              }
            ].map((partner, index) => (
              <div 
                key={`partner-dup-${index}`}
                className="w-48 md:w-56 h-28 shrink-0 bg-white border border-neutral-105 rounded-xl p-5 shadow-sm hover:border-neutral-200 transition-all text-center flex flex-col justify-center items-center group relative overflow-hidden"
              >
                <div className={partner.titleClass}>{partner.name}</div>
                <div className="text-[8.5px] uppercase font-mono text-neutral-400 mt-1.5 tracking-wider">
                  {currentLanguage === 'fr' ? partner.textFr : partner.textEn}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

    </div>
  );
};
