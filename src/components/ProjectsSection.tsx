import { useState } from 'react';
import { motion } from 'framer-motion';
import { Images, MapPin } from 'lucide-react';
import {
  PROJECTS,
  PROJECT_CATEGORIES,
  type GalleryImage,
  type ProjectCategory,
} from '../data/siteData';

interface ProjectsSectionProps {
  onOpenGallery: (title: string, subtitle: string, images: GalleryImage[], initialIndex: number) => void;
}

export function ProjectsSection({ onOpenGallery }: ProjectsSectionProps) {
  const [selectedCategory, setSelectedCategory] = useState<ProjectCategory>('Todos');

  const filteredProjects =
    selectedCategory === 'Todos'
      ? PROJECTS
      : PROJECTS.filter((project) => project.category === selectedCategory);

  return (
    <section
      id="proyectos"
      className="relative scroll-mt-20 bg-white py-20 lg:py-28 border-b border-slate-200"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        {/* Header + Filter Controls */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8">
          <div className="max-w-2xl">
            <p className="text-xs sm:text-[13px] font-semibold uppercase tracking-[0.16em] text-[#C8141B] mb-2.5">
              02 · Portafolio en obra
            </p>
            <h2 className="font-[var(--font-display)] text-3xl sm:text-4xl font-bold tracking-[-0.025em] text-slate-900">
              Proyectos ejecutados en Colombia
            </h2>
            <p className="mt-4 text-base text-slate-600 leading-relaxed max-w-[60ch]">
              Explora una muestra real de nuestro portafolio en obra. Selecciona cualquier proyecto
              para inspeccionar su galería completa en pantalla completa.
            </p>
          </div>

          <div
            role="tablist"
            aria-label="Filtrar proyectos por sector"
            className="inline-flex flex-wrap lg:flex-nowrap rounded-lg bg-slate-100 p-1.5 border border-slate-200 self-start lg:self-auto shrink-0"
          >
            {PROJECT_CATEGORIES.map((category) => {
              const isActive = category === selectedCategory;
              return (
                <button
                  key={category}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setSelectedCategory(category)}
                  className={`relative px-3.5 py-2 text-sm font-semibold rounded-md transition-colors duration-150 cursor-pointer ${
                    isActive ? 'text-white' : 'text-slate-700 hover:text-slate-950'
                  }`}
                >
                  {isActive && (
                    <motion.span
                      layoutId="project-filter-indicator"
                      transition={{ type: 'spring', stiffness: 420, damping: 34 }}
                      className="absolute inset-0 rounded-md bg-[#C8141B] shadow-sm"
                    />
                  )}
                  <span className="relative z-10 whitespace-nowrap">{category}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Filterable Editorial Masonry / Bento Grid */}
        <div className="mt-12 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredProjects.map((project, idx) => {
            const isFeatured = selectedCategory === 'Todos' && idx === 0;
            return (
              <motion.article
                key={project.id}
                layout
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{
                  duration: 0.4,
                  delay: Math.min(idx * 0.04, 0.2),
                  ease: [0.22, 1, 0.36, 1],
                }}
                className={`group flex flex-col rounded-xl bg-slate-50 border border-slate-200/90 overflow-hidden hover:border-slate-300 transition-[border-color,box-shadow] duration-200 hover:shadow-[0_16px_40px_rgba(15,23,42,0.09)] ${
                  isFeatured ? 'md:col-span-2 lg:col-span-2' : ''
                }`}
              >
                <button
                  type="button"
                  onClick={() =>
                    onOpenGallery(
                      project.name,
                      `${project.location} · ${project.category}`,
                      project.images,
                      0
                    )
                  }
                  className="flex flex-col flex-1 text-left cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[#C8141B]"
                >
                  <div
                    className={`relative w-full overflow-hidden bg-[#0B0F17] ${
                      isFeatured ? 'aspect-[16/9] md:aspect-[21/10]' : 'aspect-[16/10]'
                    }`}
                  >
                    <img
                      src={project.cover}
                      alt={`${project.name}, ${project.location}`}
                      loading="lazy"
                      className="h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.04]"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#0B0F17]/70 via-transparent to-transparent opacity-80 group-hover:opacity-90 transition-opacity duration-200" />
                    <div className="absolute bottom-3.5 left-4 right-4 flex items-center justify-between text-sm text-white/95">
                      <span className="inline-flex items-center gap-1.5 font-medium">
                        <MapPin className="h-3.5 w-3.5 text-[#C8141B]" />
                        <span>{project.location}</span>
                      </span>
                      <span className="inline-flex items-center gap-1.5 font-medium tabular-nums">
                        <Images className="h-3.5 w-3.5 text-slate-300" />
                        <span>{project.images.length} fotos</span>
                      </span>
                    </div>
                  </div>

                  <div className="p-6 flex flex-col flex-1 justify-between bg-white">
                    <div>
                      <div className="flex items-baseline justify-between gap-3">
                        <h3 className="font-[var(--font-display)] text-xl font-bold text-slate-900 group-hover:text-[#C8141B] transition-colors duration-150">
                          {project.name}
                        </h3>
                      </div>
                      <p className="mt-2 text-sm text-slate-600 leading-relaxed">
                        {project.summary}
                      </p>
                    </div>

                    <div className="mt-5 pt-4 border-t border-slate-100 flex items-center justify-between text-sm">
                      <span className="font-medium text-slate-500">{project.category}</span>
                      <span className="font-semibold text-[#C8141B] group-hover:translate-x-0.5 transition-transform duration-150">
                        Ver galería
                      </span>
                    </div>
                  </div>
                </button>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
