import { useCallback, useState } from 'react';
import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { ProductsSection } from './components/ProductsSection';
import { ProjectsSection } from './components/ProjectsSection';
import { AboutSection } from './components/AboutSection';
import { ClientsMarquee } from './components/ClientsMarquee';
import { ContactSection } from './components/ContactSection';
import { Footer } from './components/Footer';
import { WhatsAppFloat } from './components/WhatsAppFloat';
import { ProjectLightbox, type LightboxState } from './components/ProjectLightbox';
import type { GalleryImage } from './data/siteData';

export default function App() {
  const [lightbox, setLightbox] = useState<LightboxState | null>(null);

  const handleOpenGallery = useCallback(
    (title: string, subtitle: string, images: GalleryImage[], initialIndex: number) => {
      setLightbox({ title, subtitle, images, index: initialIndex });
    },
    []
  );

  const handleCloseGallery = useCallback(() => {
    setLightbox(null);
  }, []);

  const handleChangeIndex = useCallback((nextIndex: number) => {
    setLightbox((prev) => (prev ? { ...prev, index: nextIndex } : null));
  }, []);

  return (
    <div className="min-h-screen flex flex-col bg-[#0B0F17] text-slate-900">
      <Navbar />
      <main className="flex-1">
        <HeroSection />
        <ProductsSection onOpenGallery={handleOpenGallery} />
        <ProjectsSection onOpenGallery={handleOpenGallery} />
        <AboutSection />
        <ClientsMarquee />
        <ContactSection />
      </main>
      <Footer />
      <WhatsAppFloat />
      <ProjectLightbox
        lightbox={lightbox}
        onClose={handleCloseGallery}
        onChangeIndex={handleChangeIndex}
      />
    </div>
  );
}
