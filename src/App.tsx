import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Globe, 
  MapPin, 
  Phone, 
  Mail, 
  Clock, 
  Check, 
  Car, 
  Award, 
  Lock, 
  HelpCircle, 
  ChevronRight, 
  LucideIcon,
  BookOpen,
  ArrowRight,
  Shield,
  Star,
  Sparkles,
  Bookmark,
  Users,
  ExternalLink,
  Briefcase,
  GraduationCap,
  HeartPulse,
  Home,
  CheckCircle2,
  Calendar as CalendarIcon,
  AlertCircle,
  FileText,
  DollarSign,
  Printer,
  ChevronDown,
  Maximize,
  Minimize
} from 'lucide-react';
import { Language } from './types';
import { translations } from './translations';
import { examSessions, courseLevels, drivingPackages, testimonials } from './mockData';
import { Logo } from './components/Logo';
import { WhatsAppButton } from './components/WhatsAppButton';
import { CalendarSection } from './components/CalendarSection';
import { CoursePricing } from './components/CoursePricing';
import { HeroSection } from './components/HeroSection';
import { AboutUsPage } from './components/AboutUsPage';
import { FAQAccordion } from './components/FAQAccordion';

type AppPages = 'languages' | 'driving' | 'calendar' | 'about' | 'contact';

