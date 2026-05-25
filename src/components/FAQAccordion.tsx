import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { HelpCircle, ChevronDown, Award, Car, Plus, Minus, Landmark, ShieldCheck, Search, X } from 'lucide-react';
import { Language } from '../types';

interface FAQAccordionProps {
  currentLanguage: Language;
}

interface FAQItem {
  id: string;
  category: 'languages' | 'driving' | 'general';
  questionFr: string;
  questionEn: string;
  answerFr: string;
  answerEn: string;
  icon: React.ReactNode;
}

export const FAQAccordion: React.FC<FAQAccordionProps> = ({ currentLanguage }) => {
  const [openId, setOpenId] = useState<string | null>('doc-lang');
  const [filterCategory, setFilterCategory] = useState<'all' | 'languages' | 'driving' | 'general'>('all');
  const [searchQuery, setSearchQuery] = useState('');

  const faqs: FAQItem[] = [
    {
      id: 'doc-lang',
      category: 'languages',
      questionFr: "Quels sont les documents requis pour s'inscrire aux cours d'allemand ?",
      questionEn: "What documents are required to enroll in the German language courses?",
      answerFr: "Pour s'inscrire à l'École de Langues Grüss Gott, vous devez fournir : 1 photocopie de votre CNI (ou acte de naissance), votre dernier diplôme d'études (Baccalauréat, Licence, etc.) et 2 photos d'identité 4x4. Les frais d'inscription s'élèvent à 110.000 FCFA par niveau complet.",
      answerEn: "To register at Grüss Gott Language School, you must provide: 1 photocopy of your National ID card (or birth certificate), your most recent diploma (GCE A-Levels, Bachelor's, etc.), and 2 passport-size 4x4 photos. Standard tuition works out to 110,000 FCFA per complete level.",
      icon: <Award className="w-4 h-4 text-brand-gold" />
    },
    {
      id: 'visa-assist',
      category: 'languages',
      questionFr: "Proposez-vous une assistance pour les visas d'études, de travail ou Au Pair ?",
      questionEn: "Do you offer visa assistance for university students, workers, or Au Pair?",
      answerFr: "Oui, absolument. En plus d'offrir une formation d'allemand intensive de A1 à C1 agréée, nous accompagnons nos candidats pour constituer, légaliser et traduire officiellement leurs dossiers de candidature avant les rendez-vous à l'Ambassade d'Allemagne à Yaoundé. Nous offrons également un soutien pour la recherche d'universités, d'employeurs professionnels ou de familles d'accueil.",
      answerEn: "Yes, indeed. Besides delivering certified intensive A1 to C1 German courses, we support candidates in assembling, legalizing, and officially translating documents before major consulate appointments at the German Embassy in Yaounde. We also support applications for partner universities, professional contracts, or host families.",
      icon: <Award className="w-4 h-4 text-emerald-600" />
    },
    {
      id: 'exam-prep',
      category: 'languages',
      questionFr: "Comment se déroulent les préparations aux examens officiels Goethe et ÖSD ?",
      questionEn: "How are preparations for official Goethe and ÖSD certification exams structured?",
      answerFr: "Nos préparations intensives durent 2 à 3 semaines et coûtent 50.000 FCFA. Elles consistent en des simulations fidèles aux examens réels (épreuves écrites, compréhensions orales et expressions orales chronométrées) animées par nos enseignants expérimentés pour maximiser vos chances d'obtenir votre certificat officiel dès la première tentative.",
      answerEn: "Our intensive preparatory courses last 2 to 3 weeks and cost 50,000 FCFA. They comprise physical simulations matching real tests (timed reading, listening, writing, and speaking tasks) conducted by expert faculty to maximize your chances of passing on your first attempt.",
      icon: <HelpCircle className="w-4 h-4 text-indigo-500" />
    },
    {
      id: 'driving-30days',
      category: 'driving',
      questionFr: "Comment l'auto-école garantit-elle l'obtention du permis en 30 jours ?",
      questionEn: "How does the driving school prepare you for licensing readiness in 30 days?",
      answerFr: "Grâce à notre méthode d'apprentissage condensée et ultra-performante basée en face de l'Hôtel Prestige. Nos candidats alternent quotidiennement entre la théorie interactive du Code de la Route en salle de cours et des séances pratiques immédiates à double commande sur circuits aménagés et routes de Yaoundé avec des instructeurs certifiés.",
      answerEn: "Through our structured, ultra-efficient training model located opposite Hotel Prestige. Candidates alternate daily between interactive Highway Code theory in our classroom and hands-on practical road sessions using dual-control vehicles with fully certified driving instructors.",
      icon: <Car className="w-4 h-4 text-emerald-600" />
    },
    {
      id: 'driving-schedule',
      category: 'driving',
      questionFr: "Quelles sont les formules d'horaires disponibles pour les professionnels ?",
      questionEn: "What scheduling options are available for busy working professionals?",
      answerFr: "Pour s'adapter à vos contraintes professionnelles ou universitaires, nous proposons trois créneaux flexibles : la formule 'Aube' de 06:00 à 08:30, la formule 'Nocturne' de 17:00 à 19:30, et la formule 'Week-end' exclusive se déroulant toute la journée du samedi. Les cours théoriques peuvent également être consultés sur place.",
      answerEn: "To fit your professional or academic constraints, we provide three flexible scheduling slots: the 'Dawn' slot from 06:00 AM to 08:30 AM, the 'Night' slot from 05:00 PM to 07:30 PM, and our exclusive 'Weekend' program running throughout Saturday. Theoretical lessons can also be reviewed at our center.",
      icon: <Car className="w-4 h-4 text-brand-gold" />
    },
    {
      id: 'driving-requirements',
      category: 'driving',
      questionFr: "Quelles sont les conditions d'âge et médicales pour l'examen de conduite ?",
      questionEn: "What are the age and medical eligibility criteria for the driving exam?",
      answerFr: "Vous devez être âgé d'au moins 16 ans pour la catégorie A (moto) et d'au moins 18 ans pour la catégorie B (véhicules légers). Le dossier d'examen requiert une photocopie de la CNI, 4 photos d'identité 4x4, un certificat médical officiel d'aptitude à la conduite et de vision (que nous aidons à établir au sein de notre centre avec notre réseau de médecins agréés).",
      answerEn: "You must be at least 16 years old for Category A (motorcycle) and 18 for Category B (light passenger vehicles). The exam folder requires a National ID copy, 4 passport photos (4x4), and an official medical certificate verifying physical and eye vision fitness (which we coordinate at our center with licensed medical partners).",
      icon: <ShieldCheck className="w-4 h-4 text-blue-600" />
    },
    {
      id: 'gen-location',
      category: 'general',
      questionFr: "Où se trouve l'école à Yaoundé et comment s'y rendre ?",
      questionEn: "Where is the school located in Yaounde and how do I get there?",
      answerFr: "Nos locaux principaux sont situés à Yaoundé, au quartier Biyem-Assi, juste en face de l'Hôtel Prestige. C'est un emplacement stratégique et facile d'accès, desservi par de nombreuses lignes de transport et taxis.",
      answerEn: "Our main campus is situated in Yaounde, within the Biyem-Assi neighborhood, directly facing Prestige Hotel. This is a central, highly accessible location, easily reached by local public transit and cabs.",
      icon: <Landmark className="w-4 h-4 text-violet-600" />
    },
    {
      id: 'gen-instalments',
      category: 'general',
      questionFr: "Est-il possible de payer en plusieurs tranches ?",
      questionEn: "Is it possible to pay the tuition or fees in multiple installments?",
      answerFr: "Oui, nous offrons une grande flexibilité financière. Les frais de cours d'allemand ou de formation d'auto-école peuvent être réglés en deux ou trois versements échelonnés. Un premier versement est requis au moment de l'inscription pour valider votre place.",
      answerEn: "Yes, we offer financial flexibility. Tuition for German courses and driving school packages can be split and paid in two or three installments. An initial partial payment is required upon registration to secure your seat.",
      icon: <ShieldCheck className="w-4 h-4 text-emerald-600" />
    },
    {
      id: 'gen-credentials',
      category: 'general',
      questionFr: "L'école Grüss Gott est-elle agréée par l'État du Cameroun ?",
      questionEn: "Is Grüss Gott School officially accredited by the state of Cameroon?",
      answerFr: "Absolument. Grüss Gott est un établissement d'enseignement agréé, exerçant sous la tutelle du Ministère de l'Emploi et de la Formation Professionnelle (MINEFOP). Nos certificats de compétences et attestations sont entièrement reconnus et appréciés.",
      answerEn: "Absolutely. Grüss Gott is a fully registered training center operating under the strict approval of the Ministry of Employment and Vocational Training (MINEFOP). Our professional certificates are officially recognized.",
      icon: <Landmark className="w-4 h-4 text-amber-500" />
    }
  ];

  // Filter FAQs dynamically based on search query and category
  const filteredFaqs = faqs.filter(faq => {
    // 1. Matches selected category
    if (filterCategory !== 'all' && faq.category !== filterCategory) {
      return false;
    }
    // 2. Matches search query (question or answer in active language)
    if (searchQuery.trim() !== '') {
      const query = searchQuery.toLowerCase();
      const question = currentLanguage === 'fr' ? faq.questionFr : faq.questionEn;
      const answer = currentLanguage === 'fr' ? faq.answerFr : faq.answerEn;
      return question.toLowerCase().includes(query) || answer.toLowerCase().includes(query);
    }
    return true;
  });

  return (
    <div className="bg-white rounded-3xl p-6 md:p-12 border border-neutral-100 shadow-xl max-w-5xl mx-auto space-y-8 text-left" id="faq-accordion-component">
      
      {/* FAQ Header Title Section */}
      <div className="flex flex-col gap-4 border-b border-neutral-100 pb-6">
        <div className="space-y-2">
          <div className="inline-flex items-center gap-1.5 text-xs font-sans font-bold uppercase tracking-wider text-brand-maroon-700 bg-brand-maroon-50 px-3 py-1 rounded-full border border-brand-maroon-100">
            <HelpCircle className="w-3.5 h-3.5" />
            <span>{currentLanguage === 'fr' ? 'Centre de Conseils' : 'Advice Center'}</span>
          </div>
          <h2 className="text-2xl md:text-3xl font-display font-black text-neutral-900 tracking-tight">
            {currentLanguage === 'fr' ? 'Foire Aux Questions' : 'Frequently Asked Questions'}
          </h2>
          <p className="text-xs text-neutral-500 max-w-xl font-sans">
            {currentLanguage === 'fr'
              ? 'Consultez les réponses officielles pour l’inscription aux cours d’allemand, l’obtention du permis de conduire à Yaoundé et l’organisation de vos études.'
              : 'Review official answers for German language enrollment schedules, Cameroon driving license levels, and university placement timelines.'}
          </p>
        </div>
      </div>

      {/* SEARCH BAR & CATEGORY TABS GRID */}
      <div className="flex flex-col lg:flex-row gap-4 justify-between items-center bg-neutral-50 p-4 rounded-2xl border border-neutral-100/80">
        
        {/* Search Input Box */}
        <div className="relative w-full lg:max-w-xs shrink-0">
          <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-neutral-400" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder={currentLanguage === 'fr' ? "Rechercher une question..." : "Search questions..."}
            className="w-full pl-10 pr-8 py-2.5 text-xs bg-white border border-neutral-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-brand-maroon-700/30 text-neutral-800 placeholder-neutral-450 font-sans transition-all shadow-sm"
          />
          {searchQuery && (
            <button
              onClick={() => setSearchQuery('')}
              className="absolute right-2.5 top-1/2 -translate-y-1/2 text-neutral-400 hover:text-neutral-700 p-1 rounded-full cursor-pointer transition-colors"
            >
              <X className="w-3.5 h-3.5" />
            </button>
          )}
        </div>

        {/* Tab Filters */}
        <div className="flex flex-wrap gap-1 p-1 bg-neutral-200/50 rounded-xl border border-neutral-200/30 w-full lg:w-auto">
          <button
            onClick={() => setFilterCategory('all')}
            className={`flex-1 lg:flex-none px-3.5 py-2.5 lg:py-2 rounded-lg text-xs font-bold font-sans transition-all cursor-pointer ${
              filterCategory === 'all'
                ? 'bg-brand-maroon-800 text-white shadow-sm'
                : 'text-neutral-600 hover:text-neutral-900 hover:bg-neutral-200/30'
            }`}
          >
            {currentLanguage === 'fr' ? 'Tous' : 'All'}
          </button>
          <button
            onClick={() => setFilterCategory('general')}
            className={`flex-1 lg:flex-none px-3.5 py-2.5 lg:py-2 rounded-lg text-xs font-bold font-sans transition-all cursor-pointer ${
              filterCategory === 'general'
                ? 'bg-brand-maroon-800 text-white shadow-sm'
                : 'text-neutral-600 hover:text-neutral-900 hover:bg-neutral-200/30'
            }`}
          >
            {currentLanguage === 'fr' ? 'Général' : 'General'}
          </button>
          <button
            onClick={() => setFilterCategory('languages')}
            className={`flex-1 lg:flex-none px-3.5 py-2.5 lg:py-2 rounded-lg text-xs font-bold font-sans transition-all cursor-pointer ${
              filterCategory === 'languages'
                ? 'bg-brand-maroon-800 text-white shadow-sm'
                : 'text-neutral-600 hover:text-neutral-900 hover:bg-neutral-200/30'
            }`}
          >
            {currentLanguage === 'fr' ? "Académie d'allemand" : "German Academy"}
          </button>
          <button
            onClick={() => setFilterCategory('driving')}
            className={`flex-1 lg:flex-none px-3.5 py-2.5 lg:py-2 rounded-lg text-xs font-bold font-sans transition-all cursor-pointer ${
              filterCategory === 'driving'
                ? 'bg-brand-maroon-800 text-white shadow-sm'
                : 'text-neutral-600 hover:text-neutral-900 hover:bg-neutral-200/30'
            }`}
          >
            {currentLanguage === 'fr' ? 'Auto-école' : 'Driving School'}
          </button>
        </div>
      </div>

      {/* Accordion Dynamic List */}
      <div className="space-y-4">
        {filteredFaqs.map((faq) => {
          const isOpen = openId === faq.id;
          return (
            <div
              key={faq.id}
              className={`border rounded-2xl transition-all duration-300 overflow-hidden ${
                isOpen 
                  ? 'border-brand-maroon-700/30 bg-brand-maroon-50/20 shadow-sm' 
                  : 'border-neutral-100 bg-neutral-50/50 hover:bg-neutral-55/80 hover:border-neutral-200'
              }`}
            >
              {/* Question Trigger Row */}
              <button
                onClick={() => setOpenId(isOpen ? null : faq.id)}
                className="w-full px-5 py-4 flex items-center justify-between gap-4 text-left cursor-pointer transition-colors"
                aria-expanded={isOpen}
              >
                <div className="flex items-center gap-3">
                  <div className={`p-2 rounded-xl transition-colors ${
                    isOpen ? 'bg-brand-maroon-100 text-brand-maroon-800' : 'bg-white text-neutral-400 border border-neutral-100'
                  }`}>
                    {faq.icon}
                  </div>
                  <span className="font-display font-extrabold text-xs md:text-sm text-neutral-800">
                    {currentLanguage === 'fr' ? faq.questionFr : faq.questionEn}
                  </span>
                </div>

                <div className={`p-1 rounded-lg ${isOpen ? 'bg-brand-maroon-100 text-brand-maroon-800' : 'text-neutral-400'}`}>
                  {isOpen ? <Minus className="w-4 h-4" /> : <Plus className="w-4 h-4" />}
                </div>
              </button>

              {/* Collapsible Answer Body */}
              <AnimatePresence initial={false}>
                {isOpen && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: 'auto', opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ type: 'spring', stiffness: 350, damping: 32 }}
                  >
                    <div className="px-5 pb-5 pt-1 text-xs md:text-[13px] text-neutral-600 leading-relaxed font-sans border-t border-dashed border-neutral-200/50 ml-12">
                      <p>{currentLanguage === 'fr' ? faq.answerFr : faq.answerEn}</p>
                      
                      {/* Standard elegant contextual advice label instead of artificial pulsing indicator */}
                      <div className="mt-4 flex items-center gap-2 text-[10.5px] text-neutral-500 font-sans">
                        <span>
                          {currentLanguage === 'fr' 
                            ? "💡 Besoin d'un conseil personnalisé ? Précisez votre projet dans notre fiche de pré-inscription pour un entretien d'orientation."
                            : "💡 Need individual guidance? Tell us more about your background during pre-registration to organize an orientation."}
                        </span>
                      </div>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          );
        })}

        {/* Empty Search results layout */}
        {filteredFaqs.length === 0 && (
          <div className="text-center py-12 px-4 border border-dashed border-neutral-200 rounded-2xl bg-neutral-50/50">
            <HelpCircle className="w-8 h-8 text-neutral-300 mx-auto mb-2" />
            <p className="text-sm font-bold text-neutral-700">
              {currentLanguage === 'fr' ? 'Aucun résultat trouvé' : 'No matches found'}
            </p>
            <p className="text-xs text-neutral-400 mt-1">
              {currentLanguage === 'fr' 
                ? 'Essayez de simplifier vos termes de recherche ou de changer de catégorie.' 
                : 'Try simplifying your keywords or checking another category.'}
            </p>
          </div>
        )}
      </div>
    </div>
  );
};
