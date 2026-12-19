import { motion } from 'framer-motion';
import { ArrowRight, MessageCircle } from 'lucide-react';
import { COMPANY_INFO } from '../data/siteData';
import { AlumtecLogo3D } from './AlumtecLogo3D';

export function HeroSection() {
  return (
    <section
      id="inicio"
      className="relative min-h-[560px] lg:min-h-[74vh] lg:max-h-[740px] bg-[#0B0F17] text-white overflow-hidden flex items-center pt-24 pb-12 lg:pt-24 lg:pb-14"
    >
      {/* Architectural dark studio backdrop */}
      <div className="pointer-events-none absolute inset-0 bg-arch-grid opacity-70" />
      <div
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            'radial-gradient(ellipse 60% 50% at 18% 20%, rgba(148, 163, 184, 0.08), transparent 60%)',
        }}
      />

      <div className="relative mx-auto max-w-7xl w-full px-5 sm:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-8 items-center">
          {/* Left Column: Architectural Typography + Value Prop + Dual CTAs */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-6 xl:col-span-6 flex flex-col items-start text-left"
          >
            <p className="text-xs sm:text-[13px] font-semibold uppercase tracking-[0.18em] text-[#E63940] mb-3.5">
              CARPINTERÍA ARQUITECTÓNICA · BOGOTÁ, COLOMBIA
            </p>

            <h1 className="font-[var(--font-display)] text-[clamp(2.5rem,5.4vw,4.35rem)] font-bold leading-[1.03] tracking-[-0.035em] text-white">
              Tecnología y Calidad Duraderas
            </h1>

            <div className="mt-5 h-1 w-16 bg-[#C8141B]" />

            <p className="mt-5 text-base sm:text-lg leading-relaxed text-slate-300 max-w-[54ch]">
              {COMPANY_INFO.heroDescription} Fabricación, ingeniería e instalación arquitectónica
              desde Bogotá para las principales constructoras de Colombia.
            </p>

            <div className="mt-8 flex flex-col sm:flex-row items-stretch sm:items-center gap-4 w-full sm:w-auto">
              <a
                href="#proyectos"
                className="inline-flex items-center justify-center gap-2.5 rounded-md bg-[#C8141B] px-7 py-3.5 text-base font-semibold text-white hover:bg-[#A60F15] transition-colors duration-150 shadow-[0_12px_32px_rgba(200,20,27,0.35)]"
              >
                <span>Ver Proyectos</span>
                <ArrowRight className="h-4 w-4" />
              </a>

              <a
                href={COMPANY_INFO.whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2.5 rounded-md border border-white/20 bg-white/5 px-7 py-3.5 text-base font-semibold text-white hover:bg-white/10 hover:border-white/35 transition-[background-color,border-color] duration-150 backdrop-blur-sm"
              >
                <MessageCircle className="h-4 w-4 text-[#25D366]" />
                <span>Cotizar por WhatsApp</span>
              </a>
            </div>
          </motion.div>

          {/* Right Column: Interactive 3D Alumtec Logo Stage */}
          <motion.div
            initial={{ opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.7, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-6 xl:col-span-6 flex items-center justify-center"
          >
            <div className="relative w-full h-[360px] sm:h-[430px] lg:h-[500px] max-w-[600px] bg-transparent border-0 shadow-none">
              <AlumtecLogo3D />
            </div>
          </motion.div>
        </div>
      </div>

      {/* Subtle architectural metallic bottom hairline */}
      <div className="pointer-events-none absolute inset-x-0 bottom-0 h-px bg-gradient-to-r from-transparent via-white/20 to-transparent" />
    </section>
  );
}
