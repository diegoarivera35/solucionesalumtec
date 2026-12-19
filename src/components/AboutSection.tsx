import { motion } from 'framer-motion';
import { Award, Building2, Compass } from 'lucide-react';
import { ABOUT_CONTENT } from '../data/siteData';

const PILLARS = [
  {
    key: 'quienesSomos' as const,
    icon: Building2,
    data: ABOUT_CONTENT.quienesSomos,
  },
  {
    key: 'mision' as const,
    icon: Compass,
    data: ABOUT_CONTENT.mision,
  },
  {
    key: 'vision' as const,
    icon: Award,
    data: ABOUT_CONTENT.vision,
  },
];

export function AboutSection() {
  return (
    <section
      id="nosotros"
      className="relative scroll-mt-20 bg-brushed-aluminum py-20 lg:py-28 border-b border-slate-200"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        {/* Heading + Architectural Visual Showcase */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-end">
          <div className="lg:col-span-6">
            <p className="text-xs sm:text-[13px] font-semibold uppercase tracking-[0.16em] text-[#C8141B] mb-2.5">
              03 · Nuestra empresa
            </p>
            <h2 className="font-[var(--font-display)] text-3xl sm:text-4xl font-bold tracking-[-0.025em] text-slate-900">
              Respaldo técnico, cumplimiento y proyección hacia 2030
            </h2>
            <p className="mt-4 text-base text-slate-600 leading-relaxed max-w-[60ch]">
              Desde nuestra planta en Bogotá acompañamos a constructoras, arquitectos e
              inversionistas en cada etapa: diseño de detalle, fabricación industrial y montaje
              certificado en obra.
            </p>
          </div>

          <div className="lg:col-span-6 grid grid-cols-2 gap-4">
            <div className="overflow-hidden rounded-xl border border-slate-200 bg-slate-900 aspect-[16/10] shadow-[0_8px_24px_rgba(15,23,42,0.06)]">
              <img
                src="/images/products/fabricacion-taller-alumtec.jpg"
                alt="Fabricación de carpintería arquitectónica en aluminio en planta de Soluciones Alumtec"
                loading="lazy"
                className="h-full w-full object-cover"
              />
            </div>
            <div className="overflow-hidden rounded-xl border border-slate-200 bg-slate-900 aspect-[16/10] shadow-[0_8px_24px_rgba(15,23,42,0.06)]">
              <img
                src="/images/products/obra-institucional-panoramica.jpg"
                alt="Vista panorámica de obra institucional con ventanería y barandas en aluminio"
                loading="lazy"
                className="h-full w-full object-cover"
              />
            </div>
          </div>
        </div>

        {/* 3-Column Architectural Cards */}
        <div className="mt-14 grid grid-cols-1 lg:grid-cols-3 gap-6">
          {PILLARS.map((pillar, index) => {
            const Icon = pillar.icon;
            return (
              <motion.article
                key={pillar.key}
                initial={{ opacity: 0, y: 22 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{
                  duration: 0.45,
                  delay: index * 0.08,
                  ease: [0.22, 1, 0.36, 1],
                }}
                className="relative flex flex-col rounded-xl bg-white p-7 sm:p-8 border border-slate-200/90 shadow-[0_10px_30px_rgba(15,23,42,0.05)] overflow-hidden"
              >
                {/* Architectural crimson precision bar */}
                <div className="absolute top-0 inset-x-0 h-1 bg-gradient-to-r from-[#C8141B] via-[#C8141B]/60 to-transparent" />

                <div className="inline-flex h-11 w-11 items-center justify-center rounded-lg bg-[#0B0F17] text-white">
                  <Icon className="h-5 w-5 text-[#C8141B]" />
                </div>

                <h3 className="mt-6 font-[var(--font-display)] text-xl font-bold text-slate-900">
                  {pillar.data.title}
                </h3>

                <p className="mt-3 text-base text-slate-600 leading-relaxed">
                  {pillar.data.body}
                </p>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
