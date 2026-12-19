import { CLIENT_LOGOS } from '../data/siteData';

export function ClientsMarquee() {
  return (
    <section className="relative bg-[#0B0F17] py-16 lg:py-20 text-white overflow-hidden border-b border-white/10">
      <div className="pointer-events-none absolute inset-0 bg-arch-grid opacity-45" />

      <div className="relative mx-auto max-w-7xl px-5 sm:px-8 text-center">
        <h2 className="font-[var(--font-display)] text-3xl sm:text-4xl font-bold tracking-[-0.025em] text-white">
          Conoce nuestros principales clientes
        </h2>
        <p className="mt-3 text-base text-slate-300 max-w-xl mx-auto">
          Trabajamos con las principales constructoras del país
        </p>
      </div>

      {/* Infinite Smooth Horizontal Marquee */}
      <div className="relative mt-12 marquee-wrapper">
        {/* Left & Right Edge Gradients */}
        <div className="pointer-events-none absolute inset-y-0 left-0 z-10 w-20 sm:w-36 bg-gradient-to-r from-[#0B0F17] to-transparent" />
        <div className="pointer-events-none absolute inset-y-0 right-0 z-10 w-20 sm:w-36 bg-gradient-to-l from-[#0B0F17] to-transparent" />

        <div className="animate-marquee items-center">
          {[0, 1, 2, 3].map((copyIdx) => (
            <div
              key={copyIdx}
              aria-hidden={copyIdx > 0}
              className={`flex items-center gap-14 sm:gap-20 px-7 sm:px-10 ${
                copyIdx > 0 ? 'marquee-duplicate' : ''
              }`}
            >
              {CLIENT_LOGOS.map((client) => (
                <a
                  key={`${copyIdx}-${client.name}`}
                  href={client.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  tabIndex={copyIdx > 0 ? -1 : 0}
                  title={client.name}
                  className="group flex h-16 items-center justify-center opacity-75 hover:opacity-100 transition-opacity duration-200 shrink-0"
                >
                  <img
                    src={client.logo}
                    alt={client.name}
                    loading="lazy"
                    className={`h-10 sm:h-12 w-auto max-w-[180px] object-contain transition-transform duration-200 group-hover:scale-105 ${
                      client.invertOnDark ? 'brightness-0 invert' : ''
                    }`}
                  />
                </a>
              ))}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
