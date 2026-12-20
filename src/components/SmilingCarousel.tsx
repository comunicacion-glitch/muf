import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ChevronLeft, ChevronRight, ArrowRight, Sparkles } from 'lucide-react';
import { useLanguage } from '../LanguageContext';

interface CarouselItemData {
  id: number;
  titleEs: string;
  titleEn: string;
  descEs: string;
  descEn: string;
  image: string;
  actionEs: string;
  actionEn: string;
}

const CAROUSEL_DATA: CarouselItemData[] = [
  {
    id: 1,
    titleEs: 'Los Armarios de la Verdad',
    titleEn: 'The Wardrobes of Truth',
    descEs: 'Cruza las puertas secretas de tus emociones. Una experiencia íntima de aceptación personal.',
    descEn: 'Cross the secret doors of your emotions. An intimate experience of self-acceptance.',
    image: 'https://www.museodelafelicidad.com/wp-content/uploads/2026/08/Museo-de-la-felicidad-Armario-de-la-Verdad.png',
    actionEs: '¡Descubrir!',
    actionEn: 'Discover!',
  },
  {
    id: 2,
    titleEs: '¡Cosas que nunca hice!',
    titleEn: 'Things I Never Did!',
    descEs: 'Desafía tus límites en nuestra sala de obstáculos lúdicos y tobogán.',
    descEn: 'Challenge your limits in our playful obstacle room and giant slide.',
    image: 'https://www.museodelafelicidad.com/wp-content/uploads/2026/08/Museo-de-la-felicidad-Tobogan.png',
    actionEs: '¡Atrévete!',
    actionEn: 'Dare!',
  },
  {
    id: 3,
    titleEs: 'Disco Feliz',
    titleEn: 'Happy Disco',
    descEs: 'Libera tensiones al ritmo de la música en nuestra pista de baile retro.',
    descEn: 'Release tension to the rhythm of music on our retro dance floor.',
    image: 'https://www.museodelafelicidad.com/wp-content/uploads/2026/08/Museo-de-la-felicidad-Disco-Feliz.png',
    actionEs: '¡A bailar!',
    actionEn: "Let's Dance!",
  },
  {
    id: 4,
    titleEs: 'Cosas que me hacen feliz',
    titleEn: 'Things That Make Me Happy',
    descEs: 'Interactúa con un espejo mágico gigante donde se proyectan las cosas que despiertan tu gratitud.',
    descEn: 'Interact with a giant magic mirror projecting things that spark your gratitude.',
    image: 'https://www.museodelafelicidad.com/wp-content/uploads/2026/08/Cosas-que-te-hacen-feli-Museo-de-la-felicidad.jpg',
    actionEs: '¡Mirarse!',
    actionEn: 'Look Inside!',
  },
  {
    id: 5,
    titleEs: 'El Felicitador',
    titleEn: 'The Smile Analyzer',
    descEs: 'Nuestra cabina patentada de reconocimiento facial analiza tu sonrisa mediante IA.',
    descEn: 'Our patented facial recognition booth analyzes your smile using AI.',
    image: 'https://www.museodelafelicidad.com/wp-content/uploads/2026/08/El-felicitador-Museo-de-la-felicidad.jpg',
    actionEs: '¡Sonreír!',
    actionEn: 'Smile!',
  },
  {
    id: 6,
    titleEs: 'Realidad Virtual Feliz',
    titleEn: 'Happy Virtual Reality',
    descEs: 'Ponte las gafas VR de última generación y vuela libremente sobre mundos fantásticos.',
    descEn: 'Put on state-of-the-art VR headsets and fly freely over fantastic worlds.',
    image: 'https://www.museodelafelicidad.com/wp-content/uploads/2026/08/Museo-de-la-felicidad-Realidad-Virtual.png',
    actionEs: '¡Volar!',
    actionEn: 'Fly!',
  },
  {
    id: 7,
    titleEs: 'El Risódromo',
    titleEn: 'The Laughter Dome',
    descEs: 'La cúpula de risa contagiosa donde es imposible no reír a carcajadas.',
    descEn: 'The contagious laughter dome where laughing out loud is unavoidable.',
    image: 'https://www.museodelafelicidad.com/wp-content/uploads/2026/08/Museo-de-la-felicidad-Risodromo.jpg',
    actionEs: '¡A reír!',
    actionEn: 'Laugh Out Loud!',
  },
];

interface SmilingCarouselProps {
  onBuyTicketsClick: () => void;
}

