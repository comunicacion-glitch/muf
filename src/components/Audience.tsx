import React from 'react';
import { Users, Sparkles, Globe, Heart, CheckCircle2 } from 'lucide-react';
import { useLanguage } from '../LanguageContext';

interface AudienceCardData {
  icon: React.ReactNode;
  titleEs: string;
  titleEn: string;
  audienceEs: string;
  audienceEn: string;
  badgeEs: string;
  badgeEn: string;
  badgeBg: string;
  badgeText: string;
  descriptionEs: string;
  descriptionEn: string;
  featuresEs: string[];
  featuresEn: string[];
  borderColor: string;
}

interface AudienceProps {
  onBuyTicketsClick: () => void;
}

export default function Audience({ onBuyTicketsClick }: AudienceProps) {
  const { t } = useLanguage();

  const audiences: AudienceCardData[] = [
    {
      icon: (
        <div className="w-16 h-16 rounded-2xl bg-brand-blue/10 text-brand-blue flex items-center justify-center mb-6">
          <Users className="w-8 h-8" />
        </div>
      ),
      titleEs: 'En Familia',
      titleEn: 'With Family',
      audienceEs: 'Para grandes y pequeños',
      audienceEn: 'For adults and children',
      badgeEs: 'EDUCATIVO Y DIVERTIDO',
      badgeEn: 'EDUCATIONAL & FUN',
      badgeBg: 'bg-brand-blue/10',
      badgeText: 'text-brand-blue',
      descriptionEs: 'Un plan original y enriquecedor donde niños, padres y abuelos juegan juntos, se ríen sin parar y aprenden qué desencadena la felicidad real.',
      descriptionEn: 'An original and enriching plan where children, parents, and grandparents play together, laugh non-stop, and learn what triggers real happiness.',
      featuresEs: [
        'Actividad 100% participativa',
        'Niños menores de 4 años gratis',
        'Fácil acceso con carritos de bebé',
        'Fomento del vínculo familiar'
      ],
      featuresEn: [
        '100% interactive activity',
        'Free admission for kids under 4',
        'Easy stroller access',
        'Fosters family bonding'
      ],
      borderColor: 'hover:border-brand-blue/30'
    },
    {
      icon: (
        <div className="w-16 h-16 rounded-2xl bg-brand-magenta/10 text-brand-magenta flex items-center justify-center mb-6">
          <Heart className="w-8 h-8 animate-pulse" />
        </div>
      ),
      titleEs: 'Adultos & Amigos',
      titleEn: 'Adults & Friends',
      audienceEs: 'Desconecta de la rutina',
      audienceEn: 'Disconnect from routine',
      badgeEs: 'PLAN ORIGINAL MADRID',
      badgeEn: 'UNIQUE MADRID PLAN',
      badgeBg: 'bg-brand-magenta/10',
      badgeText: 'text-brand-magenta',
      descriptionEs: 'El lugar perfecto para ir en pareja o con tu grupo de amigos. Haz fotos espectaculares, libera el estrés cotidiano y ríete como hace tiempo que no lo hacías.',
      descriptionEn: 'The perfect spot for couples or groups of friends. Take stunning photos, release daily stress, and laugh like you haven’t in a long time.',
      featuresEs: [
        'Gran plan para citas románticas',
        'Divertidísimo para grupos de amigos',
        'Escenarios altamente instagrameables',
        'Terapia antiestrés natural'
      ],
      featuresEn: [
        'Great idea for romantic dates',
        'Super fun for groups of friends',
        'Highly Instagrammable settings',
        'Natural anti-stress therapy'
      ],
      borderColor: 'hover:border-brand-magenta/30'
    },
    {
      icon: (
        <div className="w-16 h-16 rounded-2xl bg-brand-yellow/10 text-brand-dark flex items-center justify-center mb-6">
          <Globe className="w-8 h-8 text-brand-yellow" />
        </div>
      ),
      titleEs: 'Turistas',
      titleEn: 'Tourists & Visitors',
      audienceEs: 'La Madrid inmersiva',
      audienceEn: 'Immersive Madrid',
      badgeEs: 'CULTURA GLOBAL',
      badgeEn: 'GLOBAL CULTURAL EXPERIENCE',
      badgeBg: 'bg-brand-yellow/15',
      badgeText: 'text-brand-dark',
      descriptionEs: '¿Visitando Madrid? No te pierdas la atracción inmersiva que todo el mundo recomienda. No es necesario hablar español para disfrutar plenamente de la experiencia.',
      descriptionEn: 'Visiting Madrid? Don’t miss the immersive attraction everyone recommends. No need to speak Spanish to enjoy the full experience.',
      featuresEs: [
        'Ubicación ultra-céntrica (Cinco minutos de Atocha)',
        'Idioma no-barrera (experiencia visual/física)',
        'Ideal para todas las culturas',
        'Cerca del Metro Embajadores y Atocha'
      ],
      featuresEn: [
        'Prime central location (5 mins from Atocha)',
        'No language barrier (visual/sensory experience)',
        'Ideal for all international visitors',
        'Near Embajadores and Atocha Metro'
      ],
      borderColor: 'hover:border-brand-yellow/30'
    }
  ];

  return (
    <section id="grupos" className="pt-12 pb-24 bg-brand-surface relative overflow-hidden">
      
      {/* Dynamic Background Pattern */}
      <div className="absolute inset-0 bg-[radial-gradient(#e3007b_0.5px,transparent_0.5px)] [background-size:16px_16px] opacity-[0.015]" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Title */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="text-brand-blue font-black text-xs sm:text-sm tracking-widest uppercase bg-brand-blue/10 px-4 py-1.5 rounded-full inline-block mb-3">
            {t("UN PLAN PARA TODOS", "A PLAN FOR EVERYONE")}
          </span>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-black text-brand-dark tracking-tight leading-tight mb-4">
            {t("Un plan diferente en ", "A unique plan in ")}
            <span className="text-brand-blue">{t("pleno centro de Madrid", "the heart of Madrid")}</span>
          </h2>
          <p className="text-base sm:text-lg text-brand-gray font-medium">
            {t(
              "Tanto si vienes con niños, tu grupo de amigos de siempre, tu pareja o de visita turística, MÜF te garantiza risas y aprendizajes inolvidables.",
              "Whether you come with kids, your lifelong friends, your partner, or as a tourist, MÜF guarantees unforgettable laughter and insights."
            )}
          </p>
        </div>

        {/* 3-Column Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-16">
          {audiences.map((card, i) => {
            const title = t(card.titleEs, card.titleEn);
            const audienceText = t(card.audienceEs, card.audienceEn);
            const badge = t(card.badgeEs, card.badgeEn);
            const description = t(card.descriptionEs, card.descriptionEn);
            const features = t(card.featuresEs, card.featuresEn);

            return (
              <div
                key={i}
                className={`bg-white rounded-3xl p-8 border border-gray-100 shadow-[0_10px_40px_-15px_rgba(0,0,0,0.05)] hover:shadow-[0_25px_60px_-10px_rgba(0,0,0,0.12)] transform hover:-translate-y-2 transition-all duration-300 flex flex-col justify-between border-t-4 border-t-transparent ${card.borderColor}`}
              >
                <div>
                  {/* Header info */}
                  <div className="flex justify-between items-start mb-4">
                    {card.icon}
                    <span className={`text-[10px] font-black tracking-widest ${card.badgeBg} ${card.badgeText} px-3 py-1.5 rounded-md`}>
                      {badge}
                    </span>
                  </div>

                  <h3 className="text-2xl font-black text-brand-dark mb-1 tracking-tight">
                    {title}
                  </h3>
                  <span className="text-xs font-bold text-brand-magenta tracking-wide block mb-4 uppercase">
                    {audienceText}
                  </span>

                  <p className="text-sm text-brand-gray font-medium leading-relaxed mb-6">
                    {description}
                  </p>

                  {/* Features List */}
                  <div className="space-y-3 pt-6 border-t border-gray-50">
                    {(Array.isArray(features) ? features : []).map((feature, idx) => (
                      <div key={idx} className="flex items-start gap-2 text-xs font-semibold text-brand-dark">
                        <CheckCircle2 className="w-4.5 h-4.5 text-brand-magenta shrink-0" />
                        <span>{feature}</span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Individual CTA triggers Buy Tickets */}
                <div className="mt-8 pt-6">
                  <button
                    onClick={onBuyTicketsClick}
                    className="w-full py-3 px-4 rounded-2xl border-2 border-brand-dark hover:bg-brand-dark hover:text-white transition-all duration-200 cursor-pointer text-center flex flex-col items-center justify-center"
                  >
                    <span className="font-extrabold text-sm sm:text-base tracking-wider uppercase">
                      {t("Reservar entradas", "Book Tickets")}
                    </span>
                    <span className="text-xs sm:text-sm font-medium normal-case tracking-normal mt-0.5 opacity-90">
                      {t("sin gastos de gestión", "no booking fees")}
                    </span>
                  </button>
                </div>
              </div>
            );
          })}
        </div>


      </div>
    </section>
  );
}

