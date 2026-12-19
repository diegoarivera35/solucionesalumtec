import { useEffect, useState } from 'react';
import { Menu, Phone, X } from 'lucide-react';
import { COMPANY_INFO } from '../data/siteData';

const NAV_LINKS = [
  { href: '#inicio', label: 'Inicio' },
  { href: '#productos', label: 'Productos' },
  { href: '#proyectos', label: 'Proyectos' },
  { href: '#nosotros', label: 'Nosotros' },
  { href: '#contacto', label: 'Contacto' },
];

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 inset-x-0 z-50 transition-[background-color,border-color,box-shadow] duration-200 ${
        scrolled || mobileOpen
          ? 'bg-[#0B0F17]/90 backdrop-blur-xl border-b border-white/10 shadow-[0_8px_32px_rgba(0,0,0,0.32)]'
          : 'bg-transparent border-b border-transparent'
      }`}
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="flex h-20 items-center justify-between gap-4">
          {/* Brand Wordmark */}
          <a
            href="#inicio"
            className="flex items-center gap-3 shrink-0 group focus:outline-none focus-visible:ring-2 focus-visible:ring-[#C8141B] rounded-sm"
          >
            <img
              src="/images/brand/alumtec-logo.png"
              alt="Logo Soluciones Alumtec"
              className="h-10 w-auto object-contain"
            />
            <div className="flex flex-col leading-none">
              <span className="font-[var(--font-display)] text-lg sm:text-xl font-bold tracking-[-0.02em] text-white">
                Soluciones <span className="text-[#C8141B]">Alumtec</span>
              </span>
              <span className="text-[13px] text-slate-400 font-medium hidden sm:block mt-0.5">
                Aluminio, Vidrio y Acero
              </span>
            </div>
          </a>

          {/* Desktop Single-Line Navigation */}
          <nav aria-label="Navegación principal" className="hidden lg:flex items-center gap-8">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="text-sm font-medium text-slate-200 hover:text-white transition-colors duration-150"
              >
                {link.label}
              </a>
            ))}
          </nav>

          {/* Desktop Actions */}
          <div className="hidden lg:flex items-center gap-5 shrink-0">
            <a
              href={COMPANY_INFO.phoneMobileHref}
              className="inline-flex items-center gap-2 text-sm font-medium text-slate-300 hover:text-white transition-colors duration-150 tabular-nums"
            >
              <Phone className="h-4 w-4 text-[#C8141B]" />
              <span>{COMPANY_INFO.phoneMobile}</span>
            </a>
            <a
              href="#contacto"
              className="inline-flex items-center justify-center rounded-md bg-[#C8141B] px-5 py-2.5 text-sm font-semibold text-white hover:bg-[#A60F15] transition-colors duration-150 shadow-[0_6px_20px_rgba(200,20,27,0.35)]"
            >
              Cotizar Proyecto
            </a>
          </div>

          {/* Mobile Hamburger */}
          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label={mobileOpen ? 'Cerrar menú' : 'Abrir menú'}
            aria-expanded={mobileOpen}
            className="lg:hidden inline-flex items-center justify-center rounded-md p-2 text-slate-200 hover:text-white hover:bg-white/10 transition-colors duration-150"
          >
            {mobileOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="lg:hidden border-t border-white/10 bg-[#0B0F17]/98 backdrop-blur-xl">
          <nav aria-label="Navegación móvil" className="mx-auto max-w-7xl px-5 py-6 flex flex-col gap-4">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setMobileOpen(false)}
                className="text-base font-medium text-slate-200 hover:text-white py-1 transition-colors duration-150"
              >
                {link.label}
              </a>
            ))}
            <div className="pt-4 mt-2 border-t border-white/10 flex flex-col gap-3">
              <a
                href={COMPANY_INFO.phoneMobileHref}
                className="inline-flex items-center gap-2 text-sm font-medium text-slate-300 tabular-nums"
              >
                <Phone className="h-4 w-4 text-[#C8141B]" />
                <span>Celular: {COMPANY_INFO.phoneMobile}</span>
              </a>
              <a
                href={COMPANY_INFO.phoneLandlineHref}
                className="inline-flex items-center gap-2 text-sm font-medium text-slate-300 tabular-nums"
              >
                <Phone className="h-4 w-4 text-[#C8141B]" />
                <span>Fijo Bogotá: {COMPANY_INFO.phoneLandline}</span>
              </a>
              <a
                href="#contacto"
                onClick={() => setMobileOpen(false)}
                className="mt-2 inline-flex items-center justify-center rounded-md bg-[#C8141B] px-5 py-3 text-sm font-semibold text-white hover:bg-[#A60F15] transition-colors duration-150"
              >
                Cotizar Proyecto
              </a>
            </div>
          </nav>
        </div>
      )}
    </header>
  );
}