export default function SmilingCarousel({ onBuyTicketsClick }: SmilingCarouselProps) {
  const { t } = useLanguage();
  const [currentIndex, setCurrentIndex] = useState(2);
  const [isMobile, setIsMobile] = useState(false);

  // Handle responsive check
  useEffect(() => {
    const checkMobile = () => {
      setIsMobile(window.innerWidth < 768);
    };
    checkMobile();
    window.addEventListener('resize', checkMobile);
    return () => window.removeEventListener('resize', checkMobile);
  }, []);

  const handlePrev = () => {
    setCurrentIndex((prev) => (prev === 0 ? CAROUSEL_DATA.length - 1 : prev - 1));
  };

  const handleNext = () => {
    setCurrentIndex((prev) => (prev === CAROUSEL_DATA.length - 1 ? 0 : prev + 1));
  };

  // Circular distance check
  const getDiff = (index: number) => {
    let diff = index - currentIndex;
    const half = Math.floor(CAROUSEL_DATA.length / 2);
    if (diff > half) diff -= CAROUSEL_DATA.length;
    if (diff < -half) diff += CAROUSEL_DATA.length;
    return diff;
  };

  return (
    <section id="smiling-carousel-section" className="pt-16 pb-2 bg-gradient-to-b from-brand-bg to-brand-surface relative overflow-hidden">
      {/* Soft background glow */}
      <div className="absolute top-1/4 left-1/10 w-96 h-96 rounded-full bg-brand-yellow/10 blur-3xl pointer-events-none" />
      <div className="absolute bottom-1/4 right-1/10 w-96 h-96 rounded-full bg-brand-magenta/5 blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-10">
          <span className="text-brand-magenta font-black text-xs sm:text-sm tracking-widest uppercase bg-brand-magenta/10 px-4 py-1.5 rounded-full inline-flex items-center gap-1.5 mb-3">
            <Sparkles className="w-4 h-4 text-brand-magenta animate-pulse" />
            {t("SALA DE EXPERIENCIAS INMERSIVAS", "IMMERSIVE EXPERIENCE ROOMS")}
          </span>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-black text-brand-dark tracking-tight">
            {t("La Ruta de la", "The Route to")} <span className="text-brand-magenta">{t("Felicidad", "Happiness")}</span>
          </h2>
          <div className="mt-3 space-y-1 max-w-2xl mx-auto">
            <p className="text-xs sm:text-sm text-brand-dark font-bold leading-relaxed">
              {t(
                "Explorar el museo más divertido y sensorial de Madrid enfocado en la búsqueda de la felicidad",
                "Explore the most fun and sensory museum in Madrid focused on the search for happiness"
              )}
            </p>
            <p className="text-xs sm:text-sm text-brand-magenta font-extrabold tracking-wide uppercase">
              {t("¡Haz clic para vivir la experiencia!", "Click to live the experience!")}
            </p>
          </div>
        </div>

        {/* 3D Coverflow Container */}
        <div className="relative w-full max-w-5xl mx-auto px-4 pt-2 pb-0 flex flex-col items-center">
          
          {/* Main Stage with absolute cards */}
          <div className="relative w-full h-[320px] sm:h-[380px] md:h-[430px] flex items-center justify-center overflow-visible">
            
            {CAROUSEL_DATA.map((item, index) => {
              const diff = getDiff(index);
              const isVisible = isMobile ? Math.abs(diff) <= 1 : Math.abs(diff) <= 2;
              
              if (!isVisible) return null;

              let xOffset = 0;
              let yOffset = 0;
              let scale = 1;
              let zIndex = 10;
              let opacity = 1;
              let blurVal = '0px';

              if (isMobile) {
                if (diff === 0) {
                  xOffset = 0;
                  yOffset = 5;
                  scale = 1.05;
                  zIndex = 30;
                  opacity = 1;
                  blurVal = '0px';
                } else if (diff === -1) {
                  xOffset = -85;
                  yOffset = -12;
                  scale = 0.85;
                  zIndex = 20;
                  opacity = 0.65;
                  blurVal = '3px';
                } else if (diff === 1) {
                  xOffset = 85;
                  yOffset = -12;
                  scale = 0.85;
                  zIndex = 20;
                  opacity = 0.65;
                  blurVal = '3px';
                }
              } else {
                if (diff === 0) {
                  xOffset = 0;
                  yOffset = 8;
                  scale = 1.08;
                  zIndex = 30;
                  opacity = 1;
                  blurVal = '0px';
                } else if (diff === -1) {
                  xOffset = -200;
                  yOffset = -6;
                  scale = 0.92;
                  zIndex = 20;
                  opacity = 0.75;
                  blurVal = '4px';
                } else if (diff === 1) {
                  xOffset = 200;
                  yOffset = -6;
                  scale = 0.92;
                  zIndex = 20;
                  opacity = 0.75;
                  blurVal = '4px';
                } else if (diff === -2) {
                  xOffset = -370;
                  yOffset = -36;
                  scale = 0.82;
                  zIndex = 10;
                  opacity = 0.45;
                  blurVal = '8px';
                } else if (diff === 2) {
                  xOffset = 370;
                  yOffset = -36;
                  scale = 0.82;
                  zIndex = 10;
                  opacity = 0.45;
                  blurVal = '8px';
                }
              }

              const isActive = diff === 0;
              const title = t(item.titleEs, item.titleEn);
              const description = t(item.descEs, item.descEn);

              return (
                <motion.div
                  key={item.id}
                  style={{
                    filter: `blur(${blurVal})`,
                    transformOrigin: 'bottom center',
                  }}
                  animate={{
                    x: xOffset,
                    y: yOffset,
                    scale: scale,
                    opacity: opacity,
                    zIndex: zIndex,
                  }}
                  transition={{
                    type: 'spring',
                    stiffness: 140,
                    damping: 18,
                  }}
                  onClick={() => {
                    if (!isActive) {
                      setCurrentIndex(index);
                    }
                  }}
                  className={`absolute w-[210px] sm:w-[250px] md:w-[290px] h-[300px] sm:h-[350px] md:h-[400px] rounded-[32px] overflow-hidden bg-white shadow-[0_15px_45px_rgba(0,0,0,0.08)] transition-shadow duration-500 cursor-pointer select-none ${
                    isActive ? 'shadow-[0_25px_60px_rgba(227,0,123,0.18)] ring-4 ring-brand-yellow/80 ring-offset-4 ring-offset-brand-bg' : 'hover:opacity-90'
                  }`}
                >
                  {/* Card Image */}
                  <img
                    src={item.image}
                    alt={title}
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover transition-transform duration-700"
                  />

                  {/* High Contrast Gradient Overlay */}
                  <div className="absolute inset-0 bg-gradient-to-t from-brand-dark/95 via-brand-dark/45 to-transparent" />

                  {/* Card Content */}
                  <div className="absolute inset-x-0 bottom-0 p-5 sm:p-6 text-white flex flex-col justify-end">
                    
                    <span className="text-[9px] sm:text-[10px] font-black text-brand-yellow tracking-widest uppercase mb-1">
                      MUSEO DE LA FELICIDAD
                    </span>

                    <div className="flex flex-col gap-2.5 mt-1">
                      {/* Full Title (no truncation) */}
                      <h3 className="text-base sm:text-lg md:text-xl font-black leading-tight tracking-tight text-white drop-shadow-sm">
                        {title}
                      </h3>

                      {/* Buy Pill Button */}
                      <div>
                        <button
                          onClick={(e) => {
                            e.stopPropagation();
                            onBuyTicketsClick();
                          }}
                          className="bg-brand-magenta hover:bg-brand-magenta/90 text-white py-1.5 sm:py-2 px-4 rounded-2xl transition-all duration-300 flex flex-col items-center justify-center cursor-pointer shadow-md hover:scale-105 active:scale-95"
                        >
                          <div className="flex items-center gap-1.5 text-[11px] sm:text-xs font-extrabold uppercase tracking-wider leading-tight">
                            <span>{t('Entradas', 'Tickets')}</span>
                            <ArrowRight className="w-3.5 h-3.5" />
                          </div>
                          <span className="text-[10px] sm:text-[11px] font-medium normal-case tracking-normal leading-tight mt-0.5 opacity-95">
                            {t("sin gastos de gestión", "no booking fees")}
                          </span>
                        </button>
                      </div>
                    </div>

                  </div>
                </motion.div>
              );
            })}

            {/* Navigation Arrows */}
            <div className="absolute inset-x-0 top-1/2 -translate-y-1/2 flex justify-between px-0 sm:px-4 pointer-events-none z-40">
              <button
                onClick={handlePrev}
                className="w-11 h-11 sm:w-13 sm:h-13 rounded-full bg-white/95 backdrop-blur-md shadow-lg border border-gray-100 hover:bg-brand-magenta hover:text-white flex items-center justify-center text-brand-dark transition-all duration-300 cursor-pointer pointer-events-auto active:scale-95"
                aria-label={t("Anterior", "Previous")}
              >
                <ChevronLeft className="w-5 h-5 sm:w-6 sm:h-6" />
              </button>
              <button
                onClick={handleNext}
                className="w-11 h-11 sm:w-13 sm:h-13 rounded-full bg-white/95 backdrop-blur-md shadow-lg border border-gray-100 hover:bg-brand-magenta hover:text-white flex items-center justify-center text-brand-dark transition-all duration-300 cursor-pointer pointer-events-auto active:scale-95"
                aria-label={t("Siguiente", "Next")}
              >
                <ChevronRight className="w-5 h-5 sm:w-6 sm:h-6" />
              </button>
            </div>

          </div>

          {/* Simple smile-like dots */}
          <div className="flex gap-2.5 mt-8 relative z-30">
            {CAROUSEL_DATA.map((_, i) => (
              <button
                key={i}
                onClick={() => setCurrentIndex(i)}
                className={`h-2.5 rounded-full transition-all duration-300 cursor-pointer ${
                  i === currentIndex
                    ? 'w-8 bg-brand-magenta'
                    : 'w-2.5 bg-gray-300 hover:bg-gray-400'
                }`}
                aria-label={`Slide ${i + 1}`}
              />
            ))}
          </div>

        </div>

      </div>
    </section>
  );
}

