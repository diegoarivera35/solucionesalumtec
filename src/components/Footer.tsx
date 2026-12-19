import { MapPin, Phone } from 'lucide-react';
import { COMPANY_INFO } from '../data/siteData';

export function Footer() {
  return (
    <footer className="bg-[#0B0F17] text-slate-300 border-t border-white/10">
      <div className="mx-auto max-w-7xl px-5 sm:px-8 py-14">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 pb-10 border-b border-white/10">
          {/* Brand Column */}
          <div className="md:col-span-5">
            <a href="#inicio" className="inline-flex items-center gap-3">
              <img
                src="/images/brand/alumtec-logo.png"
                alt="Logo Soluciones Alumtec"
                className="h-11 w-auto object-contain"
              />
              <div className="leading-none">
                <span className="block font-[var(--font-display)] text-lg font-bold text-white">
                  Soluciones <span className="text-[#C8141B]">Alumtec</span>
                </span>
                <span className="block text-sm text-slate-400 mt-1">
                  {COMPANY_INFO.tagline}
                </span>
              </div>
            </a>
            <p className="mt-4 text-sm text-slate-400 leading-relaxed max-w-md">
              {COMPANY_INFO.heroDescription}
            </p>
          </div>

          {/* Navigation Column */}
          <div className="md:col-span-3">
            <h3 className="font-[var(--font-display)] text-sm font-bold text-white">
              Navegación
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm">
              <li>
                <a href="#inicio" className="hover:text-white transition-colors duration-150">
                  Inicio
                </a>
              </li>
              <li>
                <a href="#productos" className="hover:text-white transition-colors duration-150">
                  Productos
                </a>
              </li>
              <li>
                <a href="#proyectos" className="hover:text-white transition-colors duration-150">
                  Proyectos Ejecutados
                </a>
              </li>
              <li>
                <a href="#nosotros" className="hover:text-white transition-colors duration-150">
                  Nosotros
                </a>
              </li>
              <li>
                <a href="#contacto" className="hover:text-white transition-colors duration-150">
                  Contacto
                </a>
              </li>
            </ul>
          </div>

          {/* Contact Column */}
          <div className="md:col-span-4">
            <h3 className="font-[var(--font-display)] text-sm font-bold text-white">
              Contacto en Bogotá
            </h3>
            <ul className="mt-4 space-y-3 text-sm">
              <li className="flex items-start gap-2.5">
                <MapPin className="h-4 w-4 text-[#C8141B] shrink-0 mt-0.5" />
                <span>{COMPANY_INFO.fullAddress}</span>
              </li>
              <li className="flex items-center gap-2.5 tabular-nums">
                <Phone className="h-4 w-4 text-[#C8141B] shrink-0" />
                <a
                  href={COMPANY_INFO.phoneLandlineHref}
                  className="hover:text-white transition-colors duration-150"
                >
                  Fijo: {COMPANY_INFO.phoneLandline}
                </a>
              </li>
              <li className="flex items-center gap-2.5 tabular-nums">
                <Phone className="h-4 w-4 text-[#C8141B] shrink-0" />
                <a
                  href={COMPANY_INFO.phoneMobileHref}
                  className="hover:text-white transition-colors duration-150"
                >
                  Celular: {COMPANY_INFO.phoneMobileDisplay}
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-sm text-slate-400">
          <p className="tabular-nums text-center sm:text-left">
            &copy; {COMPANY_INFO.copyrightYear} {COMPANY_INFO.name}. Todos los derechos reservados.
          </p>
          <p className="text-center sm:text-right">{COMPANY_INFO.fullAddress}</p>
        </div>
      </div>
    </footer>
  );
}
