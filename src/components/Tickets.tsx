import React, { useState } from 'react';
import { 
  Check, 
  Ticket, 
  Users, 
  Mail, 
  ArrowRight, 
  Sparkles, 
  HeartHandshake, 
  CalendarDays, 
  ShieldCheck, 
  Zap, 
  Star,
  Flame
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { useLanguage } from '../LanguageContext';

interface TicketOptionData {
  id: string;
  titleEs: string;
  titleEn: string;
  subtitleBadgeEs: string;
  subtitleBadgeEn: string;
  badgeType: 'star-general' | 'star-familiar' | 'accessible' | 'vip';
  icon: typeof Ticket;
  iconBg: string;
  iconColor: string;
  cardClasses: string;
  pillBadgeEs: string;
  pillBadgeEn: string;
  pillBg: string;
  pillText: string;
  weekdayPriceNum: number;
  weekendPriceNum: number;
  weekdayPriceStr: string;
  weekendPriceStr: string;
  isGeneralStar?: boolean;
  isFamilyStar?: boolean;
  isVip?: boolean;
  targetAudienceEs: string;
  targetAudienceEn: string;
  highlightBoxEs: string;
  highlightBoxEn: string;
  conditionsEs: string;
  conditionsEn: string;
  featuresEs: string[];
  featuresEn: string[];
  ctaTextEs: string;
  ctaTextEn: string;
  ctaBg: string;
}

interface TicketsProps {
  onBuyTicketsClick: (ticketType?: string) => void;
}

export default function Tickets({ onBuyTicketsClick }: TicketsProps) {
  const { t } = useLanguage();
  const [dayType, setDayType] = useState<'weekday' | 'weekend'>('weekend');

  const options: TicketOptionData[] = [
    {
      id: 'general',
      titleEs: 'Entrada General',
      titleEn: 'General Admission',
      subtitleBadgeEs: '⭐ ENTRADA ESTRELLA · MÁS VENDIDA',
      subtitleBadgeEn: '⭐ STAR TICKET · BEST SELLER',
      badgeType: 'star-general',
      icon: Ticket,
      iconBg: 'bg-brand-blue/15',
      iconColor: 'text-brand-blue',
      cardClasses: 'border-3 border-brand-blue shadow-[0_25px_60px_rgba(0,158,227,0.25)] ring-4 ring-brand-blue/20 bg-gradient-to-b from-blue-50/30 via-white to-white transform lg:-translate-y-4',
      pillBadgeEs: '🔥 ENTRADA ESTRELLA · GENERAL',
      pillBadgeEn: '🔥 STAR TICKET · GENERAL',
      pillBg: 'bg-gradient-to-r from-brand-blue via-sky-500 to-brand-blue text-white',
      pillText: 'text-white',
      weekdayPriceNum: 16,
      weekendPriceNum: 17,
      weekdayPriceStr: '16 €',
      weekendPriceStr: '17 €',
      isGeneralStar: true,
      targetAudienceEs: 'Adultos, jóvenes y público general (+13 años)',
      targetAudienceEn: 'Adults, youth and general public (13+ yrs)',
      highlightBoxEs: '✨ Tarifa estrella preferida para público general y visitas individuales',
      highlightBoxEn: '✨ Featured star rate for general admission & individual visits',
      conditionsEs: 'Menores de 4 años entran GRATIS. *Sin gastos de gestión extra.',
      conditionsEn: 'Children under 4 enter FREE. *No extra booking fees.',
      featuresEs: [
        'Acceso completo e ilimitado a las +20 salas inmersivas',
        'Pista de baile en Disco Feliz y Risoterapia en directo',
        'Prueba oficial en la cabina del Felicitador facial',
        'Gafas VR inmersivas incluidas en el recorrido',
        'Acceso libre al taller oficial de la Felicidad (12:00 y 18:00 h)',
      ],
      featuresEn: [
        'Unlimited access to all 20+ immersive rooms',
        'Dance floor at Happy Disco & live laughter therapy',
        'Smile Booth facial recognition happiness scan',
        'Immersive VR goggles included in tour',
        'Free access to official workshop (12:00 & 18:00 h)',
      ],
      ctaTextEs: 'Comprar Entrada General',
      ctaTextEn: 'Buy General Ticket',
      ctaBg: 'bg-brand-blue hover:bg-sky-600 text-white shadow-[0_10px_25px_rgba(0,158,227,0.4)]',
    },
    {
      id: 'familiar',
      titleEs: 'Pack Familiar',
      titleEn: 'Family Pack',
      subtitleBadgeEs: '⭐ ENTRADA ESTRELLA · PACK FAMILIAR',
      subtitleBadgeEn: '⭐ STAR TICKET · FAMILY PACK',
      badgeType: 'star-familiar',
      icon: Users,
      iconBg: 'bg-brand-magenta/15',
      iconColor: 'text-brand-magenta',
      cardClasses: 'border-3 border-brand-magenta shadow-[0_25px_60px_rgba(227,0,123,0.25)] ring-4 ring-brand-magenta/20 bg-gradient-to-b from-pink-50/30 via-white to-white transform lg:-translate-y-4',
      pillBadgeEs: '⭐ ENTRADA ESTRELLA · FAMILIAR',
      pillBadgeEn: '⭐ STAR TICKET · FAMILY',
      pillBg: 'bg-gradient-to-r from-brand-yellow via-amber-300 to-brand-yellow text-brand-dark',
      pillText: 'text-brand-dark',
      weekdayPriceNum: 14,
      weekendPriceNum: 15,
      weekdayPriceStr: '14 €',
      weekendPriceStr: '15 €',
      isFamilyStar: true,
      targetAudienceEs: 'Entrada Familiar para grupos de 2 a 5 personas con mín. 1 niño/a (4-12 años)',
      targetAudienceEn: 'Family Ticket for groups of 2 to 5 people with min. 1 child (4-12 yrs)',
      highlightBoxEs: '👨‍👩‍👧‍👦 Ahorro familiar directo para familias de 2 a 5 personas',
      highlightBoxEn: '👨‍👩‍👧‍👦 Direct family savings for families of 2 to 5 people',
      conditionsEs: 'Precio por persona. Mínimo 1 niño/a (4 a 12 años). Ahorro familiar garantizado.',
      conditionsEn: 'Price per person. Minimum 1 child (4 to 12 years). Guaranteed family savings.',
      featuresEs: [
        'Tarifa especial con descuento directo para familias y grupos',
        'Válido para grupos de 2 a 5 con mín. un niño/a (4-12 años)',
        'Acceso ilimitado a todas las experiencias interactivas',
        'Espacio 100% adaptado para carritos de bebé y taquillas',
        'Acceso al taller oficial del Museo (12:00 y 18:00 h)',
      ],
      featuresEn: [
        'Discounted rate for families and groups',
        'Valid for groups of 2 to 5 with min. 1 child (4-12 yrs)',
        'Full unlimited access to all interactive experiences',
        '100% stroller friendly venue & lockers',
        'Access to official Museum workshop (12:00 & 18:00 h)',
      ],
      ctaTextEs: 'Reservar Entrada Familiar',
      ctaTextEn: 'Book Family Ticket',
      ctaBg: 'bg-brand-magenta hover:bg-pink-600 text-white shadow-[0_10px_25px_rgba(227,0,123,0.4)]',
    },
    {
      id: 'reducida',
      titleEs: 'Entrada Reducida',
      titleEn: 'Reduced Ticket',
      subtitleBadgeEs: 'TARIFA REDUCIDA & ACCESIBLE',
      subtitleBadgeEn: 'REDUCED & ACCESSIBLE RATE',
      badgeType: 'accessible',
      icon: HeartHandshake,
      iconBg: 'bg-emerald-500/10',
      iconColor: 'text-emerald-600',
      cardClasses: 'border border-emerald-500/30 shadow-[0_12px_35px_rgba(16,185,129,0.08)] bg-white hover:border-emerald-500/50',
      pillBadgeEs: 'REDUCIDA & ACCESIBLE',
      pillBadgeEn: 'REDUCED & ACCESSIBLE',
      pillBg: 'bg-emerald-100 text-emerald-800',
      pillText: 'text-emerald-800',
      weekdayPriceNum: 14,
      weekendPriceNum: 15,
      weekdayPriceStr: '14 €',
      weekendPriceStr: '15 €',
      targetAudienceEs: 'Niños (4-12), +65, estudiantes, carnet joven, y Personas con discapacidad y acompañante (13,50€ c/u)',
      targetAudienceEn: 'Kids (4-12), 65+, students, youth card, and People with disability and companion (€13.50 each)',
      highlightBoxEs: '♿ Personas con discapacidad y acompañante (13,50€ c/u)',
      highlightBoxEn: '♿ People with disability and companion (€13.50 each)',
      conditionsEs: 'Acreditación oficial en taquilla. Personas con discapacidad y acompañante (13,50€ c/u).',
      conditionsEn: 'Official ID required at check-in. People with disability and companion (€13.50 each).',
      featuresEs: [
        'Niños de 4 a 12 años y mayores de 65 / jubilados',
        'Estudiantes universitarios, profesores y carnet joven',
        'Personas con discapacidad y acompañante (13,50€ c/u)',
        'Personas en situación de desempleo acreditadas',
        'Espacio 100% accesible y adaptado + taller oficial',
      ],
      featuresEn: [
        'Children 4-12 yrs and seniors 65+ / retirees',
        'University students, teachers and youth card',
        'People with disability and companion (€13.50 each)',
        'Accredited job seekers',
        '100% accessible & adapted space + workshop',
      ],
      ctaTextEs: 'Comprar Reducida',
      ctaTextEn: 'Buy Reduced Ticket',
      ctaBg: 'bg-emerald-700 hover:bg-emerald-800 text-white shadow-sm',
    },
    {
      id: 'happiness',
      titleEs: 'Visita guiada + 5 Happiness Experiences (75 minutos)',
      titleEn: 'Guided Tour + 5 Happiness Experiences (75 minutes)',
      subtitleBadgeEs: 'EXPERIENCIA GUIADA VIP',
      subtitleBadgeEn: 'VIP GUIDED EXPERIENCE',
      badgeType: 'vip',
      icon: Sparkles,
      iconBg: 'bg-gradient-to-br from-amber-400/20 via-pink-500/20 to-purple-500/20',
      iconColor: 'text-brand-magenta',
      cardClasses: 'border-2 border-purple-300 shadow-[0_20px_50px_rgba(168,85,247,0.16)] bg-gradient-to-b from-purple-50/40 via-white to-white hover:border-purple-400',
      pillBadgeEs: '✨ VIP GUIADA · 29€',
      pillBadgeEn: '✨ VIP GUIDED · €29',
      pillBg: 'bg-gradient-to-r from-purple-950 via-brand-dark to-purple-900 text-brand-yellow',
      pillText: 'text-brand-yellow',
      weekdayPriceNum: 29,
      weekendPriceNum: 29,
      weekdayPriceStr: '29 €',
      weekendPriceStr: '29 €',
      isVip: true,
      targetAudienceEs: 'Experiencia única liderada por Pablo Claver, psicólogo y Director del MUF o nuestro staff',
      targetAudienceEn: 'Unique experience led by Pablo Claver, psychologist and Director of MUF or our staff',
      highlightBoxEs: '💎 Visita guiada VIP en grupos reducidos (máx. 15 pers.)',
      highlightBoxEn: '💎 VIP guided tour in small groups (max. 15 people)',
      conditionsEs: 'Aforo exclusivo limitado por pase. Incluye dinámicas guiadas y acceso total.',
      conditionsEn: 'Exclusive limited capacity per slot. Includes guided dynamics and total access.',
      featuresEs: [
        'Visita guiada de 75 minutos con Pablo Claver o uno de nuestros dinamizadores especializados.',
        'Una visita divertida y participativa, tanto si ya has visitado el Museo como si es tu primera vez, para reír, conectar y entrenar tu felicidad.',
        '5 Happiness Experiences exclusivas y participativas: risoterapia, abrazoterapia, el sabor de la felicidad, conexión humana y FeliciDAR.',
        'Grupos reducidos, con participación real (máximo 15 personas).',
        'Herramientas prácticas para activar emociones positivas en tu día a día.',
        'Acceso libre al museo al finalizar la actividad, todo el tiempo que quieras.',
        'Para adultos y menores a partir de 10 años.',
        '¡Una experiencia que está encantando a quienes ya la han vivido!',
      ],
      featuresEn: [
        '75-minute guided tour with Pablo Claver or one of our specialized facilitators.',
        'A fun and participatory visit, whether you have visited the Museum before or it is your first time, to laugh, connect and train your happiness.',
        '5 exclusive and participatory Happiness Experiences: laughter therapy, hug therapy, the taste of happiness, human connection and FeliciDAR.',
        'Small groups with real participation (maximum 15 people).',
        'Practical tools to activate positive emotions in your daily life.',
        'Free access to the museum after the activity for as long as you want.',
        'For adults and children aged 10 and over.',
        'An experience that everyone who has already lived it is loving!',
      ],
      ctaTextEs: 'HAPPINESS EXPERIENCE',
      ctaTextEn: 'HAPPINESS EXPERIENCE',
      ctaBg: 'bg-gradient-to-r from-purple-950 to-brand-dark hover:from-purple-900 hover:to-gray-900 text-brand-yellow shadow-md',
    },
  ];

  return (
    <section id="tarifas" className="py-24 bg-gradient-to-b from-brand-bg via-white to-brand-blue/5 relative overflow-hidden">
      
      {/* Decorative Atmospheric Glows */}
      <div className="absolute top-10 left-1/2 -translate-x-1/2 w-[800px] h-[500px] bg-gradient-to-r from-brand-yellow/15 via-brand-magenta/10 to-brand-blue/15 rounded-full blur-3xl pointer-events-none -z-10" />
      <div className="absolute bottom-20 left-10 w-72 h-72 bg-brand-magenta/10 rounded-full blur-3xl pointer-events-none -z-10" />
      <div className="absolute bottom-10 right-10 w-72 h-72 bg-brand-blue/10 rounded-full blur-3xl pointer-events-none -z-10" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-10">
          <div className="inline-flex items-center gap-2 bg-brand-magenta/10 border border-brand-magenta/20 px-4 py-1.5 rounded-full mb-3 shadow-xs">
            <Sparkles className="w-3.5 h-3.5 text-brand-magenta" />
            <span className="text-brand-magenta font-black text-xs sm:text-sm tracking-widest uppercase">
              {t("PRECIOS OFICIALES Y TARIFAS MÜF", "OFFICIAL TICKETS & RATES")}
            </span>
          </div>
          
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-black text-brand-dark tracking-tight leading-tight mb-4">
            {t("Elige tu entrada y", "Choose your ticket and")}{' '}
            <span className="text-brand-magenta">{t("reserva tu sonrisa", "book your smile")}</span>
          </h2>
          
          <p className="text-sm sm:text-base md:text-lg text-brand-gray font-medium leading-relaxed">
            {t(
              dayType === 'weekend'
                ? "Nuestras dos entradas estrella más elegidas son la Entrada General y el Pack Familiar, con opciones reducidas para todos los públicos."
                : "Nuestras dos entradas estrella más elegidas son la Entrada General y el Pack Familiar, con opciones reducidas y la experiencia guiada VIP Happiness.",
              dayType === 'weekend'
                ? "Our two featured star tickets are General Admission and Family Pack, alongside reduced options for everyone."
                : "Our two featured star tickets are General Admission and Family Pack, alongside reduced options and VIP guided Happiness experience."
            )}
          </p>
        </div>

        {/* Day-Type Interactive Segmented Switch */}
        <div className="flex justify-center mb-12">
          <div className="bg-white p-1.5 rounded-2xl border border-gray-200/80 shadow-[0_10px_30px_rgba(0,0,0,0.06)] flex items-center relative max-w-xl w-full">
            
            {/* Weekday Button */}
            <button
              onClick={() => setDayType('weekday')}
              className={`flex-1 py-3 px-3 sm:px-5 rounded-xl font-bold text-xs sm:text-sm transition-all duration-300 relative z-10 flex items-center justify-center gap-2 cursor-pointer ${
                dayType === 'weekday'
                  ? 'text-white shadow-md'
                  : 'text-brand-gray hover:text-brand-dark'
              }`}
            >
              {dayType === 'weekday' && (
                <motion.div
                  layoutId="activeDayPill"
                  className="absolute inset-0 bg-brand-dark rounded-xl -z-10 shadow-md"
                  transition={{ type: "spring", bounce: 0.2, duration: 0.5 }}
                />
              )}
              <CalendarDays className="w-4 h-4 shrink-0" />
              <div className="flex flex-col sm:flex-row sm:items-center sm:gap-1.5 text-center sm:text-left">
                <span>{t("Lunes a Viernes", "Monday to Friday")}</span>
                <span className={`text-[10px] font-normal sm:text-xs opacity-80 ${dayType === 'weekday' ? 'text-brand-yellow' : 'text-brand-gray'}`}>
                  {t("(Días lectivos)", "(School days)")}
                </span>
              </div>
            </button>

            {/* Weekend / Holidays Button */}
            <button
              onClick={() => setDayType('weekend')}
              className={`flex-1 py-3 px-3 sm:px-5 rounded-xl font-bold text-xs sm:text-sm transition-all duration-300 relative z-10 flex items-center justify-center gap-2 cursor-pointer ${
                dayType === 'weekend'
                  ? 'text-white shadow-md'
                  : 'text-brand-gray hover:text-brand-dark'
              }`}
            >
              {dayType === 'weekend' && (
                <motion.div
                  layoutId="activeDayPill"
                  className="absolute inset-0 bg-brand-magenta rounded-xl -z-10 shadow-md shadow-brand-magenta/30"
                  transition={{ type: "spring", bounce: 0.2, duration: 0.5 }}
                />
              )}
              <Zap className="w-4 h-4 shrink-0 text-brand-yellow" />
              <div className="flex flex-col sm:flex-row sm:items-center sm:gap-1.5 text-center sm:text-left">
                <span>{t("Fines de semana", "Weekends & Holidays")}</span>
                <span className={`text-[10px] font-normal sm:text-xs opacity-80 ${dayType === 'weekend' ? 'text-white' : 'text-brand-gray'}`}>
                  {t("(Festivos)", "(Holidays)")}
                </span>
              </div>
            </button>

          </div>
        </div>

        {/* Pricing Cards: 3 columns centered on weekend (Happiness Experience is weekday only), 4 cols on weekdays */}
        <div className={`grid grid-cols-1 md:grid-cols-2 ${dayType === 'weekend' ? 'lg:grid-cols-3 max-w-5xl' : 'lg:grid-cols-4 max-w-7xl'} mx-auto gap-6 items-stretch mb-14 pt-4`}>
          {options
            .filter((opt) => !(dayType === 'weekend' && (opt.id === 'happiness' || opt.isVip)))
            .map((option) => {
            const Icon = option.icon;
            const title = t(option.titleEs, option.titleEn);
            const audience = t(option.targetAudienceEs, option.targetAudienceEn);
            const highlightBox = t(option.highlightBoxEs, option.highlightBoxEn);
            const conditions = t(option.conditionsEs, option.conditionsEn);
            const features = t(option.featuresEs, option.featuresEn);
            const ctaText = t(option.ctaTextEs, option.ctaTextEn);
            const currentPrice = dayType === 'weekday' ? option.weekdayPriceStr : option.weekendPriceStr;
            const otherPriceText = option.isVip
              ? t("Exclusivo entre semana", "Weekdays only")
              : option.id === 'reducida'
              ? t(`Personas con discapacidad y acompañante (13,50€ c/u)`, `Disability & companion: €13.50 each`)
              : dayType === 'weekday'
              ? t(`Fin de semana: ${option.weekendPriceStr}`, `Weekends: ${option.weekendPriceStr}`)
              : t(`Días lectivos: ${option.weekdayPriceStr}`, `School days: ${option.weekdayPriceStr}`);

            return (
              <div
                key={option.id}
                className={`rounded-[32px] p-6 sm:p-7 relative flex flex-col justify-between transition-all duration-300 ${option.cardClasses}`}
              >
                {/* Floating Top Badge */}
                {option.pillBadgeEs && (
                  <div className={`absolute -top-4 left-1/2 -translate-x-1/2 ${option.pillBg} ${option.pillText} text-[10px] font-black tracking-widest uppercase px-4 py-1.5 rounded-full shadow-lg flex items-center gap-1.5 border-2 border-white whitespace-nowrap z-30`}>
                    {option.isGeneralStar && <Flame className="w-3.5 h-3.5 text-brand-yellow fill-brand-yellow animate-pulse" />}
                    {option.isFamilyStar && <Star className="w-3.5 h-3.5 fill-brand-dark text-brand-dark" />}
                    {option.isVip && <Sparkles className="w-3.5 h-3.5 text-brand-yellow" />}
                    {t(option.pillBadgeEs, option.pillBadgeEn || '')}
                  </div>
                )}

                <div>
                  {/* Top Icon & Title */}
                  <div className="text-center pt-3 pb-4">
                    <div className={`w-14 h-14 rounded-2xl ${option.iconBg} ${option.iconColor} flex items-center justify-center mx-auto mb-3 shadow-xs`}>
                      <Icon className="w-7 h-7" />
                    </div>

                    <h3 className="text-lg sm:text-xl font-black text-brand-dark tracking-tight leading-snug mb-1">
                      {title}
                    </h3>

                    {/* Subtitle Badge */}
                    <span className={`inline-block text-[9px] font-black tracking-wider uppercase px-2.5 py-1 rounded-lg mb-2 ${
                      option.id === 'general'
                        ? 'bg-brand-blue/15 text-brand-blue border border-brand-blue/30 font-black'
                        : option.id === 'familiar' 
                        ? 'bg-brand-magenta/15 text-brand-magenta border border-brand-magenta/30 font-black' 
                        : option.id === 'happiness' || option.id === 'happyness' || option.id === 'happynest'
                        ? 'bg-purple-900/15 text-purple-950 border border-purple-300 font-bold'
                        : 'bg-emerald-50 text-emerald-800 border border-emerald-200 font-bold'
                    }`}>
                      {t(option.subtitleBadgeEs, option.subtitleBadgeEn)}
                    </span>
                    
                    <p className="text-[11px] sm:text-xs text-brand-gray font-semibold min-h-[32px] sm:min-h-[36px] flex items-center justify-center leading-tight">
                      {audience}
                    </p>
                  </div>

                  {/* Main Price Tag Box */}
                  <div className={`py-5 text-center rounded-2xl my-4 border ${
                    option.isGeneralStar
                      ? 'bg-gradient-to-b from-brand-blue/15 to-sky-50/50 border-brand-blue/30 shadow-inner'
                      : option.isFamilyStar
                      ? 'bg-gradient-to-b from-brand-yellow/20 to-pink-50/50 border-brand-magenta/30 shadow-inner' 
                      : option.isVip
                      ? 'bg-gradient-to-b from-purple-50/70 to-pink-50/40 border-purple-200'
                      : 'bg-gray-50/80 border-gray-200'
                  }`}>
                    <div className="text-[10px] uppercase font-bold text-brand-gray tracking-wider mb-0.5">
                      {option.isVip
                        ? t("Tarifa Guiada VIP", "VIP Guided Rate")
                        : dayType === 'weekday' 
                        ? t("Tarifa Días Lectivos", "School Days Rate")
                        : t("Tarifa Fin de Semana / Festivos", "Weekend & Holiday Rate")
                      }
                    </div>

                    <AnimatePresence mode="wait">
                      <motion.div
                        key={dayType + option.id}
                        initial={{ opacity: 0, y: 8, scale: 0.95 }}
                        animate={{ opacity: 1, y: 0, scale: 1 }}
                        exit={{ opacity: 0, y: -8, scale: 0.95 }}
                        transition={{ duration: 0.2 }}
                        className="flex flex-col items-center justify-center text-brand-dark"
                      >
                        <div className="flex items-baseline justify-center">
                          <span className={`text-4xl sm:text-5xl font-black tracking-tight ${
                            option.isGeneralStar 
                              ? 'text-brand-blue' 
                              : option.isFamilyStar 
                              ? 'text-brand-magenta' 
                              : option.isVip
                              ? 'text-purple-950'
                              : 'text-brand-dark'
                          }`}>
                            {currentPrice.replace(' €', '')}
                          </span>
                          <span className="text-2xl font-black ml-1 text-brand-dark">€</span>
                          <span className="text-xs text-brand-gray font-bold ml-1.5">{t("/ pers.", "/ person")}</span>
                        </div>
                      </motion.div>
                    </AnimatePresence>

                    {/* Secondary Price Comparison Pill */}
                    <div className="mt-2 inline-flex items-center gap-1 bg-white px-2.5 py-0.5 rounded-full border border-gray-200 text-[10px] text-brand-gray font-medium shadow-xs">
                      <span>{otherPriceText}</span>
                    </div>
                  </div>

                  {/* Highlight Callout Box */}
                  <div className={`mb-3.5 px-3 py-2 rounded-xl text-center shadow-xs border ${
                    option.isGeneralStar
                      ? 'bg-brand-blue/10 border-brand-blue/30 text-brand-blue font-black'
                      : option.isFamilyStar
                      ? 'bg-brand-yellow/25 border-brand-yellow/50 text-brand-dark font-black'
                      : option.isVip
                      ? 'bg-purple-900/10 border-purple-200 text-purple-950 font-bold'
                      : 'bg-emerald-50 border-emerald-200 text-emerald-800 font-bold'
                  }`}>
                    <span className="text-[11px] leading-tight block">
                      {highlightBox}
                    </span>
                  </div>

                  {/* Conditions brief */}
                  <div className="pb-3 text-center">
                    <p className="text-[11px] text-brand-dark/70 font-semibold leading-relaxed min-h-[32px] sm:min-h-[36px] flex items-center justify-center">
                      {conditions}
                    </p>
                  </div>

                  {/* Features List */}
                  <ul className="space-y-2.5 py-3">
                    {(Array.isArray(features) ? features : []).map((feature, idx) => (
                      <li key={idx} className="flex items-start gap-2 text-left">
                        <div className={`w-4 h-4 rounded-full flex items-center justify-center shrink-0 mt-0.5 ${
                          option.isGeneralStar
                            ? 'bg-brand-blue/20 text-brand-blue'
                            : option.isFamilyStar 
                            ? 'bg-brand-magenta/20 text-brand-magenta' 
                            : option.isVip
                            ? 'bg-purple-600/20 text-purple-700'
                            : 'bg-emerald-500/20 text-emerald-700'
                        }`}>
                          <Check className="w-2.5 h-2.5 stroke-[3]" />
                        </div>
                        <span className="text-xs text-brand-dark font-medium leading-tight">
                          {feature}
                        </span>
                      </li>
                    ))}
                  </ul>

                  {/* VIP Schedule & Group Inquiry Box */}
                  {option.isVip && (
                    <div className="mt-3 p-3.5 rounded-2xl bg-purple-50/70 border border-purple-200 text-left text-[11px] leading-relaxed text-brand-dark">
                      <p>
                        {t("Esta experiencia está disponible los ", "This experience is available on ")}
                        <strong className="font-bold">
                          {t("miércoles a las 18:00 h y los viernes a las 18:30 h", "Wednesdays at 6:00 PM and Fridays at 6:30 PM")}
                        </strong>
                        {t(" en idioma español.", " in Spanish.")}
                      </p>
                      <p className="mt-2">
                        <strong className="font-bold">
                          {t(
                            "¿Sois más de 4 personas y os gustaría vivirla en otra fecha o idioma?",
                            "Are you a group of more than 4 people and would like to experience it on another date or language?"
                          )}
                        </strong>{" "}
                        {t("Escribe a:", "Write to:")}{" "}
                        <a
                          href="mailto:pablo.claver@museodelafelicidad.com"
                          className="text-red-500 underline font-semibold break-all hover:text-red-600"
                        >
                          pablo.claver@museodelafelicidad.com
                        </a>
                      </p>
                    </div>
                  )}
                </div>

                {/* Purchase Button */}
                <div className="pt-5 mt-auto">
                  <button
                    onClick={() => onBuyTicketsClick(option.id)}
                    className={`w-full py-3.5 px-4 rounded-2xl cursor-pointer transition-all duration-300 flex flex-col items-center justify-center hover:scale-102 active:scale-95 ${option.ctaBg}`}
                  >
                    <div className="flex items-center justify-center gap-2 font-extrabold text-sm tracking-wider uppercase">
                      <Ticket className="w-4 h-4" />
                      <span>{ctaText}</span>
                    </div>
                    <span className="text-[11px] font-medium normal-case tracking-normal mt-0.5 opacity-90 leading-tight">
                      {option.isVip
                        ? t("Exclusivo entre semana", "Weekdays only")
                        : t("sin gastos de gestión", "no booking fees")}
                    </span>
                  </button>
                </div>

              </div>
            );
          })}
        </div>

        {/* Group / Schools Special Inquiries Banner */}
        <div className="bg-gradient-to-r from-brand-dark via-gray-900 to-brand-dark rounded-3xl p-8 text-white relative overflow-hidden shadow-2xl border border-white/10">
          <div className="absolute right-0 top-0 w-96 h-96 bg-brand-magenta/10 rounded-full blur-3xl pointer-events-none" />
          
          <div className="relative z-10 flex flex-col md:flex-row items-center justify-between gap-6">
            <div className="text-center md:text-left max-w-2xl">
              <div className="inline-flex items-center gap-2 bg-white/10 px-3 py-1 rounded-full mb-3">
                <Users className="w-4 h-4 text-brand-yellow" />
                <span className="text-xs font-bold uppercase tracking-wider text-brand-yellow">
                  {t("GRUPOS Y COLEGIOS", "GROUPS & SCHOOLS")}
                </span>
              </div>
              <h3 className="text-2xl sm:text-3xl font-black mb-2 tracking-tight">
                {t("¿Vienes en grupo o con tu colegio?", "Visiting as a group or school?")}
              </h3>
              <p className="text-sm text-gray-300 font-normal leading-relaxed">
                {t(
                  "Precios especiales para grupos a partir de 10 personas, centros educativos, asociaciones y eventos corporativos con reserva anticipada.",
                  "Special pricing for groups of 10+ people, schools, educational centers and corporate team events."
                )}
              </p>
            </div>

            <a
              href="mailto:hola@museodelafelicidad.com?subject=Reserva%20Grupos%20Museo%20de%20la%20Felicidad"
              className="px-6 py-3.5 bg-brand-yellow hover:bg-amber-400 text-brand-dark font-black text-sm uppercase tracking-wider rounded-2xl transition-all shadow-lg hover:shadow-brand-yellow/30 flex items-center gap-2 shrink-0 cursor-pointer"
            >
              <Mail className="w-4 h-4 text-brand-dark" />
              <span>{t("Solicitar Info Grupos", "Request Group Info")}</span>
              <ArrowRight className="w-4 h-4" />
            </a>
          </div>
        </div>

        {/* Purchase Guarantee Pillars */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mt-10 max-w-4xl mx-auto text-center">
          <div className="flex items-center justify-center gap-2 text-xs font-semibold text-brand-dark/80 bg-white/60 p-3 rounded-2xl border border-gray-200/60 shadow-xs">
            <ShieldCheck className="w-4 h-4 text-emerald-600" />
            <span>{t("Precio mínimo oficial garantizado", "Official best price guaranteed")}</span>
          </div>
          <div className="flex items-center justify-center gap-2 text-xs font-semibold text-brand-dark/80 bg-white/60 p-3 rounded-2xl border border-gray-200/60 shadow-xs">
            <Zap className="w-4 h-4 text-brand-magenta" />
            <span>{t("Acceso instantáneo con código QR", "Instant access with digital QR")}</span>
          </div>
          <div className="flex items-center justify-center gap-2 text-xs font-semibold text-brand-dark/80 bg-white/60 p-3 rounded-2xl border border-gray-200/60 shadow-xs">
            <Sparkles className="w-4 h-4 text-brand-blue" />
            <span>{t("Cancelación gratuita hasta 24h antes", "Free cancellation up to 24h before")}</span>
          </div>
        </div>

      </div>
    </section>
  );
}
