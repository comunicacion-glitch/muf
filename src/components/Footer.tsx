import { MapPin, Mail, Phone, Clock, Instagram, Facebook, Linkedin, Youtube, Snowflake } from 'lucide-react';
import { useLanguage } from '../LanguageContext';

export default function Footer() {
  const { t } = useLanguage();
  const currentYear = new Date().getFullYear();

  return (
    <footer id="contacto" className="bg-brand-dark text-white pt-20 pb-8 relative overflow-hidden border-t-4 border-brand-magenta">
      
      {/* Decorative colored glow on corners */}
      <div className="absolute top-0 left-0 w-64 h-64 bg-brand-magenta/10 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 right-0 w-64 h-64 bg-brand-blue/10 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Footer Top Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 pb-16 border-b border-gray-800">
          
          {/* Column 1: Brand, Tagline & Allies */}
          <div className="flex flex-col justify-between">
            <div>
              {/* Logo */}
              <a href="#" className="flex items-center gap-2 mb-4 group">
                <img 
                  src="https://www.museodelafelicidad.com/wp-content/uploads/2026/08/Facebook-Instagram-post-Twitter-1080x1350-1-e1786617452722.png" 
                  onError={(e) => { e.currentTarget.src = "/logo.png"; }}
                  alt="Museo de la Felicidad Logo" 
                  className="h-12 w-auto object-contain transition-transform duration-300 group-hover:scale-105" 
                />
              </a>

              <p className="text-xs text-gray-400 font-medium mb-6 leading-relaxed">
                {t(
                  "¡Tus hormonas de la felicidad se dispararán! Más de 20 experiencias interactivas y científicas diseñadas para arrancarte sonrisas inolvidables.",
                  "Your happiness hormones will soar! Over 20 interactive and scientifically backed experiences designed to make you smile."
                )}
              </p>

              {/* Social networks */}
              <div className="flex gap-3 mb-6">
                <a 
                  href="https://www.instagram.com/muf.madrid" 
                  target="_blank" 
                  rel="noreferrer" 
                  className="w-8 h-8 rounded-full bg-white/5 hover:bg-brand-magenta text-white flex items-center justify-center transition-all duration-300 transform hover:-translate-y-1" 
                  aria-label="Instagram"
                >
                  <Instagram className="w-4 h-4" />
                </a>
                <a 
                  href="https://www.facebook.com/p/M%C3%BCF-Museo-de-la-Felicidad-100088336878888/" 
                  target="_blank" 
                  rel="noreferrer" 
                  className="w-8 h-8 rounded-full bg-white/5 hover:bg-brand-blue text-white flex items-center justify-center transition-all duration-300 transform hover:-translate-y-1" 
                  aria-label="Facebook"
                >
                  <Facebook className="w-4 h-4" />
                </a>
                <a 
                  href="https://www.tiktok.com/@muf.madrid" 
                  target="_blank" 
                  rel="noreferrer" 
                  className="w-8 h-8 rounded-full bg-white/5 hover:bg-black text-white flex items-center justify-center transition-all duration-300 transform hover:-translate-y-1" 
                  aria-label="TikTok"
                >
                  <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24">
                    <path d="M19.59 6.69a4.83 4.83 0 0 1-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 1 1-2.89-2.89c.28 0 .54.04.79.1v-3.52a6.37 6.37 0 0 0-.79-.05A6.34 6.34 0 1 0 15.82 15.6V8.7a8.27 8.27 0 0 0 4.84 1.55V6.8a4.85 4.85 0 0 1-1.07-.11z"/>
                  </svg>
                </a>
                <a 
                  href="https://www.linkedin.com/company/museo-de-la-felicidad-de-madrid/" 
                  target="_blank" 
                  rel="noreferrer" 
                  className="w-8 h-8 rounded-full bg-white/5 hover:bg-brand-blue text-white flex items-center justify-center transition-all duration-300 transform hover:-translate-y-1" 
                  aria-label="LinkedIn"
                >
                  <Linkedin className="w-4 h-4" />
                </a>
              </div>
            </div>

            {/* Strategic Allies badges */}
            <div>
              <span className="text-[10px] text-gray-500 font-bold uppercase tracking-widest block mb-2.5">
                {t("ALIADOS ESTRATÉGICOS", "STRATEGIC PARTNERS")}
              </span>
              <div className="flex flex-wrap gap-2">
                <span className="text-[9px] font-bold px-2 py-1 bg-white/5 border border-white/10 rounded text-brand-yellow">WORLD HAPPINESS FOUNDATION</span>
                <span className="text-[9px] font-bold px-2 py-1 bg-white/5 border border-white/10 rounded text-brand-blue">HAPPINESS RESEARCH INST.</span>
              </div>
            </div>
          </div>

          {/* Column 2: Detailed Hours */}
          <div>
            <div className="inline-flex items-center gap-1.5 border-b border-brand-yellow pb-2 mb-6">
              <Clock className="w-4 h-4 text-brand-yellow" />
              <h4 className="text-sm font-black uppercase tracking-wider">{t("HORARIOS DE VISITA", "VISITING HOURS")}</h4>
            </div>
            
            <ul className="space-y-4 text-xs font-medium text-gray-300">
              <li className="flex justify-between items-center py-2 border-b border-white/5">
                <span className="text-gray-400">{t("Lunes a Jueves:", "Monday to Thursday:")}</span>
                <span className="font-extrabold text-white">11:00 - 21:00 h</span>
              </li>
              <li className="flex justify-between items-center py-2 border-b border-white/5">
                <span className="text-gray-400">{t("Viernes:", "Friday:")}</span>
                <span className="font-extrabold text-brand-magenta">10:30 - 21:30 h</span>
              </li>
              <li className="flex justify-between items-center py-2 border-b border-white/5">
                <span className="text-gray-400">{t("Sábados y Festivos:", "Saturdays & Holidays:")}</span>
                <span className="font-extrabold text-brand-yellow">10:30 - 22:00 h</span>
              </li>
              <li className="flex justify-between items-center py-2">
                <span className="text-gray-400">{t("Domingos y No Lectivos:", "Sundays & Non-school days:")}</span>
                <span className="font-extrabold text-white">10:30 - 21:00 h</span>
              </li>
            </ul>

            <div className="mt-4 p-3 bg-white/5 border border-white/10 rounded-xl">
              <p className="text-[10px] text-brand-yellow font-bold leading-relaxed">
                {t(
                  "⚠️ Nota: El último pase de entrada se realiza 60 minutos antes de la hora de cierre del museo.",
                  "⚠️ Note: Last entrance slot is 60 minutes before closing time."
                )}
              </p>
            </div>
          </div>

          {/* Column 3: Location, Contact & Transit */}
          <div>
            <div className="inline-flex items-center gap-1.5 border-b border-brand-blue pb-2 mb-6">
              <MapPin className="w-4 h-4 text-brand-blue" />
              <h4 className="text-sm font-black uppercase tracking-wider">{t("¿DÓNDE ESTAMOS?", "LOCATION")}</h4>
            </div>

            <a 
              href="https://maps.app.goo.gl/XRjxMHYgbq4CT4UJ7" 
              target="_blank" 
              rel="noreferrer" 
              className="text-xs font-bold text-white hover:text-brand-yellow transition-colors mb-2 block"
            >
              {t("📍 Cinco minutos de Atocha, pleno centro de Madrid (Ronda de Valencia, 8)", "📍 5 minutes from Atocha, central Madrid (Ronda de Valencia, 8)")}
            </a>
            
            {/* Detailed public transport info */}
            <div className="space-y-2 mb-6 bg-white/5 p-3 rounded-xl border border-white/5 text-[11px] text-gray-300 leading-relaxed">
              <p>🚇 <strong className="text-white">Metro:</strong> {t("A menos de 1 minuto andando del Metro Embajadores (L3, L5 y Cercanías C5).", "Less than 1 minute walk from Metro Embajadores (L3, L5 & Cercanías C5).")}</p>
              <p>🎨 <strong className="text-white">{t("A pie:", "On foot:")}</strong> {t("A 5 minutos del Museo Reina Sofía y 10 minutos de la estación de Atocha.", "5 minutes from Reina Sofia Museum & 10 minutes from Atocha Station.")}</p>
            </div>

            <div className="space-y-3.5 text-xs">
              <a href="mailto:reservas@museodelafelicidad.com" className="flex items-center gap-2 text-gray-300 hover:text-brand-magenta transition-colors">
                <Mail className="w-4 h-4 text-brand-magenta" />
                <span>reservas@museodelafelicidad.com</span>
              </a>
              <a href="mailto:marketing@museodelafelicidad.com" className="flex items-center gap-2 text-gray-300 hover:text-brand-magenta transition-colors">
                <Mail className="w-4 h-4 text-brand-magenta" />
                <span>marketing@museodelafelicidad.com</span>
              </a>
              <a 
                href="https://wa.me/34667466338" 
                target="_blank" 
                rel="noreferrer"
                className="flex items-center gap-2 text-gray-300 hover:text-emerald-400 transition-colors"
              >
                <Phone className="w-4 h-4 text-emerald-400" />
                <span>WhatsApp: +34 667 46 63 38</span>
              </a>
            </div>
          </div>

          {/* Column 4: Interactive Google Map */}
          <div>
            <div className="inline-flex items-center gap-1.5 border-b border-brand-magenta pb-2 mb-6">
              <MapPin className="w-4 h-4 text-brand-magenta" />
              <h4 className="text-sm font-black uppercase tracking-wider">{t("CÓMO LLEGAR", "HOW TO GET THERE")}</h4>
            </div>

            <div className="rounded-xl overflow-hidden h-40 border border-white/10 shadow-lg relative group">
              <iframe
                title="Mapa Museo de la Felicidad Madrid"
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3038.3804820251786!2d-3.7047055!3d40.4004945!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zNDDCsDI0JzAxLjgiTiAzwrA0MicyNi45Ilc!5e0!3m2!1ses!2ses!4v1620000000000!5m2!1ses!2ses"
                className="w-full h-full border-0 grayscale opacity-80 group-hover:grayscale-0 group-hover:opacity-100 transition-all duration-300"
                allowFullScreen={false}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
              <a
                href="https://maps.app.goo.gl/XRjxMHYgbq4CT4UJ7"
                target="_blank"
                rel="noreferrer"
                className="absolute bottom-2 right-2 bg-brand-dark/95 text-white border border-white/20 text-[10px] font-bold px-2.5 py-1.5 rounded-lg flex items-center gap-1 backdrop-blur-sm"
              >
                {t("Abrir en Google Maps →", "Open in Google Maps →")}
              </a>
            </div>
          </div>

        </div>

        {/* Footer Bottom (Legal links & copyright) */}
        <div className="pt-8 flex flex-col md:flex-row items-center justify-between gap-4 text-xs text-gray-500 font-medium">
          <div>
            <p className="flex items-center gap-2 flex-wrap">
              <span>© {currentYear} Museo de la Felicidad (MÜF). {t("Todos los derechos reservados.", "All rights reserved.")}</span>
              <span className="inline-flex items-center gap-1 text-brand-yellow/90 font-semibold">
                <Snowflake className="w-3.5 h-3.5 text-brand-blue" />
                {t("¡Felices Fiestas!", "Happy Holidays!")}
              </span>
            </p>
            <p className="text-[10px] text-gray-600 mt-1">{t("📍 Cinco minutos de Atocha, pleno centro de Madrid", "📍 5 minutes from Atocha, central Madrid")}</p>
          </div>

          <div className="flex flex-wrap gap-x-6 gap-y-2 justify-center">
            <a href="#cookies" className="hover:text-white transition-colors">{t("Política de Cookies", "Cookie Policy")}</a>
            <a href="#privacidad" className="hover:text-white transition-colors">{t("Política de Privacidad", "Privacy Policy")}</a>
            <a href="#terminos" className="hover:text-white transition-colors">{t("Términos y Condiciones", "Terms & Conditions")}</a>
            <a href="#accesibilidad" className="hover:text-white transition-colors">{t("Accesibilidad", "Accessibility")}</a>
          </div>
        </div>

      </div>
    </footer>
  );
}

