import React, { useState, useEffect } from 'react';
import { Ticket, Globe, ChevronDown, Snowflake } from 'lucide-react';
import { useLanguage, Language } from '../LanguageContext';

interface HeaderProps {
  onBuyTicketsClick: () => void;
  currentPage?: 'home' | 'experiencias';
  onNavigate?: (page: 'home' | 'experiencias') => void;
}

const TrianglePattern = () => (
  <svg className="absolute inset-0 w-full h-full object-cover opacity-90" preserveAspectRatio="none" viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg">
    <polygon points="0,0 15,0 7,100" fill="#e3007b" />
    <polygon points="7,100 15,0 25,100" fill="#ffde00" />
    <polygon points="15,0 35,0 25,100" fill="#009ee3" />
    <polygon points="25,100 35,0 45,100" fill="#7bc143" />
    <polygon points="35,0 55,0 45,100" fill="#e3007b" />
    <polygon points="45,100 55,0 65,100" fill="#ffde00" />
    <polygon points="55,0 75,0 65,100" fill="#009ee3" />
    <polygon points="65,100 75,0 85,100" fill="#7bc143" />
    <polygon points="75,0 95,0 85,100" fill="#e3007b" />
    <polygon points="85,100 95,0 100,100" fill="#ffde00" />
    <polygon points="95,0 100,0 100,100" fill="#009ee3" />
  </svg>
);

