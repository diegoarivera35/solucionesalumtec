import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowUpRight, Check, Maximize2, MessageCircle } from 'lucide-react';
import {
  PRODUCT_CATEGORIES,
  type GalleryImage,
  type ProductTabId,
} from '../data/siteData';

interface ProductsSectionProps {
  onOpenGallery: (title: string, subtitle: string, images: GalleryImage[], initialIndex: number) => void;
}

export function ProductsSection({ onOpenGallery }: ProductsSectionProps) {
  const [activeTab, setActiveTab] = useState<ProductTabId>('ventanas');
  const current =
    PRODUCT_CATEGORIES.find((cat) => cat.id === activeTab) ?? PRODUCT_CATEGORIES[0];

  const allCategoryImages: GalleryImage[] = [current.featuredImage, ...current.gallery];

  const whatsappProductUrl = `https://wa.me/573164674271?text=${encodeURIComponent(
    `Hola Soluciones Alumtec, quisiera solicitar una cotización para la línea de ${current.label}.`
  )}`;

  return (
    <section
      id="productos"
      className="relative scroll-mt-20 bg-brushed-aluminum py-20 lg:py-24 border-b border-slate-200"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        {/* Section Header + Segmented Category Tabs */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8">
          <div className="max-w-2xl">
            <p className="text-xs sm:text-[13px] font-semibold uppercase tracking-[0.16em] text-[#C8141B] mb-2.5">
              01 · Líneas de fabricación
            </p>
            <h2 className="font-[var(--font-display)] text-3xl sm:text-4xl font-bold tracking-[-0.025em] text-slate-900">
              Soluciones arquitectónicas a la medida de cada obra
            </h2>
            <p className="mt-4 text-base text-slate-600 leading-relaxed max-w-[60ch]">
              Fabricamos e instalamos carpintería arquitectónica en aluminio, vidrio templado,
              hierro y acero con precisión técnica para proyectos residenciales, comerciales e
              institucionales.
            </p>
          </div>

          {/* Connected Segmented Tabs */}
          <div
            role="tablist"
            aria-label="Categorías de productos"
            className="inline-flex flex-wrap sm:flex-nowrap rounded-lg bg-slate-200/80 p-1.5 border border-slate-300/70 self-start lg:self-auto"
          >
            {PRODUCT_CATEGORIES.map((category) => {
              const isActive = category.id === activeTab;
              return (
                <button
                  key={category.id}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setActiveTab(category.id)}
                  className={`relative px-4 py-2.5 text-sm font-semibold rounded-md transition-colors duration-150 cursor-pointer ${
                    isActive ? 'text-white' : 'text-slate-700 hover:text-slate-950'
                  }`}
                >
                  {isActive && (
                    <motion.span
                      layoutId="product-tab-indicator"
                      transition={{ type: 'spring', stiffness: 420, damping: 34 }}
                      className="absolute inset-0 rounded-md bg-[#0B0F17] shadow-sm"
                    />
                  )}
                  <span className="relative z-10 whitespace-nowrap">{category.label}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Active Category 12-Column Bento Layout */}
        <AnimatePresence mode="wait">
          <motion.div
            key={current.id}
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
            className="mt-10 grid grid-cols-1 lg:grid-cols-12 gap-6 items-start"
          >
            {/* Left Column (7 cols): Main Featured Product Visual + Capabilities + Dual CTAs */}
            <div className="lg:col-span-7 flex flex-col rounded-xl bg-white border border-slate-200/90 overflow-hidden shadow-[0_12px_36px_rgba(15,23,42,0.06)]">
              <button
                type="button"
                onClick={() =>
                  onOpenGallery(current.label, current.headline, allCategoryImages, 0)
                }
                className="group relative aspect-[16/10] w-full overflow-hidden bg-slate-900 text-left cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[#C8141B]"
              >
                <img
                  src={current.featuredImage.src}
                  alt={current.featuredImage.caption}
                  loading="lazy"
                  className="h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.03]"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#0B0F17]/75 via-[#0B0F17]/10 to-transparent" />
                <div className="absolute bottom-4 left-5 right-5 flex items-end justify-between gap-4">
                  <p className="text-sm font-medium text-white/95">
                    {current.featuredImage.caption}
                  </p>
                  <span className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-white/15 backdrop-blur-md text-white group-hover:bg-[#C8141B] transition-colors duration-150">
                    <Maximize2 className="h-4 w-4" />
                  </span>
                </div>
              </button>

              <div className="p-6 sm:p-8 flex flex-col flex-1 justify-between">
                <div>
                  <h3 className="font-[var(--font-display)] text-xl sm:text-2xl font-bold tracking-[-0.02em] text-slate-900 leading-snug">
                    {current.headline}
                  </h3>
                  <p className="mt-3 text-base text-slate-600 leading-relaxed">
                    {current.description}
                  </p>

                  <ul className="mt-6 grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                    {current.highlights.map((item) => (
                      <li
                        key={item}
                        className="flex items-start gap-2.5 text-sm text-slate-700 leading-snug"
                      >
                        <Check className="h-4 w-4 text-[#C8141B] shrink-0 mt-0.5" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-8 pt-6 border-t border-slate-100 flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
                  <a
                    href="#contacto"
                    className="inline-flex items-center justify-center gap-2 rounded-md bg-[#C8141B] px-5 py-2.5 text-sm font-semibold text-white hover:bg-[#A60F15] transition-colors duration-150"
                  >
                    <span>Solicitar cotización</span>
                    <ArrowUpRight className="h-4 w-4" />
                  </a>

                  <a
                    href={whatsappProductUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-2 rounded-md border border-slate-300 bg-slate-50 px-5 py-2.5 text-sm font-semibold text-slate-800 hover:bg-slate-100 hover:border-slate-400 transition-[background-color,border-color] duration-150"
                  >
                    <MessageCircle className="h-4 w-4 text-[#16A34A]" />
                    <span>Cotizar {current.label} por WhatsApp</span>
                  </a>
                </div>
              </div>
            </div>

            {/* Right Column (5 cols): Product Types & Applications Photo Grid */}
            <div className="lg:col-span-5 flex flex-col gap-3">
              <div className="flex items-center justify-between px-0.5">
                <p className="text-xs font-semibold uppercase tracking-[0.15em] text-slate-500">
                  Tipos y aplicaciones
                </p>
                <span className="text-xs font-medium text-slate-500">
                  {current.label}
                </span>
              </div>

              <div className="grid grid-cols-2 gap-4 content-start">
                {current.gallery.map((photo, index) => {
                  const isWide = index === 0;
                  return (
                    <button
                      key={photo.src}
                      type="button"
                      onClick={() =>
                        onOpenGallery(current.label, current.headline, allCategoryImages, index + 1)
                      }
                      className={`group relative overflow-hidden rounded-xl bg-slate-900 border border-slate-200/80 text-left cursor-pointer shadow-[0_6px_20px_rgba(15,23,42,0.05)] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#C8141B] ${
                        isWide ? 'col-span-2 aspect-[16/10]' : 'aspect-[4/3]'
                      }`}
                    >
                      <img
                        src={photo.src}
                        alt={photo.caption}
                        loading="lazy"
                        className="h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.05]"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-[#0B0F17]/80 via-[#0B0F17]/15 to-transparent" />
                      <div className="absolute bottom-3 left-3.5 right-3.5 flex items-end justify-between gap-2">
                        <span className="text-sm font-medium text-white leading-snug line-clamp-2">
                          {photo.caption}
                        </span>
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>
          </motion.div>
        </AnimatePresence>
      </div>
    </section>
  );
}
