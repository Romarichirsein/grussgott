import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Calendar, ChevronLeft, ChevronRight, Clock, MapPin, Sparkles, Filter, Info, ShieldAlert } from 'lucide-react';
import { Language, CalendarEvent } from '../types';
import { calendarEvents, examSessions } from '../mockData';
import { translations } from '../translations';

interface CalendarSectionProps {
  currentLanguage: Language;
  onSelectEvent: (eventType: string) => void;
}

export const CalendarSection: React.FC<CalendarSectionProps> = ({ currentLanguage, onSelectEvent }) => {
  const t = translations[currentLanguage];
  const [activeFilter, setActiveFilter] = useState<'all' | 'level_start' | 'exam' | 'driving_class'>('all');
  const [selectedDate, setSelectedDate] = useState<string>('2026-06-02'); // Defaults to June 2nd event

  // June 2026 Calendar grid configuration
  // June 1st, 2026 is a Monday. June has 30 days.
  const daysInJune = 30;
  const startDayOffset = 1; // Monday (0=Sun, 1=Mon, 2=Tue...)
  
  const calendarDays = Array.from({ length: daysInJune }, (_, i) => {
    const dayNum = i + 1;
    const formattedDate = `2026-06-${dayNum.toString().padStart(2, '0')}`;
    const dayEvents = calendarEvents.filter(ev => ev.date === formattedDate);
    return {
      dayNum,
      formattedDate,
      events: dayEvents
    };
  });

  // Calculate grid cells including empty spaces from previous month
  const gridCells = [];
  for (let i = 0; i < startDayOffset; i++) {
    gridCells.push({ empty: true, dayNum: 0, formattedDate: '', events: [] });
  }
  gridCells.push(...calendarDays.map(d => ({ empty: false, ...d })));

  // Filter events according to chosen tab
  const filteredEventsForSelectedDate = calendarEvents.filter(ev => {
    if (ev.date !== selectedDate) return false;
    if (activeFilter === 'all') return true;
    return ev.type === activeFilter;
  });

  // Check if a day has events matching standard filters
  const getDayHighlightClass = (dayEvents: CalendarEvent[]) => {
    if (dayEvents.length === 0) return '';
    const hasLevels = dayEvents.some(ev => ev.type === 'level_start');
    const hasExams = dayEvents.some(ev => ev.type === 'exam');
    const hasDriving = dayEvents.some(ev => ev.type === 'driving_class');

    if (activeFilter !== 'all') {
      const matchesFilter = dayEvents.some(ev => ev.type === activeFilter);
      if (!matchesFilter) return '';
    }

    if (hasExams) return 'bg-blue-500/20 text-blue-900 border-b-4 border-blue-600 font-bold';
    if (hasLevels) return 'bg-emerald-500/20 text-emerald-950 border-b-4 border-emerald-600 font-bold';
    if (hasDriving) return 'bg-brand-maroon-300 text-brand-maroon-900 border-b-4 border-brand-maroon-700 font-bold';
    return 'bg-neutral-100 text-neutral-800 border-b-2 border-neutral-300';
  };

  const getEventBadgeStyles = (type: string) => {
    switch (type) {
      case 'level_start':
        return 'bg-emerald-100 text-emerald-800 border-emerald-200';
      case 'exam':
        return 'bg-blue-100 text-blue-800 border-blue-200';
      case 'driving_class':
        return 'bg-brand-maroon-100 text-brand-maroon-900 border-brand-maroon-200';
      default:
        return 'bg-neutral-100 text-neutral-800 border-neutral-200';
    }
  };

  return (
    <div className="bg-white rounded-3xl border border-neutral-100 shadow-[0_15px_40px_rgba(128,0,32,0.06)] overflow-hidden">
      {/* Header section with brand colors */}
      <div className="bg-gradient-to-r from-brand-maroon-800 via-brand-maroon-900 to-neutral-900 p-6 md:p-8 text-white relative">
        <div className="max-w-2xl text-left relative z-10">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 bg-brand-gold text-white text-[10px] uppercase font-mono tracking-wider rounded-full mb-3 shadow-[0_2px_10px_rgba(217,119,6,0.3)] font-bold">
            <Sparkles className="w-3.5 h-3.5" />
            <span>EXCLUSIF GRÜSS GOTT</span>
          </div>
          <h3 className="text-2xl md:text-3xl font-display font-bold tracking-tight">
            {t.calSectionTitle}
          </h3>
          <p className="text-xs md:text-sm text-brand-maroon-100 max-w-xl mt-2 leading-relaxed">
            {t.calSectionSubtitle}
          </p>
        </div>

        {/* Abstract graphics */}
        <div className="absolute right-6 top-6 opacity-10 hidden md:block">
          <Calendar className="w-32 h-32 text-brand-gold" />
        </div>
      </div>

      {/* Main interactive area */}
      <div className="p-6 md:p-8 grid grid-cols-1 lg:grid-cols-12 gap-8">
        {/* Calendar Column */}
        <div className="lg:col-span-7 space-y-6">
          {/* Calendar tab filters */}
          <div className="flex flex-wrap gap-2 pb-2 border-b border-neutral-100">
            <button
              onClick={() => setActiveFilter('all')}
              className={`px-3 py-1.5 text-xs font-display font-medium rounded-full border transition-all ${
                activeFilter === 'all'
                  ? 'bg-neutral-900 text-white border-neutral-900'
                  : 'bg-neutral-50 text-neutral-600 border-neutral-200 hover:bg-neutral-100'
              }`}
              id="filter-cal-all"
            >
              {t.calFilterAll}
            </button>
            <button
              onClick={() => setActiveFilter('level_start')}
              className={`px-3 py-1.5 text-xs font-display font-medium rounded-full border transition-all ${
                activeFilter === 'level_start'
                  ? 'bg-emerald-600 text-white border-emerald-600'
                  : 'bg-emerald-50 text-emerald-700 border-emerald-100 hover:bg-emerald-100'
              }`}
              id="filter-cal-levels"
            >
              🟢 {t.calFilterLevels}
            </button>
            <button
              onClick={() => setActiveFilter('exam')}
              className={`px-3 py-1.5 text-xs font-display font-medium rounded-full border transition-all ${
                activeFilter === 'exam'
                  ? 'bg-blue-600 text-white border-blue-600'
                  : 'bg-blue-50 text-blue-700 border-blue-100 hover:bg-blue-100'
              }`}
              id="filter-cal-exams"
            >
              🔵 {t.calFilterExams}
            </button>
            <button
              onClick={() => setActiveFilter('driving_class')}
              className={`px-3 py-1.5 text-xs font-display font-medium rounded-full border transition-all ${
                activeFilter === 'driving_class'
                  ? 'bg-brand-maroon-700 text-white border-brand-maroon-700'
                  : 'bg-brand-maroon-50 text-brand-maroon-800 border-brand-maroon-100 hover:bg-brand-maroon-100'
              }`}
              id="filter-cal-driving"
            >
              🔴 {t.calFilterDriving}
            </button>
          </div>

          {/* Month Indicator */}
          <div className="flex items-center justify-between px-2">
            <div className="flex items-center gap-2">
              <span className="w-3 h-3 bg-brand-gold rounded-full" />
              <h4 className="font-display font-bold text-lg text-neutral-800">
                {currentLanguage === 'fr' ? 'Juin 2026' : 'June 2026'}
              </h4>
            </div>
            <div className="flex gap-1.5">
              <button disabled className="p-1 px-2 text-xs border border-neutral-200 rounded text-neutral-300 cursor-not-allowed">
                Mai / May
              </button>
              <button disabled className="p-1 px-2 text-xs border border-neutral-200 rounded text-neutral-300 cursor-not-allowed">
                Juil / Jul
              </button>
            </div>
          </div>

          {/* Calendar Grid */}
          <div className="space-y-2">
            {/* Week days labels */}
            <div className="grid grid-cols-7 text-center text-xs font-mono font-bold text-neutral-400 py-2">
              <span>{currentLanguage === 'fr' ? 'Dim' : 'Sun'}</span>
              <span>{currentLanguage === 'fr' ? 'Lun' : 'Mon'}</span>
              <span>{currentLanguage === 'fr' ? 'Mar' : 'Tue'}</span>
              <span>{currentLanguage === 'fr' ? 'Mer' : 'Wed'}</span>
              <span>{currentLanguage === 'fr' ? 'Jeu' : 'Thu'}</span>
              <span>{currentLanguage === 'fr' ? 'Ven' : 'Fri'}</span>
              <span>{currentLanguage === 'fr' ? 'Sam' : 'Sat'}</span>
            </div>

            {/* Grid days */}
            <div className="grid grid-cols-7 gap-1 md:gap-2">
              {gridCells.map((cell, idx) => {
                if (cell.empty) {
                  return <div key={`empty-${idx}`} className="aspect-square bg-neutral-50/40 rounded-xl" />;
                }

                const isSelected = selectedDate === cell.formattedDate;
                const highlightClass = getDayHighlightClass(cell.events);
                const hasEvents = cell.events.length > 0;

                return (
                  <button
                    key={`day-${cell.dayNum}`}
                    onClick={() => {
                      if (cell.formattedDate) {
                        setSelectedDate(cell.formattedDate);
                      }
                    }}
                    className={`aspect-square relative rounded-xl border border-neutral-100/80 flex flex-col items-center justify-between p-1.5 md:p-2.5 transition-all text-xs cursor-pointer ${
                      isSelected 
                        ? 'bg-neutral-900 border-neutral-900 text-white shadow-lg ring-2 ring-brand-gold/60' 
                        : highlightClass || 'bg-neutral-50/50 text-neutral-700 hover:bg-neutral-100 hover:border-neutral-200'
                    }`}
                  >
                    <span className="font-semibold">{cell.dayNum}</span>
                    
                    {/* Tiny dots indicator */}
                    {hasEvents && !isSelected && (
                      <div className="flex gap-0.5 justify-center mt-auto w-full">
                        {cell.events.map((ev, i) => (
                          <span
                            key={i}
                            className={`w-1.5 h-1.5 rounded-full ${
                              ev.type === 'level_start' 
                                ? 'bg-emerald-600' 
                                : ev.type === 'exam' 
                                ? 'bg-blue-600' 
                                : 'bg-brand-maroon-700'
                            }`}
                          />
                        ))}
                      </div>
                    )}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Color Guides Legend */}
          <div className="p-4 bg-neutral-50 rounded-2xl flex flex-wrap gap-4 text-[11px] font-mono text-neutral-500 border border-neutral-100 font-bold uppercase tracking-wide">
            <div className="flex items-center gap-1.5">
              <span className="w-3 h-3 rounded bg-emerald-500/20 border border-emerald-500" />
              <span>{currentLanguage === 'fr' ? 'Début de rentrée Allemand' : 'German class launch'}</span>
            </div>
            <div className="flex items-center gap-1.5">
              <span className="w-3 h-3 rounded bg-blue-500/20 border border-blue-500" />
              <span>{currentLanguage === 'fr' ? 'Examen Goethe / ÖSD' : 'Certificate Exams'}</span>
            </div>
            <div className="flex items-center gap-1.5">
              <span className="w-3 h-3 rounded bg-brand-maroon-100 border border-brand-maroon-700" />
              <span>{currentLanguage === 'fr' ? 'Session Auto-école' : 'Driving School Releases'}</span>
            </div>
          </div>
        </div>

        {/* Dynamic Detail Panel Column */}
        <div className="lg:col-span-5 flex flex-col justify-between">
          <div className="space-y-4">
            <div className="flex items-center gap-2 border-b pb-2">
              <Info className="w-5 h-5 text-brand-maroon-700" />
              <h4 className="font-display font-bold text-base text-neutral-800">
                {t.calDetailTitle}
              </h4>
            </div>

            {/* Event listings */}
            <div className="space-y-3">
              {filteredEventsForSelectedDate.length > 0 ? (
                filteredEventsForSelectedDate.map((ev, index) => (
                  <motion.div
                    key={ev.id}
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: index * 0.1 }}
                    className="p-5 rounded-2xl border border-neutral-100 shadow-sm bg-neutral-50/50 space-y-3 hover:shadow-md transition-shadow relative overflow-hidden"
                  >
                    {/* Type badge */}
                    <div className="flex items-center justify-between">
                      <span className={`px-2.5 py-0.5 text-[9px] uppercase tracking-wider font-mono font-bold rounded-full border ${getEventBadgeStyles(ev.type)}`}>
                        {ev.type === 'level_start' ? t.calTypeLevelStart : ev.type === 'exam' ? t.calTypeExam : t.calTypeDriving}
                      </span>
                      <span className="text-[10px] font-mono font-bold text-neutral-400">
                        {ev.date}
                      </span>
                    </div>

                    {/* Title */}
                    <h5 className="font-display font-bold text-sm text-neutral-900">
                      {currentLanguage === 'fr' ? ev.titleFr : ev.titleEn}
                    </h5>

                    {/* Description */}
                    {ev.descriptionFr && (
                      <p className="text-xs text-neutral-500 leading-relaxed font-sans">
                        {currentLanguage === 'fr' ? ev.descriptionFr : ev.descriptionEn}
                      </p>
                    )}

                    {/* Meta info location */}
                    <div className="flex items-center gap-3 text-[11px] font-mono text-neutral-500 pt-2 border-t border-neutral-100">
                      <div className="flex items-center gap-1">
                        <Clock className="w-3.5 h-3.5 text-neutral-400" />
                        <span>08:00 & 17:00</span>
                      </div>
                      <div className="flex items-center gap-1">
                        <MapPin className="w-3.5 h-3.5 text-neutral-400" />
                        <span>Biyem-Assi Campus</span>
                      </div>
                    </div>
                  </motion.div>
                ))
              ) : (
                <div className="py-12 text-center text-neutral-400 flex flex-col items-center justify-center space-y-3">
                  <Calendar className="w-10 h-10 text-neutral-300 animate-pulse" />
                  <p className="text-xs max-w-xs mx-auto text-neutral-400">
                    {t.calPlaceholderText}
                  </p>
                </div>
              )}
            </div>
          </div>

          {/* Quick interactive CTA block */}
          <div className="mt-6 p-4 bg-brand-maroon-50 border border-brand-maroon-100/30 rounded-2xl flex items-center justify-between">
            <div className="text-left">
              <span className="text-[9px] uppercase tracking-widest text-brand-maroon-800 font-mono font-bold">
                {currentLanguage === 'fr' ? 'Guichet ouvert' : 'Front Desk Open'}
              </span>
              <p className="text-[11px] font-semibold text-brand-maroon-900 mt-0.5">
                +237 696-536-805
              </p>
            </div>
            <button
              onClick={() => onSelectEvent(activeFilter === 'driving_class' ? 'driving_b' : 'german_a1')}
              className="px-4 py-2 bg-brand-maroon-800 text-white rounded-lg hover:bg-brand-maroon-900 text-xs font-display font-bold uppercase tracking-wider shadow transition-all cursor-pointer"
            >
              {t.examRegisterBtn}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