export default function App() {
  const [currentLanguage, setCurrentLanguage] = useState<Language>('fr');
  const [currentPage, setCurrentPage] = useState<AppPages>('languages');
  const [scrolled, setScrolled] = useState(false);
  const [localTime, setLocalTime] = useState<string>('');
  
  // Mobile responsive navigation state
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  // Fullscreen mode state
  const [isFullscreen, setIsFullscreen] = useState(false);

  useEffect(() => {
    const handleFullscreenChange = () => {
      setIsFullscreen(!!document.fullscreenElement);
    };
    document.addEventListener('fullscreenchange', handleFullscreenChange);
    return () => document.removeEventListener('fullscreenchange', handleFullscreenChange);
  }, []);

  const toggleFullscreen = () => {
    if (!document.fullscreenElement) {
      document.documentElement.requestFullscreen().catch(() => {});
    } else {
      if (document.exitFullscreen) {
        document.exitFullscreen().catch(() => {});
      }
    }
  };

  // German Pathway tool states
  const [selectedPathway, setSelectedPathway] = useState<'study' | 'nurse' | 'aupair' | 'spouse'>('study');

  // Traffic Quiz States
  const [currentQuizIndex, setCurrentQuizIndex] = useState(0);
  const [selectedQuizAnswer, setSelectedQuizAnswer] = useState<number | null>(null);
  const [quizScore, setQuizScore] = useState(0);
  const [quizCompleted, setQuizCompleted] = useState(false);

  // Real-time admission/calculation form states
  const [calcName, setCalcName] = useState('');
  const [calcPhone, setCalcPhone] = useState('');
  const [calcService, setCalcService] = useState<'languages_level' | 'languages_prep' | 'driving_b' | 'driving_a' | 'driving_c_d' | 'other_english'>('languages_level');
  const [calcLangLevel, setCalcLangLevel] = useState('B1');
  const [calcRegistered, setCalcRegistered] = useState(false);

  // Dynamic system clock monitoring
  useEffect(() => {
    const updateTime = () => {
      const now = new Date();
      setLocalTime(now.toLocaleTimeString(currentLanguage === 'fr' ? 'fr-FR' : 'en-US', {
        hour: '2-digit',
        minute: '2-digit',
        second: '2-digit',
        hour12: false
      }));
    };
    updateTime();
    const interval = setInterval(updateTime, 1000);
    return () => clearInterval(interval);
  }, [currentLanguage]);

  // Handle page scrolling header transitions
  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 80) {
        setScrolled(true);
      } else {
        setScrolled(false);
      }
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const toggleLanguage = () => {
    setCurrentLanguage(prev => (prev === 'fr' ? 'en' : 'fr'));
  };

  const t = translations[currentLanguage];

  // Callback to handle clicks on hero categories
  const handleHeroNavigation = (sectionId: 'languages' | 'driving' | 'register') => {
    if (sectionId === 'languages') {
      setCurrentPage('languages');
    } else if (sectionId === 'driving') {
      setCurrentPage('driving');
    } else if (sectionId === 'register') {
      setCurrentPage('contact');
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  // Quick navigation helpers
  const navigateToPage = (pageName: AppPages) => {
    setCurrentPage(pageName);
    setIsMobileMenuOpen(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  // -------------------------------------------------------------
  // Quiz Content for Driving School Interactive Section
  // -------------------------------------------------------------
  const quizQuestions = [
    {
      qFr: "Dans un rond-point à Yaoundé sans panneau d'indication spécifique, quelle est la règle de priorité ?",
      qEn: "In a roundabout in Yaounde without specific traffic signs, what is the right-of-way rule?",
      optionsFr: [
        "Priorité absolue à droite (le conducteur qui s'engage)",
        "Priorité absolue à gauche (le conducteur déjà inséré dans l'anneau)",
        "Premier arrivé, premier servi"
      ],
      optionsEn: [
        "Absolute priority on the right (entering vehicles)",
        "Absolute priority on the left (vehicles already in the ring)",
        "First-come, first-served basis"
      ],
      correctIndex: 1,
      explainFr: "La Convention nationale camerounaise et le code de la route prescrivent la priorité au véhicule déjà engagé dans le rond-point (priorité à gauche).",
      explainEn: "National Cameroon traffic code prescribes right-of-way to vehicles already inside the traffic circle (left-side priority)."
    },
    {
      qFr: "Qu'indique une ligne continue de couleur blanche tracée sur la chaussée ?",
      qEn: "What does a solid continuous white line drawn across the road indicate?",
      optionsFr: [
        "Interdiction absolue de franchir ou de chevaucher la ligne pour dépasser.",
        "Autorisation de dépassement rapide si la visibilité le permet.",
        "Simple guide pour séparer les voies de taxis."
      ],
      optionsEn: [
        "Absolute prohibition to cross or straddle the line to overtake vehicles.",
        "Permission to quickly overtake if road visibility feels clear.",
        "Simple visual guide to divide urban transit taxi lanes."
      ],
      correctIndex: 0,
      explainFr: "La ligne blanche continue équivaut à un mur infranchissable. La chevaucher est une infraction grave passible d'amende.",
      explainEn: "A solid white line behaves like an impassable wall. Straddling it incurs heavy legal traffic penalties."
    },
    {
      qFr: "En conduite défensive, quelle distance de sécurité minimale devez-vous préserver avec le véhicule devant vous ?",
      qEn: "In tactical defensive driving, what is the minimum safe distance to keep from the vehicle ahead of you?",
      optionsFr: [
        "Moins de 5 mètres pour éviter les dépassements fantaisistes par la droite.",
        "La règle des 2 secondes (environ la distance parcourue en deux secondes).",
        "Aucune distance réglementaire n'est exigée en agglomération camerounaise."
      ],
      optionsEn: [
        "Under 5 meters to prevent fast motorcycle cut-ins.",
        "The 2-second rule (distance traveled in 2 seconds at current velocity).",
        "No structured safe distance is mandatory in Cameroon urban locations."
      ],
      correctIndex: 1,
      explainFr: "La règle des 2 secondes permet de réagir à temps en cas de freinage brusque du véhicule de devant, même sur chaussée glissante.",
      explainEn: "The 2-second interval guarantees sufficient braking time to stop in emergency maneuvers."
    }
  ];

  const handleQuizAnswer = (idx: number) => {
    if (selectedQuizAnswer !== null) return; // Prevent double clicks
    setSelectedQuizAnswer(idx);
    if (idx === quizQuestions[currentQuizIndex].correctIndex) {
      setQuizScore(prev => prev + 1);
    }
  };

  const handleNextQuiz = () => {
    setSelectedQuizAnswer(null);
    if (currentQuizIndex < quizQuestions.length - 1) {
      setCurrentQuizIndex(prev => prev + 1);
    } else {
      setQuizCompleted(true);
    }
  };

  const handleRestartQuiz = () => {
    setCurrentQuizIndex(0);
    setSelectedQuizAnswer(null);
    setQuizScore(0);
    setQuizCompleted(false);
  };

  // -------------------------------------------------------------
  // Tuition & Enrollment Interactive Calculation Logic
  // -------------------------------------------------------------
  const calculateTuitionAndDetails = () => {
    let basePrice = 0;
    let serviceLabelFr = '';
    let serviceLabelEn = '';
    
    switch (calcService) {
      case 'languages_level':
        basePrice = 110000;
        serviceLabelFr = `Cours d'Allemand Régulier - Niveau ${calcLangLevel}`;
        serviceLabelEn = `Standard German Courses - Level ${calcLangLevel}`;
        break;
      case 'languages_prep':
        basePrice = 50000;
        serviceLabelFr = "Préparation intensive aux Examens (Goethe/ÖSD/telc)";
        serviceLabelEn = "Intensive Official Exam preparatory course";
        break;
      case 'driving_b':
        basePrice = 150000;
        serviceLabelFr = "Formation Auto-École Permis B (30 Jours)";
        serviceLabelEn = "Elite Driving Academy - License Category B (30 Days)";
        break;
      case 'driving_a':
        basePrice = 50000;
        serviceLabelFr = "Formation Auto-École Permis A (Moto)";
        serviceLabelEn = "Elite Driving Academy - License Category A (Motorcycle)";
        break;
      case 'driving_c_d':
        basePrice = 250000;
        serviceLabelFr = "Formation Spéciale Heavy-Rig - Permis C/D";
        serviceLabelEn = "Heavy Duty Rig Training - Category C/D";
        break;
      case 'other_english':
        basePrice = 90000;
        serviceLabelFr = "Pôle Professionnel - Cours d'Anglais / Français";
        serviceLabelEn = "Vocational Center - Professional English / French";
        break;
    }

    const discountValue = basePrice * 0.05; // 5% website promo
    const finalPrice = basePrice - discountValue;

    return {
      basePrice,
      discountValue,
      finalPrice,
      serviceLabel: currentLanguage === 'fr' ? serviceLabelFr : serviceLabelEn
    };
  };

  const calcDetails = calculateTuitionAndDetails();

  const handleAdmissionSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!calcName || !calcPhone) {
      alert(currentLanguage === 'fr' ? "Veuillez renseigner votre nom et WhatsApp." : "Please enter your name and WhatsApp.");
      return;
    }
    setCalcRegistered(true);
  };

  // Send calculated invoice via WhatsApp
  const handleWhatsAppInvoiceSend = () => {
    const textFr = `Bonjour Grüss Gott ! Je viens de simuler ma pré-inscription en ligne avec discount :
- Nom : ${calcName}
- WhatsApp : ${calcPhone}
- Service choisi : ${calcDetails.serviceLabel}
- Montant Net : ${calcDetails.finalPrice.toLocaleString()} FCFA (Réduction de 5% incluse !)
Je souhaite confirmer mon rendez-vous d'admission à Biyem-Assi.`;

    const textEn = `Hello Grüss Gott ! I completed my online simulated pre-registration on your official web:
- Name: ${calcName}
- WhatsApp: ${calcPhone}
- Chosen Service: ${calcDetails.serviceLabel}
- Net Amount: ${calcDetails.finalPrice.toLocaleString()} FCFA (5% discount included!)
I wish to book my physical admission appointment at Yaounde campus.`;

    const message = currentLanguage === 'fr' ? textFr : textEn;
    window.open(`https://wa.me/237696536805?text=${encodeURIComponent(message)}`, '_blank');
  };

  return (
    <div className="min-h-screen bg-slate-50/50 font-sans text-neutral-800 antialiased overflow-x-hidden selection:bg-brand-maroon-700 selection:text-white">
      
      {/* Top Professional Notice Ribbon */}
      <div className="bg-[#4a0011] border-b border-brand-maroon-800/40 text-brand-maroon-50 text-[11px] font-mono py-2 px-4 flex justify-between items-center z-50 relative">
        <div className="flex items-center gap-4 divide-x divide-brand-maroon-700/60">
          <div className="flex items-center gap-1">
            <span className="w-2.5 h-2.5 rounded-full bg-emerald-400 animate-pulse" />
            <span className="font-bold tracking-tight">Yaoundé Biyem-Assi Campus</span>
          </div>
          <div className="pl-4 flex items-center gap-2">
            <Clock className="w-3.5 h-3.5 text-brand-gold animate-spin-slow" />
            <span>07:30 - 18:30 | +237 696-536-805</span>
          </div>
        </div>
        <div className="hidden md:flex items-center gap-2">
          <span className="text-brand-gold font-bold uppercase tracking-wider">
            {currentLanguage === 'fr' ? 'Établissement Agréé MINEFOP • Yaoundé' : 'MINEFOP Accredited Institution • Yaounde'}
          </span>
          <span>•</span>
          <span>{currentLanguage === 'fr' ? 'Lun - Sam' : 'Mon - Sat'}</span>
        </div>
      </div>

      {/* Main Premium Floating Header */}
      <header className={`sticky top-0 z-40 transition-all duration-300 ${
        scrolled 
          ? 'bg-white/95 backdrop-blur-md shadow-md py-3 border-b border-neutral-100' 
          : 'bg-white/80 py-4 shadow-sm'
      }`}>
        <div className="max-w-7xl mx-auto px-4 md:px-8 flex items-center justify-between">
          <div className="cursor-pointer" onClick={() => navigateToPage('languages')}>
            <Logo />
          </div>

          {/* Desktop Navigation - REAL Virtual Tab routing (NO ANCHORS) */}
          <nav className="hidden lg:flex items-center gap-6 text-[11px] uppercase font-mono tracking-wider font-extrabold" id="desktop-routing-navbar">
            <button 
              onClick={() => navigateToPage('languages')}
              className={`hover:text-brand-maroon-700 transition-all cursor-pointer pb-1 ${currentPage === 'languages' ? 'text-brand-maroon-800 border-b-2 border-brand-maroon-700 pb-0.5 font-black' : 'text-neutral-500'}`}
            >
              {t.navLanguage}
            </button>
            <button 
              onClick={() => navigateToPage('driving')}
              className={`hover:text-brand-maroon-700 transition-all cursor-pointer pb-1 ${currentPage === 'driving' ? 'text-brand-maroon-800 border-b-2 border-brand-maroon-700 pb-0.5 font-black' : 'text-neutral-500'}`}
            >
              {t.navDriving}
            </button>
            <button 
              onClick={() => navigateToPage('calendar')}
              className={`hover:text-brand-maroon-700 transition-all cursor-pointer pb-1 ${currentPage === 'calendar' ? 'text-brand-maroon-800 border-b-2 border-brand-maroon-700 pb-0.5 font-black' : 'text-neutral-500'}`}
            >
              {t.navCalendar}
            </button>
            <button 
              onClick={() => navigateToPage('about')}
              className={`hover:text-brand-maroon-700 transition-all cursor-pointer pb-1 ${currentPage === 'about' ? 'text-brand-maroon-800 border-b-2 border-brand-maroon-700 pb-0.5 font-black' : 'text-neutral-500'}`}
            >
              {t.navAbout}
            </button>
            <button 
              onClick={() => navigateToPage('contact')}
              className={`hover:text-brand-maroon-700 transition-all cursor-pointer pb-1 ${currentPage === 'contact' ? 'text-brand-maroon-800 border-b-2 border-brand-maroon-700 pb-0.5 font-black' : 'text-neutral-500'}`}
            >
              {t.navContact}
            </button>
          </nav>

          {/* Controls Box */}
          <div className="flex items-center gap-2">

            {/* Language Switcher in Header */}
            <button
              onClick={toggleLanguage}
              className="flex items-center gap-1.5 px-3 py-2 text-xs font-mono font-bold uppercase rounded-full bg-neutral-100 hover:bg-neutral-200 text-neutral-800 transition-all cursor-pointer border border-neutral-200 shadow-sm hover:shadow"
              title={currentLanguage === 'fr' ? 'Switch to English' : 'Passer en Français'}
            >
              <Globe className="w-3.5 h-3.5 text-brand-maroon-700" />
              <span className="text-[10.5px] font-bold">{currentLanguage === 'fr' ? 'EN' : 'FR'}</span>
            </button>

            {/* Fullscreen Mode Toggle Button */}
            <button
              onClick={toggleFullscreen}
              className="flex items-center gap-1.5 px-3 py-2 text-xs font-mono font-bold uppercase rounded-full bg-neutral-100 hover:bg-neutral-200 text-neutral-800 transition-all cursor-pointer border border-neutral-200 shadow-sm hover:shadow"
              title={isFullscreen ? (currentLanguage === 'fr' ? "Quitter le plein écran" : "Exit Fullscreen") : (currentLanguage === 'fr' ? "Passer en plein écran" : "Fullscreen Mode")}
            >
              {isFullscreen ? (
                <>
                  <Minimize className="w-3.5 h-3.5 text-brand-maroon-700" />
                  <span className="hidden sm:inline text-[10.5px] font-bold">{currentLanguage === 'fr' ? "Réduire" : "Exit"}</span>
                </>
              ) : (
                <>
                  <Maximize className="w-3.5 h-3.5 text-brand-maroon-700" />
                  <span className="hidden sm:inline text-[10.5px] font-bold">{currentLanguage === 'fr' ? "Plein Écran" : "Plein Écran"}</span>
                </>
              )}
            </button>

            {/* CTA Admission Button routing to Contact tab */}
            <button
              onClick={() => navigateToPage('contact')}
              className="px-4 py-2 text-xs font-display font-extrabold uppercase rounded-full bg-brand-maroon-800 hover:bg-brand-maroon-900 text-white shadow-md hover:shadow-lg transition-all tracking-wider flex items-center gap-1 cursor-pointer"
              id="btn-nav-primary-register"
            >
              <span>{currentLanguage === 'fr' ? "Admission" : "Apply"}</span>
              <ArrowRight className="w-3 h-3" />
            </button>

            {/* Mobile Burger Menu Button */}
            <button
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="lg:hidden p-2 rounded-xl border border-neutral-200 bg-white hover:bg-neutral-50 cursor-pointer"
              title="Toggle Menu"
            >
              <svg className="w-5 h-5 text-neutral-700" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                {isMobileMenuOpen ? (
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12" />
                ) : (
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h16M4 18h16" />
                )}
              </svg>
            </button>
          </div>
        </div>

        {/* Mobile Expandable Navbar Drawer */}
        <AnimatePresence>
          {isMobileMenuOpen && (
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: 'auto', opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              className="lg:hidden w-full bg-white border-t border-neutral-100 overflow-hidden text-left"
            >
              <div className="p-4 flex flex-col gap-3 text-sm font-mono uppercase font-bold tracking-wider">
                <button 
                  onClick={() => navigateToPage('languages')}
                  className={`py-2 px-3 rounded-lg text-left w-full cursor-pointer ${currentPage === 'languages' ? 'bg-brand-maroon-50 text-brand-maroon-800' : 'text-neutral-600'}`}
                >
                  {t.navLanguage}
                </button>
                <button 
                  onClick={() => navigateToPage('driving')}
                  className={`py-2 px-3 rounded-lg text-left w-full cursor-pointer ${currentPage === 'driving' ? 'bg-brand-maroon-50 text-brand-maroon-800' : 'text-neutral-600'}`}
                >
                  {t.navDriving}
                </button>
                <button 
                  onClick={() => navigateToPage('calendar')}
                  className={`py-2 px-3 rounded-lg text-left w-full cursor-pointer ${currentPage === 'calendar' ? 'bg-brand-maroon-50 text-brand-maroon-800' : 'text-neutral-600'}`}
                >
                  {t.navCalendar}
                </button>
                <button 
                  onClick={() => navigateToPage('about')}
                  className={`py-2 px-3 rounded-lg text-left w-full cursor-pointer ${currentPage === 'about' ? 'bg-brand-maroon-50 text-brand-maroon-800' : 'text-neutral-600'}`}
                >
                  {t.navAbout}
                </button>
                <button 
                  onClick={() => navigateToPage('contact')}
                  className={`py-2 px-3 rounded-lg text-left w-full cursor-pointer ${currentPage === 'contact' ? 'bg-brand-maroon-50 text-brand-maroon-800' : 'text-neutral-600'}`}
                >
                  {t.navContact}
                </button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </header>

      {/* Main Content Area dynamically routing via state with slide and fade animation */}
      <main className="w-full overflow-x-hidden">
        <AnimatePresence mode="wait">
          <motion.div
            key={currentPage}
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
            transition={{ duration: 0.25 }}
            className="w-full"
          >
            {/* Smooth fade and scale transition when user toggles between French and English */}
            <motion.div
              key={currentLanguage}
              initial={{ opacity: 0, scale: 0.98 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.98 }}
              transition={{ duration: 0.35, ease: [0.25, 1, 0.5, 1] }}
              className="w-full"
            >
            
            {/* -------------------------------------------------------------
                CURRENT PAGE: LANGUAGES (LINGUISTICS EXCELLENCE POLE)
                ------------------------------------------------------------- */}
            {currentPage === 'languages' && (
              <div className="w-full space-y-16 md:space-y-24">
                {/* HERO BANNER SECTION (FULL SCREEN CINEMATIC BANNER) */}
                <HeroSection currentLanguage={currentLanguage} onNavigateSection={handleHeroNavigation} />

                {/* CONTENT SECTIONS WRAPPER */}
                <div className="max-w-7xl mx-auto px-4 md:px-8 space-y-20 md:space-y-24 pb-12">
                  {/* LES RENTRÉES DE NIVEAU (Course catalog table with fees) */}
                <CoursePricing 
                  currentLanguage={currentLanguage} 
                  onOpenRegWithService={(id) => {
                    const found = courseLevels.find(l => l.id === id);
                    if (found) {
                      setCalcService('languages_level');
                      setCalcLangLevel(found.name);
                    } else if (id === 'prepa_exam') {
                      setCalcService('languages_prep');
                    }
                    navigateToPage('contact');
                  }} 
                />

                {/* TIMETABLE INTRO WITH THE FOUR CORE EXAMINATION TILES */}
                <div className="bg-white rounded-3xl p-6 md:p-8 border border-neutral-100 shadow-sm space-y-6">
                  <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b pb-4 border-neutral-100">
                    <div className="text-left">
                      <span className="text-[10px] uppercase font-mono tracking-widest text-[#1E3A8A] font-bold">
                        {currentLanguage === 'fr' ? 'CALENDRIER DES CERTIFICATIONS' : 'EXAMINATIONS SCHEDULE'}
                      </span>
                      <h4 className="text-xl font-display font-black text-neutral-800 mt-1">
                        {t.examSessionTitle}
                      </h4>
                      <p className="text-xs text-neutral-500">{t.examSessionSubtitle}</p>
                    </div>

                    <button
                      onClick={() => navigateToPage('calendar')}
                      className="text-xs font-mono font-bold text-brand-maroon-700 hover:text-brand-maroon-900 flex items-center gap-1 underline cursor-pointer"
                    >
                      <span>{currentLanguage === 'fr' ? 'Voir sur le planificateur visuel' : 'View on visual planner'}</span>
                      <ChevronRight className="w-3.5 h-3.5" />
                    </button>
                  </div>

                  {/* Scheduled exams grid representation */}
                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
                    {examSessions.map((session) => {
                      const isLowSpots = session.spotsLeft <= 5;
                      return (
                        <div
                          key={session.id}
                          className="p-5 rounded-2xl border border-neutral-100 bg-neutral-50/50 hover:bg-neutral-50 transition-all flex flex-col justify-between space-y-4 group"
                        >
                          <div className="space-y-2 text-left">
                            <span className="text-xs font-bold font-mono px-2.5 py-0.5 bg-blue-100/80 text-blue-800 rounded-full">
                              🏢 {session.type} Official
                            </span>
                            
                            <div className="pt-2">
                              <span className="text-[10px] text-neutral-400 block uppercase font-mono tracking-wider">
                                {t.examDate}
                              </span>
                              <span className="font-display font-bold text-neutral-800">{session.date}</span>
                            </div>
                            
                            <div>
                              <span className="text-[10px] text-neutral-400 block uppercase font-mono tracking-wider">
                                {t.examDeadline}
                              </span>
                              <span className="text-xs font-medium text-amber-700 font-mono">
                                ⏳ {session.registrationDeadline}
                              </span>
                            </div>
                          </div>

                          <div className="pt-3 border-t border-neutral-200/50 flex flex-col gap-2">
                            <div className="flex justify-between text-[11px] font-mono">
                              <span className="text-neutral-400">Tuition/Frais:</span>
                              <span className="font-bold text-neutral-700">{session.price}</span>
                            </div>

                            <div className="flex justify-between items-center text-[10px] font-mono mt-1">
                              <span className="text-neutral-400">Status:</span>
                              <span className={`font-bold ${isLowSpots ? 'text-rose-600 animate-pulse' : 'text-emerald-600'}`}>
                                {session.spotsLeft} {t.spotsLeftText}
                              </span>
                            </div>

                            <button
                              onClick={() => {
                                setCalcService('languages_prep');
                                navigateToPage('contact');
                              }}
                              className="w-full mt-2 py-2 bg-neutral-900 group-hover:bg-brand-maroon-800 text-white text-xs font-mono font-bold rounded-lg transition-colors cursor-pointer"
                            >
                              {t.examRegisterBtn}
                            </button>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </div>

                {/* LINGUISTIC CAPTIVATING SECTION: GERMAN GOAL & VISA PATHWAY SELECTOR */}
                <div className="bg-gradient-to-br from-neutral-900 to-neutral-950 p-6 md:p-12 rounded-3xl text-white border border-white/10 shadow-xl overflow-hidden relative text-left">
                  <div className="absolute top-0 right-0 w-[40%] aspect-square rounded-full bg-brand-gold/15 blur-[100px] pointer-events-none" />
                  
                  <div className="max-w-2xl space-y-4">
                    <span className="px-3 py-1 bg-brand-gold text-white text-[9px] uppercase font-mono tracking-widest font-extrabold rounded-full">
                      🇩🇪 {currentLanguage === 'fr' ? 'GUIDE DE VISA DIRECT' : 'EMBASSY COMPASS'}
                    </span>
                    <h3 className="text-2xl md:text-3xl font-display font-black tracking-tight leading-tight">
                      {currentLanguage === 'fr' 
                        ? 'Trouvez votre parcours de réussite en Allemagne' 
                        : 'Discover Your German Study & Working Pathway'}
                    </h3>
                    <p className="text-xs md:text-sm text-neutral-400 font-sans leading-relaxed">
                      {currentLanguage === 'fr'
                        ? 'Quels certificats officiels de langue l’Ambassade d’Allemagne exige-t-elle pour votre cas spécifique ? Sélectionnez votre objectif personnel d’émigration :'
                        : 'Which official linguistic certificates does the German consulate request for your particular background? Choose your migration category below:'}
                    </p>
                  </div>

                  {/* Pathway Buttons Grid */}
                  <div className="grid grid-cols-2 md:grid-cols-4 gap-2.5 mt-8">
                    {[
                      { id: 'study', icon: GraduationCap, labelFr: 'Université / Étudiant', labelEn: 'University Admission' },
                      { id: 'nurse', icon: HeartPulse, labelFr: 'Recrutement Infirmier', labelEn: 'Nursing & Healthcare' },
                      { id: 'aupair', icon: Users, labelFr: 'Échange Au Pair', labelEn: 'Au Pair Exchange' },
                      { id: 'spouse', icon: Home, labelFr: 'Regroupement Familial', labelEn: 'Spouse Reunion' }
                    ].map((item) => {
                      const Icon = item.icon;
                      const isActive = selectedPathway === item.id;
                      return (
                        <button
                          key={item.id}
                          onClick={() => setSelectedPathway(item.id as any)}
                          className={`p-4 rounded-xl border font-display text-xs font-bold transition-all flex flex-col items-center justify-center gap-2.5 cursor-pointer text-center ${
                            isActive
                              ? 'bg-brand-maroon-800 border-brand-maroon-700 text-white shadow'
                              : 'bg-white/5 border-white/15 text-neutral-300 hover:bg-white/10'
                          }`}
                        >
                          <Icon className={`w-5 h-5 ${isActive ? 'text-brand-gold' : 'text-neutral-400'}`} />
                          <span className="text-[11px] font-sans">{currentLanguage === 'fr' ? item.labelFr : item.labelEn}</span>
                        </button>
                      );
                    })}
                  </div>

                  {/* Dynamic description of custom pathway requirements */}
                  <div className="mt-8 p-6 bg-white/5 border border-white/10 rounded-2xl">
                    {selectedPathway === 'study' && (
                      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                        <div className="md:col-span-2 space-y-3">
                          <h4 className="font-display font-bold text-lg text-brand-gold">🎓 Rentrée Académique Universitaire / Academic Admission</h4>
                          <p className="text-xs text-neutral-300 leading-relaxed font-sans">
                            {currentLanguage === 'fr'
                              ? "Pour étudier en République Fédérale, le niveau linguistique B2 (Goethe ou ÖSD) est vivement conseillé pour décrocher le visa étudiant et l'accès direct aux universités. L’ouverture d’un compte bloqué allemand (Sperrkonto) de 11.208 € est obligatoire au Cameroun en complément de vos certificats de langue d'allemand."
                              : "To matriculate at a German institution, a B2 level CEFR (Goethe or ÖSD certificate) is strongly recommended to easily obtain your student visa. An official German blocked account (Sperrkonto) containing 11,208 € is mandatory at Yaounde Embassy in addition to verified language slips."}
                          </p>
                        </div>
                        <div className="bg-white/[2%] border border-white/5 rounded-xl p-4 flex flex-col justify-between">
                          <div className="text-xs space-y-1.5 font-mono">
                            <div className="flex justify-between border-b border-white/5 pb-1"><span className="text-neutral-400">Niveau visé :</span><span className="font-bold text-emerald-400">B2 Certifié</span></div>
                            <div className="flex justify-between border-b border-white/5 pb-1"><span className="text-neutral-400">Préparation :</span><span className="font-bold text-white">8 à 10 mois</span></div>
                            <div className="flex justify-between"><span className="text-neutral-400">Goethe requis :</span><span className="font-bold text-brand-gold">Oui (B2)</span></div>
                          </div>
                          <button onClick={() => navigateToPage('contact')} className="mt-3 w-full py-1.5 bg-brand-gold text-white text-[10px] font-mono font-black uppercase rounded hover:bg-brand-gold-hover transition-colors">
                            {currentLanguage === 'fr' ? 'Demander Devis' : 'Get Cost Sheet'}
                          </button>
                        </div>
                      </div>
                    )}

                    {selectedPathway === 'nurse' && (
                      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                        <div className="md:col-span-2 space-y-3">
                          <h4 className="font-display font-bold text-lg text-emerald-400">🩺 Contrats de Travail Immédiats d'Infirmiers / Medical Contracts</h4>
                          <p className="text-xs text-neutral-300 leading-relaxed font-sans">
                            {currentLanguage === 'fr'
                              ? "Les cliniques allemandes recrutent activement à Yaoundé. L'Ambassade octroie des visas de travail aux infirmiers diplômés d'État détenteurs du niveau B2 (ou B1 avec engagement d'apprentissage). Votre contrat d'intégration d'un employeur allemand parrainé remplace le besoin de compte bloqué."
                              : "German clinics are actively hiring in Cameroon. The embassy issues work visas to state-registered nurses possessing B2 metrics (or B1 with commitment clauses). A verified contract from an executive German clinic supersedes the need for a blocked account."}
                          </p>
                        </div>
                        <div className="bg-white/[2%] border border-white/5 rounded-xl p-4 flex flex-col justify-between">
                          <div className="text-xs space-y-1.5 font-mono">
                            <div className="flex justify-between border-b border-white/5 pb-1"><span className="text-neutral-400">Niveau requis :</span><span className="font-bold text-emerald-400">B1 / B2 CERT</span></div>
                            <div className="flex justify-between border-b border-white/5 pb-1"><span className="text-neutral-400">Compte bloqué :</span><span className="font-bold text-rose-400">Exempté (0 €)</span></div>
                            <div className="flex justify-between"><span className="text-neutral-400">Placement :</span><span className="font-bold text-white">Pris en charge</span></div>
                          </div>
                          <button onClick={() => navigateToPage('contact')} className="mt-3 w-full py-1.5 bg-brand-gold text-white text-[10px] font-mono font-black uppercase rounded hover:bg-brand-gold-hover transition-colors">
                            {currentLanguage === 'fr' ? 'S\'inscrire' : 'Register Now'}
                          </button>
                        </div>
                      </div>
                    )}

                    {selectedPathway === 'aupair' && (
                      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                        <div className="md:col-span-2 space-y-3">
                          <h4 className="font-display font-bold text-lg text-indigo-400">👶 Service civique & Programme Au Pair / Youth Exchange</h4>
                          <p className="text-xs text-neutral-300 leading-relaxed font-sans">
                            {currentLanguage === 'fr'
                              ? "Le format Au Pair est l'un des accès les plus rapides et abordables pour l'Europe (limité à 26 ans). L'obtention d'un certificat officiel de niveau A1 (Goethe-Zertifikat A1) est le seul prérequis légal linguistique. La famille d'accueil en Allemagne garantit votre logement et argent de poche."
                              : "Au Pair placement matches the quickest and cheapest pathway to travel to Europe (restricted up to age 26). Obtaining an official A1 certificate (Goethe-Zertifikat A1) is the sole statutory linguistic milestone. The host family in Germany guarantees boarding and monthly allowance."}
                          </p>
                        </div>
                        <div className="bg-white/[2%] border border-white/5 rounded-xl p-4 flex flex-col justify-between">
                          <div className="text-xs space-y-1.5 font-mono">
                            <div className="flex justify-between border-b border-white/5 pb-1"><span className="text-neutral-400">Niveau visé :</span><span className="font-bold text-emerald-400">A1 Allemand</span></div>
                            <div className="flex justify-between border-b border-white/5 pb-1"><span className="text-neutral-400">Durée d'étude :</span><span className="font-bold text-white">8 semaines</span></div>
                            <div className="flex justify-between"><span className="text-neutral-400">Coût Rentrée :</span><span className="font-bold text-brand-gold">110.000 FCFA</span></div>
                          </div>
                          <button onClick={() => navigateToPage('contact')} className="mt-3 w-full py-1.5 bg-brand-gold text-white text-[10px] font-mono font-black uppercase rounded hover:bg-brand-gold-hover transition-colors">
                            {currentLanguage === 'fr' ? 'Démarrer Niveau A1' : 'Begin A1 Level'}
                          </button>
                        </div>
                      </div>
                    )}

                    {selectedPathway === 'spouse' && (
                      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                        <div className="md:col-span-2 space-y-3">
                          <h4 className="font-display font-bold text-lg text-rose-400">🏡 Regroupement Familial Epoux(se) / Spouse Visa Integration</h4>
                          <p className="text-xs text-neutral-300 leading-relaxed font-sans">
                            {currentLanguage === 'fr'
                              ? "Pour rejoindre légalement votre conjoint établi en Allemagne, la loi sur le séjour impose au conjoint d'obtenir avant le départ de Yaoundé sa certification officielle élémentaire Goethe A1. Cela prouve votre capacité à vous orienter dès votre atterrissage."
                              : "To legally join your spouse residing in Germany, standard residency statutes mandate that you secure an official Goethe A1 certificate prior to departure. This verifies your capacity to perform basic interactions upon entry."}
                          </p>
                        </div>
                        <div className="bg-white/[2%] border border-white/5 rounded-xl p-4 flex flex-col justify-between">
                          <div className="text-xs space-y-1.5 font-mono">
                            <div className="flex justify-between border-b border-white/5 pb-1"><span className="text-neutral-400">Requis Allemand :</span><span className="font-bold text-emerald-400">A1 de Base</span></div>
                            <div className="flex justify-between border-b border-white/5 pb-1"><span className="text-neutral-400">Vitesse :</span><span className="font-bold text-white">8 semaines</span></div>
                            <div className="flex justify-between"><span className="text-neutral-400">Examen Goethe :</span><span className="font-bold text-brand-gold">Obligatoire</span></div>
                          </div>
                          <button onClick={() => navigateToPage('contact')} className="mt-3 w-full py-1.5 bg-brand-gold text-white text-[10px] font-mono font-black uppercase rounded hover:bg-brand-gold-hover transition-colors">
                            {currentLanguage === 'fr' ? 'Planifier Cours' : 'Schedule Lessons'}
                          </button>
                        </div>
                      </div>
                    )}
                  </div>
                </div>
              </div>
            </div>
            )}

            {/* -------------------------------------------------------------
                CURRENT PAGE: DRIVING (AUTO-ECOLE GRUSS GOTT)
                ------------------------------------------------------------- */}
            {currentPage === 'driving' && (
              <div className="max-w-7xl mx-auto px-4 md:px-8 py-8 md:py-12 space-y-20 md:space-y-24">
                {/* AUTO-ÉCOLE HERO SHOWCASE */}
                <div className="bg-gradient-to-br from-[#800020] to-[#2B000C] text-white rounded-3xl p-6 md:p-12 border border-white/10 shadow-xl overflow-hidden relative text-left">
                  {/* Glowing tire trace SVG graphic overlay */}
                  <div className="absolute right-[-10%] bottom-[-10%] opacity-15 pointer-events-none transform rotate-12 scale-150">
                    <svg width="300" height="300" fill="currentColor" viewBox="0 0 100 100">
                      <circle cx="50" cy="50" r="40" stroke="white" strokeWidth="2" strokeDasharray="3,3" fill="none" />
                      <circle cx="50" cy="50" r="30" stroke="white" strokeWidth="1" fill="none" />
                    </svg>
                  </div>

                  <div className="max-w-3xl space-y-6 relative z-10">
                    <span className="px-3 py-1 bg-brand-gold text-white text-[10px] uppercase font-mono tracking-widest font-extrabold rounded-full">
                      🔥 PROMESSE DE SÉCURITÉ ROUTIÈRE ET RAPIDITÉ
                    </span>
                    <h3 className="text-3xl md:text-5xl font-display font-black tracking-tight leading-tight">
                      {t.drivingTagline}
                    </h3>
                    <p className="text-xs md:text-sm text-neutral-300 leading-relaxed max-w-xl">
                      {currentLanguage === 'fr'
                        ? "Nul besoin de traîner sur des mois. Notre méthode d'apprentissage d'élite face à l'Hôtel Prestige à Yaoundé vous prépare à l'écrit et à la pratique de la route en 30 Jours flat avec assurance et sérénité avec des véhicules neufs de formation."
                        : "No need to drag for months. Our proven intensive school program in Yaounde is structured to secure the official license on your first trial using dual-control Toyota vehicles and high-tech code simulator rooms."}
                    </p>

                    <div className="pt-4 flex flex-wrap gap-4">
                      <button
                        onClick={() => {
                          setCalcService('driving_b');
                          navigateToPage('contact');
                        }}
                        className="px-6 py-3 bg-brand-gold hover:bg-brand-gold-hover text-white rounded-xl font-display font-bold text-xs uppercase tracking-wider transition-all cursor-pointer shadow-md"
                      >
                        {t.navRegister}
                      </button>
                      <button
                        onClick={() => navigateToPage('contact')}
                        className="px-6 py-3 bg-white/10 hover:bg-white/20 text-white border border-white/20 rounded-xl font-display font-bold text-xs uppercase tracking-wider transition-all cursor-pointer"
                      >
                        {t.drivingContactQuote}
                      </button>
                    </div>
                  </div>
                </div>

                {/* DRIVING SERVICES AND SPLIT COLUMNS (CAPTIVATING GRID) */}
                <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                  {/* Column 1: Services Principaux */}
                  <div className="p-6 md:p-8 bg-white border border-neutral-100 rounded-2xl hover:shadow-md transition-all text-left space-y-4">
                    <div className="flex items-center gap-2 border-b pb-3">
                      <span className="w-8 h-8 rounded-lg bg-emerald-50 text-emerald-600 flex items-center justify-center font-bold">I</span>
                      <h4 className="font-display font-bold text-lg text-neutral-800">
                        {t.drivingMainServices}
                      </h4>
                    </div>

                    <ul className="space-y-3 text-xs text-neutral-600 font-sans">
                      <li className="flex items-start gap-2.5">
                        <Check className="w-4 h-4 text-emerald-500 mt-0.5 shrink-0" />
                        <div>
                          <p className="font-semibold text-neutral-800">{t.drivingLevelB}</p>
                          <p className="text-[10.5px] text-neutral-400">Pour véhicules de tourisme légers et de livraison</p>
                        </div>
                      </li>
                      <li className="flex items-start gap-2.5">
                        <Check className="w-4 h-4 text-emerald-500 mt-0.5 shrink-0" />
                        <div>
                          <p className="font-semibold text-neutral-800">{t.drivingLevelA}</p>
                          <p className="text-[10.5px] text-neutral-400">Motos et engins deux-roues de toutes cylindrées</p>
                        </div>
                      </li>
                      <li className="flex items-start gap-2.5">
                        <Check className="w-4 h-4 text-emerald-500 mt-0.5 shrink-0" />
                        <div>
                          <p className="font-semibold text-neutral-800">{t.drivingLevelC} & {t.drivingLevelD}</p>
                          <p className="text-[10.5px] text-neutral-400">Camions, bus lourd de transport professionnel routier</p>
                        </div>
                      </li>
                    </ul>
                  </div>

                  {/* Column 2: Options de Formation */}
                  <div className="p-6 md:p-8 bg-white border border-neutral-100 rounded-2xl hover:shadow-md transition-all text-left space-y-4">
                    <div className="flex items-center gap-2 border-b pb-3">
                      <span className="w-8 h-8 rounded-lg bg-blue-50 text-blue-600 flex items-center justify-center font-bold">II</span>
                      <h4 className="font-display font-bold text-lg text-neutral-800">
                        {t.drivingFormations}
                      </h4>
                    </div>

                    <ul className="space-y-3 text-xs text-neutral-600 font-sans">
                      <li className="flex items-start gap-2.5">
                        <Check className="w-4 h-4 text-blue-500 mt-0.5 shrink-0" />
                        <div>
                          <p className="font-semibold text-neutral-800">{t.drivingOptionNormal}</p>
                          <p className="text-[10.5px] text-neutral-400">Parcours classique en journée, code illimité en nos locaux</p>
                        </div>
                      </li>
                      <li className="flex items-start gap-2.5">
                        <Check className="w-4 h-4 text-blue-500 mt-0.5 shrink-0" />
                        <div>
                          <p className="font-semibold text-neutral-800">{t.drivingOptionMeasure}</p>
                          <p className="text-[10.5px] text-neutral-400">Choisissez vos créneaux d'heures de conduite de façon autonome</p>
                        </div>
                      </li>
                      <li className="flex items-start gap-2.5">
                        <Check className="w-4 h-4 text-blue-500 mt-0.5 shrink-0" />
                        <div>
                          <p className="font-semibold text-neutral-800">{t.drivingOptionAdapted}</p>
                          <p className="text-[10.5px] text-neutral-400">Formule aube (6h00) ou week-ends pour cadres occupés</p>
                        </div>
                      </li>
                    </ul>
                  </div>

                  {/* Column 3: Services Complémentaires */}
                  <div className="p-6 md:p-8 bg-white border border-neutral-100 rounded-2xl hover:shadow-md transition-all text-left space-y-4">
                    <div className="flex items-center gap-2 border-b pb-3">
                      <span className="w-8 h-8 rounded-lg bg-brand-maroon-50 text-brand-maroon-700 flex items-center justify-center font-bold">III</span>
                      <h4 className="font-display font-bold text-lg text-neutral-800">
                        {t.drivingComplementary}
                      </h4>
                    </div>

                    <ul className="space-y-3 text-xs text-neutral-600 font-sans">
                      <li className="flex items-start gap-2.5">
                        <Check className="w-4 h-4 text-brand-maroon-700 mt-0.5 shrink-0" />
                        <div>
                          <p className="font-semibold text-neutral-800">{t.drivingExtraDefensive}</p>
                          <p className="text-[10.5px] text-neutral-400">Anticiper les risques, freinage d'urgence, gestion d'obstacles</p>
                        </div>
                      </li>
                      <li className="flex items-start gap-2.5">
                        <Check className="w-4 h-4 text-brand-maroon-700 mt-0.5 shrink-0" />
                        <div>
                          <p className="font-semibold text-neutral-800">{t.drivingExtraRecycling}</p>
                          <p className="text-[10.5px] text-neutral-400">Remise en confiance d'anciens conducteurs éloignés du volant</p>
                        </div>
                      </li>
                      <li className="flex items-start gap-2.5">
                        <Check className="w-4 h-4 text-brand-maroon-700 mt-0.5 shrink-0" />
                        <div>
                          <p className="font-semibold text-neutral-800">{t.drivingExtraSecurity}</p>
                          <p className="text-[10.5px] text-neutral-400">Audit de conformité routière pour les parcs d'entreprise</p>
                        </div>
                      </li>
                    </ul>
                  </div>
                </div>

                {/* CAPTIVATING DRIVING SCHOOL WIDGET: CAMEROON HIGHWAY CODE QUIZ GAME */}
                <div className="bg-white rounded-3xl p-6 md:p-12 border border-neutral-100 shadow-xl max-w-4xl mx-auto text-left space-y-8">
                  <div className="border-b border-neutral-100 pb-5">
                    <span className="text-[10px] text-brand-gold uppercase font-mono font-bold tracking-widest block">
                      🚦 EXERCICE DE THÉORIE INTERACTIF
                    </span>
                    <h4 className="text-xl md:text-2xl font-display font-black text-neutral-800 mt-1">
                      {currentLanguage === 'fr' 
                        ? "Testez votre connaissance du Code de la Route Camerounais" 
                        : "Test Your Cameroon Highway Code Knowledge Quickly"}
                    </h4>
                    <p className="text-xs text-neutral-500 font-sans mt-1">
                      {currentLanguage === 'fr'
                        ? "Nos candidats à Biyem-Assi s'entraînent quotidiennement sur simulateurs. Faites l'essai avec ces questions types de l'examen officiel :"
                        : "Active students practice on our simulator screens every morning. Try your hand at these sample evaluation questions:"}
                    </p>
                  </div>

                  {!quizCompleted ? (
                    <div className="space-y-6">
                      {/* Progress Bar */}
                      <div className="w-full bg-neutral-100 h-1.5 rounded-full overflow-hidden">
                        <div 
                          className="bg-[#800020] h-full transition-all duration-300"
                          style={{ width: `${((currentQuizIndex + 1) / quizQuestions.length) * 100}%` }}
                        />
                      </div>

                      <div className="space-y-4">
                        <div className="flex justify-between text-xs font-mono font-bold text-neutral-400">
                          <span>QUESTION {currentQuizIndex + 1} OF {quizQuestions.length}</span>
                          <span>SCORE: {quizScore} / {quizQuestions.length}</span>
                        </div>

                        <h5 className="font-display font-bold text-base text-neutral-900 leading-snug">
                          {currentLanguage === 'fr' 
                            ? quizQuestions[currentQuizIndex].qFr 
                            : quizQuestions[currentQuizIndex].qEn}
                        </h5>
                      </div>

                      {/* Options stack */}
                      <div className="space-y-3 pt-2">
                        {(currentLanguage === 'fr' ? quizQuestions[currentQuizIndex].optionsFr : quizQuestions[currentQuizIndex].optionsEn).map((option, key) => {
                          const isCorrectOption = key === quizQuestions[currentQuizIndex].correctIndex;
                          const wasSelected = selectedQuizAnswer === key;
                          const hasAnswered = selectedQuizAnswer !== null;

                          let btnStyle = 'border-neutral-150 bg-white hover:bg-neutral-50 hover:border-neutral-300 text-neutral-700';
                          if (hasAnswered) {
                            if (isCorrectOption) {
                              btnStyle = 'border-emerald-500 bg-emerald-50 text-emerald-900 font-bold';
                            } else if (wasSelected) {
                              btnStyle = 'border-rose-500 bg-rose-50 text-rose-900';
                            } else {
                              btnStyle = 'border-neutral-100 bg-neutral-50/50 text-neutral-400 line-through';
                            }
                          }

                          return (
                            <button
                              key={key}
                              disabled={hasAnswered}
                              onClick={() => handleQuizAnswer(key)}
                              className={`w-full p-4 rounded-xl border text-left text-xs md:text-sm transition-all focus:outline-none flex items-center justify-between cursor-pointer ${btnStyle}`}
                            >
                              <span>{option}</span>
                              {hasAnswered && isCorrectOption && <span className="text-emerald-600 font-mono text-xs">✔ CORRECT</span>}
                              {hasAnswered && wasSelected && !isCorrectOption && <span className="text-rose-600 font-mono text-xs">✖ FAUX</span>}
                            </button>
                          );
                        })}
                      </div>

                      {/* Explanation card reveals once answered */}
                      <AnimatePresence>
                        {selectedQuizAnswer !== null && (
                          <motion.div
                            initial={{ opacity: 0, y: 10 }}
                            animate={{ opacity: 1, y: 0 }}
                            className="p-4 bg-[#fdf2f4] border border-[#ebb1be] rounded-xl text-xs text-brand-maroon-900 leading-relaxed font-sans"
                          >
                            <p className="font-bold mb-1">💡 {currentLanguage === 'fr' ? "Le Conseil du Moniteur :" : "Instructor Tip :"}</p>
                            <p>{currentLanguage === 'fr' ? quizQuestions[currentQuizIndex].explainFr : quizQuestions[currentQuizIndex].explainEn}</p>

                            <button
                              onClick={handleNextQuiz}
                              className="mt-4 px-4 py-2 bg-[#800020] text-white hover:bg-[#650018] rounded-lg font-mono font-bold text-[10px] uppercase tracking-wider flex items-center gap-1.5 cursor-pointer ml-auto"
                            >
                              <span>{currentQuizIndex < quizQuestions.length - 1 ? 'Next' : 'Calculate Final Score'}</span>
                              <ArrowRight className="w-3.5 h-3.5" />
                            </button>
                          </motion.div>
                        )}
                      </AnimatePresence>
                    </div>
                  ) : (
                    <div className="py-8 text-center space-y-6">
                      <div className="w-16 h-16 bg-emerald-100 text-emerald-600 rounded-full flex items-center justify-center mx-auto text-3xl shadow-sm">
                        🎉
                      </div>

                      <div className="space-y-2">
                        <h5 className="font-display font-black text-xl text-neutral-900">
                          {currentLanguage === 'fr' ? "Évaluation complétée !" : "Quiz Evaluation Complete!"}
                        </h5>
                        <p className="text-xs text-neutral-500 font-mono">
                          {currentLanguage === 'fr' 
                            ? `Votre score est de ${quizScore} / ${quizQuestions.length}.` 
                            : `You scored ${quizScore} out of ${quizQuestions.length} correct answers.`}
                        </p>
                      </div>

                      <p className="text-xs text-neutral-500 max-w-sm mx-auto leading-relaxed font-sans">
                        {quizScore === quizQuestions.length
                          ? (currentLanguage === 'fr' ? "Excellent ! Vous maîtrisez parfaitement les bases de la conduite de Yaoundé. S'inscrire d'office à l'examen officiel." : "Spectacular! You master Cameroon rules like an expert. Take license test booking instantly.")
                          : (currentLanguage === 'fr' ? "Courage, quelques détails de sécurité nécessitent une mise à jour. Rejoignez notre pôle de formation face Hôtel Prestige !" : "Good job! A few safety regulations deserve refresher code coaching. Let's start on campus opposite Hotel Prestige.")}
                      </p>

                      <div className="flex gap-4 justify-center">
                        <button
                          onClick={handleRestartQuiz}
                          className="px-4 py-2 border border-neutral-200 text-neutral-600 hover:bg-neutral-50 rounded-xl text-xs font-mono font-bold cursor-pointer"
                        >
                          {currentLanguage === 'fr' ? 'Recommencer le test' : 'Restart Mini-Quiz'}
                        </button>
                        <button
                          onClick={() => {
                            setCalcService('driving_b');
                            navigateToPage('contact');
                          }}
                          className="px-5 py-2 bg-[#800020] text-white hover:bg-[#650018] rounded-xl text-xs font-mono font-bold cursor-pointer"
                        >
                          {currentLanguage === 'fr' ? 'S\'inscrire à la Rentrée' : 'Register for driving'}
                        </button>
                      </div>
                    </div>
                  )}
                </div>
              </div>
            )}

            {/* -------------------------------------------------------------
                CURRENT PAGE: CALENDAR & DETAILED PLANNER INDEX
                ------------------------------------------------------------- */}
            {currentPage === 'calendar' && (
              <div className="max-w-7xl mx-auto px-4 md:px-8 py-8 md:py-12 space-y-12">
                <CalendarSection 
                  currentLanguage={currentLanguage} 
                  onSelectEvent={(type) => {
                    if (type.includes('driving')) {
                      setCalcService('driving_b');
                    } else {
                      setCalcService('languages_level');
                    }
                    navigateToPage('contact');
                  }} 
                />

                {/* VACANCY AND TENSION ALERTS (CAPTIVATING METRICS) */}
                <div className="bg-[#fcf8f2] border border-[#f59e0b]/25 rounded-3xl p-6 md:p-10 text-left grid grid-cols-1 md:grid-cols-3 gap-6 items-center">
                  <div className="space-y-2 md:col-span-2">
                    <div className="flex items-center gap-1.5 text-amber-700 text-xs font-mono font-bold uppercase tracking-wider">
                      <AlertCircle className="w-4 h-4 text-amber-600 animate-pulse" />
                      <span>{currentLanguage === 'fr' ? 'Rapprochement des Délais' : 'Registration Alert Threshold'}</span>
                    </div>
                    <h4 className="text-lg md:text-xl font-display font-bold text-neutral-900 tracking-tight">
                      {currentLanguage === 'fr' 
                        ? 'Les places sont limitées à 15 élèves par promotion' 
                        : 'Class sizes are capped at 15 seats per cohort'}
                    </h4>
                    <p className="text-xs text-neutral-600 font-sans leading-relaxed">
                      {currentLanguage === 'fr'
                        ? "Pour conserver une rigueur de méthode de transmission, nos groupes linguistiques (allemand) et nos heures pratiques à double commande n’accueillent que 15 candidats maximum à Biyem-Assi. Réservez votre place en pré-s’inscrivant en ligne."
                        : "To sustain a strict interactive training ratio, we strictly enforce a 15-student ceiling per German tutor and practical driving session at Biyem-Assi. Secure priority booking immediately through our live calculator."}
                    </p>
                  </div>

                  <div className="bg-white p-5 rounded-2xl border border-[#f59e0b]/20 flex flex-col justify-between space-y-4">
                    <div className="text-xs font-mono">
                      <div className="flex justify-between border-b pb-1.5 text-neutral-500">
                        <span>{currentLanguage === 'fr' ? "PROCHAINE SESSION :" : "NEXT TERM LAUNCH:"}</span>
                        <span className="font-bold text-[#800020]">02 Juin 2026</span>
                      </div>
                      <div className="flex justify-between pt-1.5 text-neutral-400">
                        <span>{currentLanguage === 'fr' ? "Places de langues libres :" : "Linguistic open seats:"}</span>
                        <span className="font-bold text-[#059669]">4 places encore</span>
                      </div>
                    </div>
                    <button
                      onClick={() => navigateToPage('contact')}
                      className="w-full py-2 bg-neutral-900 hover:bg-neutral-950 text-white text-xs font-mono font-bold uppercase rounded-xl transition-all cursor-pointer shadow"
                    >
                      {currentLanguage === 'fr' ? 'S\'inscrire en Ligne' : 'Pre-Register Online'}
                    </button>
                  </div>
                </div>
              </div>
            )}

            {/* -------------------------------------------------------------
                CURRENT PAGE: ABOUT US (A PROPOS DE L'ECOLE GRÜSS GOTT)
                ------------------------------------------------------------- */}
            {currentPage === 'about' && (
              <div className="max-w-7xl mx-auto px-4 md:px-8 py-8 md:py-12">
                <AboutUsPage 
                  currentLanguage={currentLanguage} 
                  onNavigateToContact={() => navigateToPage('contact')} 
                />
              </div>
            )}

            {/* -------------------------------------------------------------
                CURRENT PAGE: CONTACT & DYNAMIC QUOTATION PANEL
                ------------------------------------------------------------- */}
            {currentPage === 'contact' && (
              <div className="max-w-7xl mx-auto px-4 md:px-8 py-8 md:py-12 space-y-20 md:space-y-24">
                
                {/* INTERACTIVE QUOTATION WIZARD & PRE-REGISTRATION INVOICE PANEL */}
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start text-left">
                  
                  {/* Left Column: Form Intake fields */}
                  <div className="lg:col-span-7 bg-white rounded-3xl p-6 md:p-8 border border-neutral-150 shadow-sm space-y-6">
                    <div>
                      <span className="text-[10px] text-brand-gold uppercase font-mono font-extrabold tracking-widest block">
                        ⚙ ADMISSION ET ADJUDICATION FINANCIÈRE
                      </span>
                      <h4 className="text-xl md:text-2xl font-display font-black text-neutral-900 tracking-tight mt-1">
                        {currentLanguage === 'fr' 
                          ? "Calculateur de Frais et Pré-inscription en Ligne" 
                          : "Tuition Cost Estimator & Web Pre-Registration"}
                      </h4>
                      <p className="text-xs text-neutral-500 font-sans mt-1">
                        {currentLanguage === 'fr'
                          ? "Sélectionnez votre programme ci-dessous. Le système applique automatiquement la réduction de 5% pour l'admission officielle à Yaoundé."
                          : "Choose your professional program below. The calculator instantly awards a 5% promotional discount rate for Yaounde campus intake."}
                      </p>
                    </div>

                    {!calcRegistered ? (
                      <form onSubmit={handleAdmissionSubmit} className="space-y-4">
                        {/* Name Input */}
                        <div className="space-y-1">
                          <label className="block text-xs font-mono font-bold text-neutral-500 uppercase">
                            {t.regLabelName} <span className="text-rose-600">*</span>
                          </label>
                          <input
                            type="text"
                            required
                            value={calcName}
                            onChange={(e) => setCalcName(e.target.value)}
                            placeholder="ex: Jean Ernest Kamdem"
                            className="w-full px-4 py-2.5 rounded-xl border border-neutral-200 focus:outline-none focus:ring-2 focus:ring-[#800020] text-sm"
                          />
                        </div>

                        {/* WhatsApp Phone */}
                        <div className="space-y-1">
                          <label className="block text-xs font-mono font-bold text-neutral-500 uppercase">
                            {t.regLabelPhone} <span className="text-rose-600">*</span>
                          </label>
                          <input
                            type="tel"
                            required
                            value={calcPhone}
                            onChange={(e) => setCalcPhone(e.target.value)}
                            placeholder="ex: +237 696-536-805"
                            className="w-full px-4 py-2.5 rounded-xl border border-neutral-200 focus:outline-none focus:ring-2 focus:ring-[#800020] text-sm"
                          />
                        </div>

                        {/* Program Category Selector */}
                        <div className="space-y-1">
                          <label className="block text-xs font-mono font-bold text-neutral-500 uppercase">
                            {t.regLabelService}
                          </label>
                          <select
                            value={calcService}
                            onChange={(e: any) => setCalcService(e.target.value)}
                            className="w-full px-4 py-2.5 rounded-xl border border-neutral-200 bg-white focus:outline-none focus:ring-2 focus:ring-[#800020] text-sm font-medium"
                          >
                            <option value="languages_level">🏫 Cours d'Allemand Réguliers (A1-C2)</option>
                            <option value="languages_prep">📝 Préparation aux examens d'allemand (Goethe/ÖSD/telc)</option>
                            <option value="driving_b">🚗 Auto-école - Permis B de Conduite (30 Jours)</option>
                            <option value="driving_a">🏍 Auto-école - Permis A (Moto)</option>
                            <option value="driving_c_d">🚛 Auto-école - Permis Poids Lourds C/D</option>
                            <option value="other_english">💼 Pôle Professionnel - Cours d'Anglais / Français</option>
                          </select>
                        </div>

                        {/* Conditional select for German Level targets */}
                        {calcService === 'languages_level' && (
                          <div className="space-y-1 bg-neutral-50 p-4 rounded-2xl border border-neutral-100">
                            <label className="block text-xs font-mono font-bold text-neutral-400 uppercase">
                              Niveau linguistique d'Allemand visé :
                            </label>
                            <div className="grid grid-cols-2 sm:grid-cols-3 gap-2 mt-2">
                              {['A1', 'A2', 'B1', 'B2', 'C1'].map((lvl) => (
                                <button
                                  type="button"
                                  key={lvl}
                                  onClick={() => setCalcLangLevel(lvl)}
                                  className={`py-2 px-3 rounded-lg border text-xs font-bold transition-all cursor-pointer ${
                                    calcLangLevel === lvl
                                      ? 'bg-neutral-900 text-white border-neutral-900 shadow-sm'
                                      : 'bg-white border-neutral-200 text-neutral-600 hover:bg-neutral-50'
                                  }`}
                                >
                                  Niveau {lvl}
                                </button>
                              ))}
                            </div>
                          </div>
                        )}

                        <div className="p-4 bg-brand-maroon-50/50 rounded-2xl border border-brand-maroon-100 mt-2 text-xs text-brand-maroon-900 space-y-1.5 leading-relaxed font-sans">
                          <p className="font-bold">✨ Avantages Admission en Ligne :</p>
                          <p>• Réduction web immédiate de 5% calculée dans votre ticket de droite.</p>
                          <p>• Priorité planifiée pour le choix du véhicule pratique à l'auto-école.</p>
                        </div>

                        <button
                          type="submit"
                          className="w-full mt-2 py-3 bg-[#800020] hover:bg-[#650018] text-white text-xs font-display font-extrabold uppercase rounded-xl transition-all shadow-md cursor-pointer"
                        >
                          {currentLanguage === 'fr' ? 'Générer Mon Reçu Officiel' : 'Generate Registration Estimate'}
                        </button>
                      </form>
                    ) : (
                      <div className="py-8 text-center space-y-4">
                        <div className="w-12 h-12 bg-emerald-100 text-emerald-600 rounded-full flex items-center justify-center mx-auto text-2xl shadow-sm">
                          ✔
                        </div>
                        <h5 className="font-display font-bold text-lg text-neutral-900">
                          {currentLanguage === 'fr' ? "Félicitations ! Votre simulation est validée." : "Success! Your simulated application is saved."}
                        </h5>
                        <p className="text-xs text-neutral-500 max-w-sm mx-auto font-sans leading-relaxed">
                          {currentLanguage === 'fr' 
                            ? "Votre reçu officiel d'inscription avec la remise de 5% a été initialisé. Envoyez-le par WhatsApp d'un simple clic pour réserver votre date physique au campus de Biyem-Assi."
                            : "Your early 5% discounted application estimation record is generated. Push it to our Admissions board on WhatsApp to secure your seat."}
                        </p>

                        <div className="flex gap-3 justify-center pt-2">
                          <button
                            onClick={() => setCalcRegistered(false)}
                            className="px-4 py-2 border border-neutral-200 text-neutral-600 rounded-xl text-xs font-mono font-bold cursor-pointer"
                          >
                            {currentLanguage === 'fr' ? 'Modifier ma fiche' : 'Modify Inputs'}
                          </button>
                          <button
                            onClick={handleWhatsAppInvoiceSend}
                            className="px-5 py-2 bg-[#059669] hover:bg-[#047857] text-white rounded-xl text-xs font-mono font-bold flex items-center gap-1 cursor-pointer"
                          >
                            <span>WhatsApp Confirm</span>
                            <ExternalLink className="w-3.5 h-3.5" />
                          </button>
                        </div>
                      </div>
                    )}
                  </div>

                  {/* Right Column: Visual Simulated Receipt/Tuition card (extremely captivating!) */}
                  <div className="lg:col-span-5 bg-gradient-to-br from-neutral-900 to-[#1c1c1c] text-white rounded-3xl p-6 md:p-8 shadow-xl border border-white/10 relative overflow-hidden flex flex-col justify-between min-h-[460px]">
                    <div className="absolute top-0 left-0 right-0 h-1.5 bg-gradient-to-r from-brand-gold to-brand-maroon-700" />
                    
                    <div className="space-y-6">
                      <div className="flex justify-between items-center border-b border-white/10 pb-4">
                        <div>
                          <span className="text-[9px] bg-brand-gold px-2 py-0.5 rounded font-mono font-bold text-white uppercase tracking-wider">
                            OFFICIAL ESTIMATE
                          </span>
                          <h5 className="font-display font-bold text-sm text-white mt-1">ÉCOLE GRÜSS GOTT</h5>
                        </div>
                        <Logo showText={false} inverse={true} />
                      </div>

                      {/* Receipt Meta */}
                      <div className="space-y-3 font-mono text-[11px] text-neutral-300">
                        <div className="flex justify-between">
                          <span className="text-neutral-400">Date de validité:</span>
                          <span className="font-bold">Mai / Juin 2026</span>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-neutral-400">Campus Block:</span>
                          <span className="font-bold">Yaoundé Biyem-Assi</span>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-neutral-400">Statut Admission:</span>
                          <span className="text-brand-gold font-bold">PRE-ADMITTED (ONLINE)</span>
                        </div>
                      </div>

                      {/* Calculation Breakdown Area */}
                      <div className="p-4 bg-white/5 border border-white/10 rounded-2xl space-y-3">
                        <div className="text-left">
                          <span className="text-[9px] text-neutral-400 uppercase font-mono tracking-wider block">PRESTATION SÉLECTIONNÉE:</span>
                          <span className="font-display font-bold text-xs text-white block mt-0.5">{calcDetails.serviceLabel}</span>
                        </div>

                        <div className="space-y-1.5 text-xs border-t border-white/10 pt-3">
                          <div className="flex justify-between">
                            <span className="text-neutral-400">Frais de cours standard:</span>
                            <span>{calcDetails.basePrice.toLocaleString()} FCFA</span>
                          </div>
                          <div className="flex justify-between text-brand-gold font-bold">
                            <span>Remise Internet (5%):</span>
                            <span>-{calcDetails.discountValue.toLocaleString()} FCFA</span>
                          </div>
                        </div>

                        <div className="flex justify-between items-center border-t border-dashed border-white/20 pt-3 text-sm font-display">
                          <span className="font-bold text-white text-xs uppercase font-mono">Montant net à payer :</span>
                          <span className="text-[#10B981] font-black text-lg">
                            {calcDetails.finalPrice.toLocaleString()} FCFA
                          </span>
                        </div>
                      </div>

                      {/* Personal metrics block */}
                      <div className="p-3 bg-white/[2%] border border-white/5 rounded-xl text-[10.5px] font-mono text-left text-neutral-400 space-y-1 capitalize">
                        <div><strong className="text-neutral-300 text-[10px] uppercase block">Candidat Admis :</strong> {calcName || "Non renseigné / Pending"}</div>
                        <div><strong className="text-neutral-300 text-[10px] uppercase block">Coordonnées WhatsApp :</strong> {calcPhone || "Non renseigné / Pending"}</div>
                      </div>
                    </div>

                    <div className="pt-6 border-t border-white/10 flex items-center justify-between gap-4">
                      {/* Interactive simulated Print Action */}
                      <button 
                        onClick={() => window.print()}
                        className="p-2.5 bg-white/10 hover:bg-white/20 rounded-xl text-white transition-all cursor-pointer flex items-center justify-center gap-1.5 text-xs font-mono font-bold"
                        title="Imprimer le devis officiel"
                      >
                        <Printer className="w-4 h-4 text-neutral-300" />
                        <span>Print</span>
                      </button>

                      <button
                        onClick={handleWhatsAppInvoiceSend}
                        className="flex-1 py-2.5 bg-[#10B981] hover:bg-[#059669] text-neutral-950 font-display font-black text-center rounded-xl text-xs uppercase tracking-wider transition-all cursor-pointer"
                      >
                        {currentLanguage === 'fr' ? "Réserver par devis" : "Submit Coupon on WA"}
                      </button>
                    </div>
                  </div>
                </div>

                {/* PHYSICAL BRIDGES & ENRICHED MAP BLOCK WITH PHYSICAL ROAD DIRECTIONS */}
                <section id="contact-section" className="grid grid-cols-1 lg:grid-cols-12 gap-8 text-left py-6">
                  {/* Information metrics column */}
                  <div className="lg:col-span-5 space-y-6">
                    <div className="space-y-2">
                      <span className="text-xs uppercase font-mono tracking-widest text-brand-gold font-bold">
                        {currentLanguage === 'fr' ? 'RENDEZ-VOUS PHYSIQUE' : 'CAMPUS INTAKE'}
                      </span>
                      <h3 className="text-2xl md:text-3xl font-display font-extrabold text-neutral-900 tracking-tight">
                        {t.contactTitle}
                      </h3>
                      <p className="text-xs text-neutral-500 leading-relaxed font-sans">
                        {t.contactSubtitle}
                      </p>
                    </div>

                    <div className="space-y-4">
                      {/* Address */}
                      <div className="flex gap-3 p-4 bg-white rounded-2xl border border-neutral-100 shadow-sm">
                        <div className="p-2.5 rounded-xl bg-brand-maroon-50 text-brand-maroon-700 h-fit">
                          <MapPin className="w-5 h-5" />
                        </div>
                        <div>
                          <h5 className="text-xs font-mono font-bold uppercase tracking-wider text-neutral-400">
                            {t.contactAddressLabel}
                          </h5>
                          <p className="text-xs font-medium text-neutral-700 mt-1">
                            {t.contactAddressVal}
                          </p>
                        </div>
                      </div>

                      {/* Phones with fast call trigger links */}
                      <div className="flex gap-3 p-4 bg-white rounded-2xl border border-neutral-100 shadow-sm">
                        <div className="p-2.5 rounded-xl bg-emerald-50 text-emerald-600 h-fit">
                          <Phone className="w-5 h-5" />
                        </div>
                        <div>
                          <h5 className="text-xs font-mono font-bold uppercase tracking-wider text-neutral-400">
                            {t.contactPhoneLabel}
                          </h5>
                          <div className="space-y-1 mt-1 text-xs font-bold text-neutral-700 font-mono">
                            <a href="tel:+237696536805" className="block hover:text-brand-maroon-700 transition-colors">+237 696-536-805 (Allemand)</a>
                            <a href="tel:+237675123746" className="block hover:text-brand-maroon-700 transition-colors">+237 675-123-746 (Auto-École)</a>
                          </div>
                        </div>
                      </div>

                      {/* Email & hours */}
                      <div className="flex gap-3 p-4 bg-white rounded-2xl border border-neutral-100 shadow-sm">
                        <div className="p-2.5 rounded-xl bg-blue-50 text-blue-600 h-fit">
                          <Mail className="w-5 h-5" />
                        </div>
                        <div className="space-y-3">
                          <div>
                            <h5 className="text-xs font-mono font-bold uppercase tracking-wider text-neutral-400">
                              {t.contactEmailLabel}
                            </h5>
                            <a href="mailto:doumbesolange1@gmail.com" className="text-xs font-medium text-neutral-700 block mt-1 underline hover:text-brand-maroon-700">
                              doumbesolange1@gmail.com
                            </a>
                          </div>
                          <div>
                            <h5 className="text-xs font-mono font-bold uppercase tracking-wider text-neutral-400">
                              {t.contactHoursLabel}
                            </h5>
                            <p className="text-xs font-medium text-neutral-700 mt-1">
                              {t.contactHoursVal}
                            </p>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Interactive precise road vector map Face block to Prestige Hotel */}
                  <div className="lg:col-span-7 bg-white rounded-3xl p-6 border border-neutral-100 shadow-sm flex flex-col justify-between space-y-4">
                    <div className="relative w-full h-[340px] rounded-2xl bg-neutral-900 border border-neutral-200 overflow-hidden flex flex-col justify-between p-6">
                      {/* Fake aesthetic roadmap vector representing Carrefour Biyem-Assi details visually */}
                      <div className="absolute inset-0 opacity-20 pointer-events-none">
                        <svg width="100%" height="100%" xmlns="http://www.w3.org/2000/svg">
                          <path d="M 0,20 L 500,100 M 100,0 L 250,500 M 0,220 C 150,150 300,300 500,280" stroke="white" strokeWidth="4" fill="none" />
                          <path d="M 50,220 L 450,20" stroke="white" strokeWidth="1" fill="none" />
                          {/* Hotel Prestige outline circle */}
                          <circle cx="200" cy="180" r="14" fill="#D97706" />
                          {/* Grussgott campus outline circle */}
                          <circle cx="340" cy="120" r="16" fill="#800020" />
                        </svg>
                      </div>

                      {/* Upper badge info */}
                      <div className="flex justify-between items-start z-10 relative">
                        <span className="px-2.5 py-1 bg-[#800020] text-[9px] text-white font-mono rounded font-bold uppercase tracking-widest border border-white/20">
                          GRÜSS GOTT HQ
                        </span>
                        <span className="px-2.5 py-1 bg-amber-600 text-[9px] text-white font-mono rounded font-bold uppercase tracking-widest">
                          OPPOSITE HOTEL PRESTIGE
                        </span>
                      </div>

                      {/* Pin info visual */}
                      <div className="z-10 relative max-w-sm self-start text-left bg-neutral-950/90 p-4 rounded-xl border border-white/10 space-y-2 backdrop-blur-sm">
                        <div className="flex items-center gap-1 text-brand-gold font-mono text-[9px] uppercase tracking-wider font-bold">
                          <Star className="w-3 h-3 fill-brand-gold" />
                          <span>Cœur de Biyem-Assi</span>
                        </div>
                        <h5 className="text-xs font-bold font-display text-white">Carrefour Biyem-Assi, Yaoundé</h5>
                        <p className="text-[11px] text-neutral-300">
                          {currentLanguage === 'fr' 
                            ? "Situé exactement en face de l'Hôtel Prestige. Accès de taxi ou moto direct de tout Yaoundé, secrétariat et admissions au rez-de-chaussée."
                            : "Right in front of Prestige Hotel. Secure urban transport access direct to our front gate, general queries on ground floor."}
                        </p>
                      </div>

                      {/* Footer map actions */}
                      <div className="flex justify-between items-center z-10 relative">
                        <span className="text-[10px] text-neutral-400 font-mono">
                          Long: 11.5012° E | Lat: 3.8488° N
                        </span>
                        <a
                          href="https://maps.google.com/?q=Hotel+Prestige+Biyem+Assi+Yaounde"
                          target="_blank"
                          rel="noopener noreferrer"
                          className="px-4 py-1.5 bg-white text-neutral-900 rounded-lg hover:bg-neutral-100 text-[11px] font-mono tracking-wider font-bold uppercase flex items-center gap-1 transition-colors"
                        >
                          <span>Go to Maps</span>
                          <ExternalLink className="w-3.5 h-3.5 text-neutral-600" />
                        </a>
                      </div>
                    </div>

                    <div className="text-left text-xs text-neutral-500 font-sans pt-2">
                      <span className="font-bold text-neutral-700 block mb-1">💡 Instructions d'accès routier :</span>
                      Le campus Grüss Gott face à l'hôtel Prestige dispose d'un espace d'accueil confortable pour les renseignements, de salles de cours multimédias de langues d'allemand à isolation acoustique, et de places de stationnement réservées d'auto-école.
                    </div>
                  </div>
                </section>

              </div>
            )}

            </motion.div>
          </motion.div>
        </AnimatePresence>

        {/* -------------------------------------------------------------
            GLOBAL FAQ ACCORDION - Ansers common German & Driving school
            questions directly at the bottom to reduce support load.
            ------------------------------------------------------------- */}
        <div className="max-w-7xl mx-auto px-4 md:px-8 py-12 md:py-16">
          <FAQAccordion currentLanguage={currentLanguage} />
        </div>

      </main>

      {/* FOOTER METRICS */}
      <footer className="mt-24 border-t border-neutral-200 bg-white py-12 text-slate-500">
        <div className="max-w-7xl mx-auto px-4 md:px-8 text-center space-y-6">
          <div className="flex flex-col md:flex-row items-center justify-between gap-6 pb-6 border-b border-neutral-150">
            <div className="cursor-pointer" onClick={() => navigateToPage('languages')}>
              <Logo />
            </div>
            
            <div className="flex flex-wrap justify-center gap-6 text-[11px] font-mono font-bold tracking-tight uppercase">
              <span className="text-neutral-400 font-normal">Contact Direct Admissions:</span>
              <a href="tel:+237696536805" className="hover:text-brand-maroon-700 transition-colors">+237 696-536-805</a>
              <span className="text-neutral-300">|</span>
              <a href="tel:+237675123746" className="hover:text-brand-maroon-700 transition-colors">+237 675-123-746</a>
            </div>
          </div>

          <div className="flex flex-col md:flex-row justify-between items-center text-xs gap-4 font-sans text-neutral-400">
            <p>{t.footerCopyright}</p>
            <p className="italic font-mono text-[10.5px]">{t.footerCredits}</p>
          </div>
        </div>
      </footer>

      {/* FLOATERS & MODALS */}
      <WhatsAppButton currentLanguage={currentLanguage} />

      {/* Floating Language Toggle (Bottom-Left, displayed when scrolled) */}
      <AnimatePresence>
        {scrolled && (
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 20 }}
            className="fixed bottom-6 left-6 z-50"
          >
            <button
              onClick={toggleLanguage}
              className="flex items-center gap-2 px-4 py-2.5 rounded-full bg-white hover:bg-neutral-50 shadow-[0_4px_20px_rgba(0,0,0,0.15)] border border-neutral-200/95 transition-all text-neutral-800 text-xs font-sans font-bold cursor-pointer group active:scale-95 hover:-translate-y-0.5"
              id="language-translator-toggle"
              title={currentLanguage === 'fr' ? 'Switch to English' : 'Passer au Français'}
            >
              <Globe className="w-4 h-4 text-[#800020] animate-spin-slow group-hover:scale-110 transition-transform" />
              <span className="font-mono text-neutral-600 tracking-wider">
                {currentLanguage === 'fr' ? 'FR • EN' : 'EN • FR'}
              </span>
            </button>
          </motion.div>
        )}
      </AnimatePresence>

    </div>
  );
}
