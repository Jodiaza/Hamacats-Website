import { useState } from 'react';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { QuienesSomos } from './components/QuienesSomos';
import { ProductSection } from './components/ProductSection';
import { MayoristasSection } from './components/MayoristasSection';
import { PhotoGallery } from './components/PhotoGallery';
import { FaqSection } from './components/FaqSection';
import { ContactSection } from './components/ContactSection';
import { Footer } from './components/Footer';
import { FloatingWhatsApp } from './components/FloatingWhatsApp';
import { LightboxModal } from './components/LightboxModal';
import { PageRoute, Product } from './types';
import './index.css';

export function App() {
  const [currentPage, setCurrentPage] = useState<PageRoute>('home');

  const [lightboxState, setLightboxState] = useState<{ isOpen: boolean; imgSrc: string; caption: string }>({
    isOpen: false,
    imgSrc: '',
    caption: '',
  });

  const handleOpenLightbox = (imgSrc: string, caption: string) => {
    setLightboxState({ isOpen: true, imgSrc, caption });
  };

  const handleCloseLightbox = () => {
    setLightboxState((prev) => ({ ...prev, isOpen: false }));
  };

  const handleSelectB2BProduct = (_product: Product) => {
    setCurrentPage('mayoristas');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="app-root">
      <Navbar currentPage={currentPage} onNavigatePage={setCurrentPage} />

      <main className="main-content">
        {/* PAGE 1: HOME LANDING PAGE (OPTIMIZED 100% FOR SALES & MARKETING) */}
        {currentPage === 'home' && (
          <>
            <Hero onNavigatePage={setCurrentPage} />
            <ProductSection
              onSelectB2BProduct={handleSelectB2BProduct}
              onOpenLightbox={handleOpenLightbox}
            />
            <MayoristasSection />
            <PhotoGallery onOpenLightbox={handleOpenLightbox} />
            <FaqSection />
            <ContactSection />
          </>
        )}

        {/* PAGE 2: QUIÉNES SOMOS */}
        {currentPage === 'quienes-somos' && (
          <QuienesSomos onNavigatePage={setCurrentPage} />
        )}

        {/* PAGE 3: PRODUCTOS */}
        {currentPage === 'productos' && (
          <ProductSection
            onSelectB2BProduct={handleSelectB2BProduct}
            onOpenLightbox={handleOpenLightbox}
          />
        )}

        {/* PAGE 4: MAYORISTAS */}
        {currentPage === 'mayoristas' && (
          <MayoristasSection />
        )}

        {/* PAGE 5: PREGUNTAS FRECUENTES */}
        {currentPage === 'preguntas' && (
          <FaqSection />
        )}

        {/* PAGE 6: CONTACTO */}
        {currentPage === 'contacto' && (
          <ContactSection />
        )}
      </main>

      <Footer />

      <FloatingWhatsApp />

      <LightboxModal
        isOpen={lightboxState.isOpen}
        imgSrc={lightboxState.imgSrc}
        caption={lightboxState.caption}
        onClose={handleCloseLightbox}
      />
    </div>
  );
}

export default App;
