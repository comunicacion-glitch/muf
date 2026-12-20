import React, { useState, useEffect } from 'react';
import Header from './components/Header';
import Hero from './components/Hero';
import TrustBar from './components/TrustBar';
import Experiences from './components/Experiences';
import Audience from './components/Audience';
import Tickets from './components/Tickets';
import FAQ from './components/FAQ';
import Footer from './components/Footer';
import SmilingCarousel from './components/SmilingCarousel';
import Snowfall from './components/Snowfall';

import { Sparkles, Star, Smile, ArrowUp, Heart, Quote, Ticket, Snowflake } from 'lucide-react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useLanguage } from './LanguageContext';

gsap.registerPlugin(ScrollTrigger);

interface Testimonial {
  name: string;
  time: string;
  rating: number;
  text: string;
  initial: string;
  color: string;
}

export default function App() {
  const { t } = useLanguage();
  const [currentPage, setCurrentPage] = useState<'home' | 'experiencias'>('home');
  const [showScrollTop, setShowScrollTop] = useState(false);

  // Monitor scroll for back-to-top button
  useEffect(() => {
    const handleScroll = () => {
      setShowScrollTop(window.scrollY > 500);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // GSAP ScrollTrigger for global scroll-reveal elements
  useEffect(() => {
    const revealElements = document.querySelectorAll('.gsap-reveal');
    
    const triggers = Array.from(revealElements).map((el) => {
      return gsap.fromTo(
        el,
        { opacity: 0, y: 40 },
        {
          opacity: 1,
          y: 0,
          duration: 0.8,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: el,
            start: 'top 85%',
            toggleActions: 'play none none none',
          },
        }
      );
    });

    return () => {
      triggers.forEach((trigger) => {
        trigger.scrollTrigger?.kill();
        trigger.kill();
      });
    };
  }, []);

  const openBuyTickets = (ticketType?: string) => {
    if (ticketType === 'happiness' || ticketType === 'happyness' || ticketType === 'happynest') {
      window.location.href = 'https://tickets.museodelafelicidad.com/es/1931-web/13793-happiness-experience-sientelo-vivelo';
    } else if (ticketType === 'familiar') {
      window.location.href = 'https://tickets.museodelafelicidad.com/es/1931-web/14322-pack-familiar-muf';
    } else {
      window.location.href = 'https://tickets.museodelafelicidad.com/es/1931-web/12986-entrada-para-visitar-el-muf';
    }
  };

  // Testimonials list from Google Reviews
  const testimonials: Testimonial[] = [
    {
      name: 'Wassim Gil',
      time: t('hace 1 semana', '1 week ago'),
      rating: 5,
      text: t(
        'Muy amables Carlota y Samu, por no decir de Pablo un gran profesional, la experiencia de 10, muy divertido e inmersivo.',
        'Carlota and Samu were very kind, not to mention Pablo who is a great professional, a 10/10 experience, very fun and immersive.'
      ),
      initial: 'W',
      color: 'bg-orange-500',
    },
    {
      name: 'Jennifer de la Tor...',
      time: t('hace 1 semana', '1 week ago'),
      rating: 5,
      text: t(
        '¡Pasamos un día genial! Samuel y Carlota son encantadores. Además pudimos asistir a una charla súper útil de psicología positiva.',
        'We had a great day! Samuel and Carlota are lovely. Plus, we attended a super useful talk on positive psychology.'
      ),
      initial: 'J',
      color: 'bg-indigo-500',
    },
    {
      name: 'Lara Merino',
      time: t('hace 1 semana', '1 week ago'),
      rating: 5,
      text: t(
        'Ya había venido antes y sigue siendo maravilloso. Una experiencia muy divertida, lúdica y llena de risas. Volveremos seguro.',
        'I had been here before and it is still wonderful. A very fun, playful experience full of laughter. We will definitely be back.'
      ),
      initial: 'L',
      color: 'bg-emerald-500',
    },
  ];

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="min-h-screen bg-brand-bg text-brand-dark overflow-x-hidden font-sans">
      
      {/* Subtle Falling Snow Overlay */}
      <Snowfall />

      {/* 1. Glassmorphism Sticky Header */}
      <Header onBuyTicketsClick={() => openBuyTickets()} currentPage={currentPage} onNavigate={setCurrentPage} />

      {currentPage === 'home' ? (
        <>
          {/* 2. Interactive Parallax Hero */}
          <Hero onBuyTicketsClick={() => openBuyTickets()} />

      {/* 3. Social Proof Trust Bar */}
      <TrustBar />

      {/* Introductory / Welcome Section */}
      <section className="py-20 bg-brand-surface relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            
            {/* Left Column: Story */}
            <div className="lg:col-span-7 space-y-6 gsap-reveal">
              <span className="text-brand-magenta font-black text-xs sm:text-sm tracking-widest uppercase bg-brand-magenta/10 px-4 py-1.5 rounded-full inline-flex items-center gap-2">
                <Snowflake className="w-3.5 h-3.5 text-brand-blue" />
                <span>{t("BIENVENIDOS AL MÜF", "WELCOME TO MÜF")}</span>
              </span>
              <h2 className="text-3xl sm:text-4xl md:text-5xl font-black text-brand-dark tracking-tight leading-tight">
                {t("El primer museo dedicado a las", "The first museum dedicated to the")}{' '}
                <span className="text-brand-magenta">{t("grandes cosas", "great things")}</span>{' '}
                {t("que nos hacen felices", "that make us happy")}
              </h2>
              
              <div className="space-y-4 text-sm sm:text-base text-brand-gray font-medium leading-relaxed">
                <p>
                  {t(
                    "Más de 600 m² dedicados a vivir la felicidad de verdad. Aquí no vienes a mirar cuadros estáticos desde lejos, vienes a participar activamente de forma sensorial.",
                    "Over 600 m² dedicated to experiencing true happiness. Here you don't just look at static paintings from afar—you actively participate through all your senses."
                  )}
                </p>
                <p>
                  {t(
                    "A través de un recorrido lúdico e interactivo diseñado por expertos en psicología positiva y neurociencia, podrás experimentar con estimulantes visuales, táctiles y sonoros que despiertan la curiosidad de grandes y pequeños.",
                    "Through an interactive and playful tour designed by positive psychology and neuroscience experts, you can experiment with visual, tactile, and auditory stimulants that spark curiosity for all ages."
                  )}
                </p>
                <p className="border-l-4 border-brand-magenta pl-4 font-semibold text-brand-dark italic bg-brand-magenta/5 py-2.5 rounded-r-xl">
                  {t(
                    "Más de 20 experiencias científicas diseñadas para disfrutar solo, en pareja, con amigos o con toda tu familia. ¡Un plan verdaderamente original en Madrid!",
                    "Over 20 scientific experiences designed to enjoy alone, as a couple, with friends, or with your whole family. A truly original plan in Madrid!"
                  )}
                </p>
              </div>

              <div className="pt-4">
                <button
                  onClick={() => openBuyTickets()}
                  className="bg-brand-yellow text-brand-dark hover:bg-brand-dark hover:text-white px-8 py-3.5 rounded-full shadow-[0_8px_20px_rgba(255,222,0,0.4)] transform hover:scale-105 active:scale-95 transition-all duration-300 cursor-pointer flex flex-col items-center justify-center text-center"
                >
                  <span className="font-extrabold text-sm sm:text-base tracking-wider uppercase">
                    {t("¡Comprar Entradas Ahora!", "Buy Tickets Now!")}
                  </span>
                  <span className="text-xs sm:text-sm font-medium normal-case tracking-normal mt-0.5">
                    {t("sin gastos de gestión", "no booking fees")}
                  </span>
                </button>
              </div>
            </div>

            {/* Right Column: Visual illustration */}
            <div className="lg:col-span-5 flex justify-center gsap-reveal">
              <div className="relative">
                {/* Visual backdrop shape */}
                <div className="absolute -inset-4 bg-gradient-to-tr from-brand-magenta to-brand-yellow rounded-[40px] opacity-15 blur-lg animate-pulse" />
                
                {/* Decorative floating dots */}
                <div className="absolute -top-6 -right-6 w-20 h-20 bg-[radial-gradient(#e3007b_1px,transparent_1px)] [background-size:12px_12px] opacity-40" />
                <div className="absolute -bottom-6 -left-6 w-20 h-20 bg-[radial-gradient(#009ee3_1px,transparent_1px)] [background-size:12px_12px] opacity-40" />

                {/* Main Illustration Image */}
                <div className="relative bg-white p-4 rounded-[36px] shadow-[0_20px_50px_rgba(0,0,0,0.08)] border border-gray-100 max-w-sm">
                  <img
                    src="https://www.museodelafelicidad.com/wp-content/uploads/2026/08/Museo-de-la-felicidad-Realidad-Virtual.png"
                    alt="Niña riendo y experimentando en el museo"
                    referrerPolicy="no-referrer"
                    className="rounded-[28px] w-full object-cover aspect-[4/5] shadow-inner"
                  />
                  <div className="absolute bottom-8 left-8 right-8 bg-brand-dark/90 backdrop-blur-md p-4 rounded-2xl text-white text-center border border-white/10">
                    <span className="text-xs font-black text-brand-yellow block mb-1">{t("DOPAMINA AL 100%", "100% DOPAMINE")}</span>
                    <p className="text-[10px] text-gray-300 font-bold">{t("Instalación interactiva de globos y nubes.", "Interactive balloon and cloud installation.")}</p>
                  </div>
                </div>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* 4. Pricing Tickets Cards */}
      <Tickets onBuyTicketsClick={(ticketType) => openBuyTickets(ticketType)} />

      {/* 5. Smiling Carousel Section (La Ruta de la Felicidad) */}
      <SmilingCarousel onBuyTicketsClick={() => openBuyTickets()} />

      {/* 6. Audience Section */}
      <Audience onBuyTicketsClick={() => openBuyTickets()} />

      {/* Google Reviews/Testimonials Section */}
      <section className="py-24 bg-brand-surface relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          
          <div className="text-center max-w-3xl mx-auto mb-16 gsap-reveal">
            <span className="text-brand-magenta font-black text-xs sm:text-sm tracking-widest uppercase bg-brand-magenta/10 px-4 py-1.5 rounded-full inline-block mb-3">
              {t("OPINIONES DE VISITANTES", "VISITOR REVIEWS")}
            </span>
            <h2 className="text-3xl sm:text-4xl font-black text-brand-dark tracking-tight">
              {t("¿Qué dicen las personas", "What do people say")}{' '}
              <span className="text-brand-magenta">{t("después de visitarnos", "after visiting us")}</span>?
            </h2>
            <p className="text-xs sm:text-sm text-brand-gray font-medium mt-2">
              {t("Calificación general de", "Overall rating of")}{' '}
              <strong>4.5 {t("de 5 estrellas", "out of 5 stars")}</strong>{' '}
              {t("basada en más de 4,500 valoraciones reales en Google.", "based on over 4,500 real reviews on Google.")}
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl mx-auto mb-12">
            {testimonials.map((tItem, index) => (
              <div
                key={index}
                className="bg-white rounded-3xl p-6 border border-gray-100 shadow-[0_8px_30px_rgba(0,0,0,0.03)] hover:shadow-[0_15px_40px_rgba(227,0,123,0.06)] transition-all duration-300 hover:-translate-y-1 relative flex flex-col justify-between gsap-reveal"
              >
                <div>
                  {/* Google Logo and Rating */}
                  <div className="flex items-center justify-between mb-4">
                    <div className="flex items-center gap-2">
                      <div className={`w-10 h-10 rounded-full flex items-center justify-center text-white font-black text-sm ${tItem.color}`}>
                        {tItem.initial}
                      </div>
                      <div>
                        <h4 className="text-xs sm:text-sm font-black text-brand-dark leading-none">{tItem.name}</h4>
                        <span className="text-[10px] text-brand-gray font-bold">{tItem.time}</span>
                      </div>
                    </div>
                    {/* Google G icon logo */}
                    <div className="w-6 h-6 bg-gray-50 border border-gray-100 rounded-full flex items-center justify-center text-xs font-black text-blue-600">
                      G
                    </div>
                  </div>

                  {/* Stars */}
                  <div className="flex gap-0.5 mb-4">
                    {[...Array(tItem.rating)].map((_, i) => (
                      <Star key={i} className="w-4 h-4 fill-current text-brand-yellow" />
                    ))}
                  </div>

                  {/* Comment */}
                  <p className="text-xs sm:text-sm text-brand-gray font-semibold leading-relaxed italic relative pl-4 border-l-2 border-brand-yellow">
                    "{tItem.text}"
                  </p>
                </div>

                <div className="mt-6 pt-4 border-t border-gray-50 flex items-center gap-1.5 text-[10px] text-brand-blue font-black uppercase tracking-wider">
                  <Smile className="w-3.5 h-3.5" />
                  <span>{t("VISITANTE VERIFICADO", "VERIFIED VISITOR")}</span>
                </div>
              </div>
            ))}
          </div>

          {/* Quick write-review nudging */}
          <div className="text-center gsap-reveal">
            <a
              href="https://google.com"
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 bg-gray-50 hover:bg-gray-100 border border-gray-200 px-6 py-3 rounded-full text-xs font-bold text-brand-dark transition-all"
            >
              <Star className="w-4 h-4 text-brand-yellow fill-brand-yellow" />
              {t("Ver las 4,586 reseñas en Google Maps", "View all 4,586 reviews on Google Maps")}
            </a>
          </div>

        </div>
      </section>

      {/* 7. FAQs */}
      <FAQ />
        </>
      ) : (
        <Experiences onBuyTicketsClick={() => openBuyTickets()} />
      )}

      {/* 8. Footer Section */}
      <Footer />


      <div
        className={`fixed bottom-6 right-6 z-45 flex flex-col items-center gap-3 transition-all duration-300 ${
          showScrollTop ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10 pointer-events-none'
        }`}
      >
        {/* Floating Quick Buy Ticket Trigger */}
        <button
          onClick={() => openBuyTickets()}
          className="bg-brand-magenta text-white px-5 sm:px-6 py-2.5 sm:py-3 rounded-full shadow-[0_10px_25px_rgba(227,0,123,0.4)] hover:shadow-[0_12px_30px_rgba(227,0,123,0.6)] transform hover:scale-105 active:scale-95 transition-all flex flex-col items-center justify-center cursor-pointer border border-brand-magenta/10"
        >
          <div className="flex items-center gap-1.5 font-extrabold text-xs sm:text-sm tracking-widest uppercase">
            <Ticket className="w-4 h-4 animate-pulse" />
            <span>{t("Comprar Entradas", "Buy Tickets")}</span>
          </div>
          <span className="text-[11px] sm:text-xs font-medium normal-case tracking-normal mt-0.5 opacity-95">
            {t("sin gastos de gestión", "no booking fees")}
          </span>
        </button>

        {/* Scroll up arrow button */}
        <button
          onClick={scrollToTop}
          className="w-10 h-10 rounded-full bg-white text-brand-dark hover:bg-brand-blue hover:text-white flex items-center justify-center shadow-lg border border-gray-100 transition-all cursor-pointer transform active:scale-90"
          aria-label={t("Volver arriba", "Back to top")}
        >
          <ArrowUp className="w-4 h-4" />
        </button>
      </div>

    </div>
  );
}