export default function Header({ onBuyTicketsClick, currentPage, onNavigate }: HeaderProps) {
  const { language, setLanguage, t } = useLanguage();
  const [scrolled, setScrolled] = useState(false);
  const [isLangMenuOpen, setIsLangMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 20) {
        setScrolled(true);
      } else {
        setScrolled(false);
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleLogoClick = (e: React.MouseEvent<HTMLAnchorElement>) => {
    e.preventDefault();
    if (onNavigate) {
      onNavigate('home');
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleSelectLang = (lang: Language) => {
    setLanguage(lang);
    setIsLangMenuOpen(false);
  };

  return (
    <div className="fixed top-0 left-0 right-0 z-50">
      {/* 1. Brand Geometric Promo Bar */}
      <div className="relative h-11 overflow-visible flex items-center justify-between px-4 sm:px-6 lg:px-8 shadow-[0_2px_10px_rgba(0,0,0,0.1)] border-b border-white/10">
        <TrianglePattern />
        <div className="absolute inset-0 bg-brand-dark/20 z-0" />
        <div className="relative z-10 w-full max-w-7xl mx-auto flex items-center justify-between text-white font-black text-[10px] sm:text-xs tracking-wider uppercase">
          <div className="flex items-center gap-2">
            <span className="bg-brand-dark text-brand-yellow px-2 py-0.5 rounded text-[8px] sm:text-[9px] font-black hidden sm:inline-flex items-center gap-1">
              <Snowflake className="w-2.5 h-2.5 text-brand-blue" />
              {t("MÜF MADRID", "MÜF MADRID")}
            </span>
            <span className="drop-shadow-[0_1.5px_2px_rgba(0,0,0,0.8)] hidden sm:inline">
              {t("Redescubre la felicidad en más de 20 experiencias únicas", "Rediscover happiness in over 20 unique experiences")}
            </span>
            <span className="drop-shadow-[0_1.5px_2px_rgba(0,0,0,0.8)] sm:hidden inline-flex items-center gap-1">
              <Snowflake className="w-3 h-3 text-white shrink-0" />
              <span>{t("¡Vive MÜF! +20 experiencias", "Experience MÜF! 20+ experiences")}</span>
            </span>
          </div>
          <div className="flex items-center gap-3">
            <button 
              onClick={onBuyTicketsClick}
              className="hidden sm:inline-flex flex-col items-center justify-center bg-brand-yellow text-brand-dark px-4 py-1 rounded-full hover:bg-white transition-all transform hover:scale-105 active:scale-95 cursor-pointer shadow-sm"
            >
              <span className="font-black text-[10px] sm:text-[11px] uppercase tracking-wider leading-none">
                {t("Comprar Entradas", "Buy Tickets")}
              </span>
              <span className="text-[9px] sm:text-[10px] font-medium normal-case leading-tight mt-0.5">
                {t("sin gastos de gestión", "no booking fees")}
              </span>
            </button>
            
            {/* Interactive Language Switcher */}
            <div className="relative">
              <button
                onClick={() => setIsLangMenuOpen(!isLangMenuOpen)}
                className="bg-black/50 hover:bg-black/70 backdrop-blur-md border border-white/30 hover:border-brand-yellow px-2.5 py-1 rounded flex items-center gap-1.5 text-[9px] sm:text-[10px] transition-all cursor-pointer font-bold tracking-wider"
                title={t("Cambiar idioma", "Change language")}
              >
                <span>{language === 'es' ? '🇪🇸' : '🇬🇧'}</span>
                <span>{language.toUpperCase()}</span>
                <ChevronDown className={`w-3 h-3 text-white transition-transform ${isLangMenuOpen ? 'rotate-180' : ''}`} />
              </button>

              {isLangMenuOpen && (
                <div className="absolute right-0 mt-1.5 w-28 bg-brand-dark/95 backdrop-blur-xl border border-white/20 rounded-lg shadow-2xl overflow-hidden z-50 animate-in fade-in slide-in-from-top-1 duration-150">
                  <button
                    onClick={() => handleSelectLang('es')}
                    className={`w-full px-3 py-2 text-left text-[10px] font-bold flex items-center justify-between hover:bg-white/10 transition-colors cursor-pointer ${
                      language === 'es' ? 'text-brand-yellow bg-white/10' : 'text-gray-200'
                    }`}
                  >
                    <span className="flex items-center gap-2">🇪🇸 Español</span>
                    {language === 'es' && <span className="text-brand-yellow">✓</span>}
                  </button>
                  <button
                    onClick={() => handleSelectLang('en')}
                    className={`w-full px-3 py-2 text-left text-[10px] font-bold flex items-center justify-between hover:bg-white/10 transition-colors cursor-pointer border-t border-white/10 ${
                      language === 'en' ? 'text-brand-yellow bg-white/10' : 'text-gray-200'
                    }`}
                  >
                    <span className="flex items-center gap-2">🇬🇧 English</span>
                    {language === 'en' && <span className="text-brand-yellow">✓</span>}
                  </button>
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Delicate Brand-Colored Christmas Lights Strand */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -bottom-2 left-0 right-0 flex items-start justify-between px-4 sm:px-10 overflow-hidden z-20"
        >
          {Array.from({ length: 18 }).map((_, idx) => {
            const colors = [
              { bg: 'bg-brand-magenta', shadow: 'shadow-[0_2px_8px_rgba(227,0,123,0.75)]' },
              { bg: 'bg-brand-yellow', shadow: 'shadow-[0_2px_8px_rgba(255,222,0,0.8)]' },
              { bg: 'bg-brand-blue', shadow: 'shadow-[0_2px_8px_rgba(0,158,227,0.75)]' },
              { bg: 'bg-white', shadow: 'shadow-[0_2px_8px_rgba(255,255,255,0.85)]' },
            ];
            const c = colors[idx % colors.length];
            return (
              <span
                key={idx}
                className={`flex flex-col items-center ${idx > 9 ? 'hidden sm:flex' : 'flex'}`}
              >
                <span className="w-[1px] h-1 bg-brand-dark/30" />
                <span
                  className={`w-1.5 h-2 rounded-full ${c.bg} ${c.shadow} animate-festive-twinkle`}
                  style={{ animationDelay: `${(idx % 5) * 0.45}s` }}
                />
              </span>
            );
          })}
        </div>
      </div>

      {/* 2. Primary Navigation Header */}
      <header
        id="header-nav"
        className={`transition-all duration-300 ${
          scrolled
            ? 'bg-brand-surface/90 backdrop-blur-md shadow-[0_10px_30px_rgba(0,0,0,0.05)] py-2 border-b border-brand-magenta/10'
            : 'bg-brand-surface/70 backdrop-blur-xs py-3 md:py-4'
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between">
            
            {/* Logo */}
            <a href="#" onClick={handleLogoClick} className="flex items-center gap-2 group">
              <img 
                src="https://centraldecrucerosecuador.com/wp-content/uploads/2026/07/LOGOS-CORPORATIVOS-MUF-2B.png" 
                onError={(e) => { e.currentTarget.src = "/logo.png"; }}
                alt="MÜF Logo" 
                className="h-10 sm:h-12 w-auto object-contain transition-transform duration-300 group-hover:scale-105" 
              />
            </a>

            {/* CTA Right Button */}
            <div className="flex items-center gap-4">
              <button
                id="cta-buy-header"
                onClick={onBuyTicketsClick}
                className="bg-brand-yellow text-brand-dark px-5 sm:px-7 py-2 sm:py-2.5 rounded-full shadow-[0_4px_14px_rgba(255,222,0,0.4)] hover:shadow-[0_6px_20px_rgba(255,222,0,0.6)] transform hover:scale-105 active:scale-95 transition-all duration-300 flex flex-col items-center justify-center cursor-pointer border border-brand-yellow hover:border-brand-dark"
              >
                <div className="flex items-center gap-1.5 font-black text-xs sm:text-sm tracking-wider uppercase">
                  <Ticket className="w-4 h-4 text-brand-magenta animate-pulse" />
                  <span>{t("Comprar Entradas", "Buy Tickets")}</span>
                </div>
                <span className="text-[11px] sm:text-xs font-medium normal-case tracking-normal">
                  {t("sin gastos de gestión", "no booking fees")}
                </span>
              </button>
            </div>

          </div>
        </div>
      </header>
    </div>
  );
}

