import { useEffect } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ChevronLeft, ChevronRight, MessageCircle, X } from 'lucide-react';
import type { GalleryImage } from '../data/siteData';

export interface LightboxState {
  title: string;
  subtitle: string;
  images: GalleryImage[];
  index: number;
}

interface ProjectLightboxProps {
  lightbox: LightboxState | null;
  onClose: () => void;
  onChangeIndex: (nextIndex: number) => void;
}

export function ProjectLightbox({
  lightbox,
  onClose,
  onChangeIndex,
}: ProjectLightboxProps) {
  useEffect(() => {
    if (!lightbox) return;

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      } else if (e.key === 'ArrowRight') {
        onChangeIndex((lightbox.index + 1) % lightbox.images.length);
      } else if (e.key === 'ArrowLeft') {
        onChangeIndex(
          (lightbox.index - 1 + lightbox.images.length) % lightbox.images.length
        );
      }
    };

    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [lightbox, onClose, onChangeIndex]);

  return (
    <AnimatePresence>
      {lightbox && (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-label={`Galería de ${lightbox.title}`}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.18 }}
          className="fixed inset-0 z-50 flex flex-col bg-[#0B0F17]/96 backdrop-blur-xl text-white"
          onClick={onClose}
        >
          {/* Top Bar */}
          <div
            className="flex items-center justify-between gap-4 px-5 sm:px-8 py-4 border-b border-white/10 shrink-0"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="min-w-0">
              <h3 className="font-[var(--font-display)] text-base sm:text-lg font-bold text-white truncate">
                {lightbox.title}
              </h3>
              <p className="text-sm text-slate-400 truncate">{lightbox.subtitle}</p>
            </div>

            <div className="flex items-center gap-3 shrink-0">
              <span className="text-sm font-medium text-slate-300 tabular-nums hidden sm:inline">
                {lightbox.index + 1} / {lightbox.images.length}
              </span>
              <a
                href={`https://wa.me/573164674271?text=${encodeURIComponent(
                  `Hola, me interesa cotizar una solución similar al proyecto ${lightbox.title}.`
                )}`}
                target="_blank"
                rel="noopener noreferrer"
                className="hidden md:inline-flex items-center gap-2 rounded-md bg-[#C8141B] px-4 py-2 text-sm font-semibold text-white hover:bg-[#A60F15] transition-colors duration-150"
              >
                <MessageCircle className="h-4 w-4" />
                <span>Cotizar similar</span>
              </a>
              <button
                type="button"
                onClick={onClose}
                aria-label="Cerrar galería"
                className="inline-flex h-10 w-10 items-center justify-center rounded-md bg-white/10 text-white hover:bg-white/20 transition-colors duration-150 cursor-pointer"
              >
                <X className="h-5 w-5" />
              </button>
            </div>
          </div>

          {/* Main Image Viewport */}
          <div
            className="relative flex-1 flex items-center justify-center px-4 sm:px-16 py-6 min-h-0"
            onClick={(e) => e.stopPropagation()}
          >
            {lightbox.images.length > 1 && (
              <button
                type="button"
                onClick={() =>
                  onChangeIndex(
                    (lightbox.index - 1 + lightbox.images.length) %
                      lightbox.images.length
                  )
                }
                aria-label="Imagen anterior"
                className="absolute left-3 sm:left-6 z-10 inline-flex h-11 w-11 items-center justify-center rounded-full bg-white/10 text-white hover:bg-[#C8141B] transition-colors duration-150 backdrop-blur-md cursor-pointer"
              >
                <ChevronLeft className="h-6 w-6" />
              </button>
            )}

            <div className="flex flex-col items-center justify-center max-h-full max-w-5xl w-full">
              <motion.img
                key={lightbox.images[lightbox.index].src}
                initial={{ opacity: 0, scale: 0.98 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.2 }}
                src={lightbox.images[lightbox.index].src}
                alt={lightbox.images[lightbox.index].caption}
                className="max-h-[62vh] sm:max-h-[66vh] w-auto max-w-full rounded-lg object-contain shadow-[0_24px_80px_rgba(0,0,0,0.65)] border border-white/10 bg-black/40"
              />
              <div className="mt-4 flex flex-col sm:flex-row items-center gap-2 text-center">
                <p className="text-sm sm:text-base font-medium text-slate-100">
                  {lightbox.images[lightbox.index].caption}
                </p>
                <span className="text-sm text-slate-400 tabular-nums sm:hidden">
                  ({lightbox.index + 1} / {lightbox.images.length})
                </span>
              </div>
            </div>

            {lightbox.images.length > 1 && (
              <button
                type="button"
                onClick={() =>
                  onChangeIndex((lightbox.index + 1) % lightbox.images.length)
                }
                aria-label="Imagen siguiente"
                className="absolute right-3 sm:right-6 z-10 inline-flex h-11 w-11 items-center justify-center rounded-full bg-white/10 text-white hover:bg-[#C8141B] transition-colors duration-150 backdrop-blur-md cursor-pointer"
              >
                <ChevronRight className="h-6 w-6" />
              </button>
            )}
          </div>

          {/* Thumbnail Strip */}
          {lightbox.images.length > 1 && (
            <div
              className="border-t border-white/10 px-5 sm:px-8 py-4 shrink-0 overflow-x-auto"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="flex items-center justify-start sm:justify-center gap-2.5 min-w-max">
                {lightbox.images.map((img, i) => {
                  const active = i === lightbox.index;
                  return (
                    <button
                      key={img.src}
                      type="button"
                      onClick={() => onChangeIndex(i)}
                      aria-label={`Ver fotografía ${i + 1}: ${img.caption}`}
                      className={`relative h-14 w-20 rounded-md overflow-hidden border-2 transition-[opacity,border-color,transform] duration-150 cursor-pointer shrink-0 ${
                        active
                          ? 'border-[#C8141B] opacity-100 scale-105'
                          : 'border-transparent opacity-55 hover:opacity-90'
                      }`}
                    >
                      <img
                        src={img.src}
                        alt={img.caption}
                        className="h-full w-full object-cover"
                      />
                    </button>
                  );
                })}
              </div>
            </div>
          )}

          {/* Mobile WhatsApp shortcut */}
          <div
            className="md:hidden px-5 pb-4 shrink-0 flex justify-center"
            onClick={(e) => e.stopPropagation()}
          >
            <a
              href={`https://wa.me/573164674271?text=${encodeURIComponent(
                `Hola, me interesa cotizar una solución similar al proyecto ${lightbox.title}.`
              )}`}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-md bg-[#C8141B] px-5 py-2.5 text-sm font-semibold text-white hover:bg-[#A60F15] transition-colors duration-150"
            >
              <MessageCircle className="h-4 w-4" />
              <span>Cotizar similar por WhatsApp</span>
            </a>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
