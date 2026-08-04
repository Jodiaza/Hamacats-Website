import React from 'react';
import { GALLERY_PHOTOS } from '../data/catalog';

interface PhotoGalleryProps {
  onOpenLightbox: (imgSrc: string, caption: string) => void;
}

export const PhotoGallery: React.FC<PhotoGalleryProps> = ({ onOpenLightbox }) => {
  return (
    <section className="section section-gallery" id="galeria">
      <div className="container">
        <div className="section-header text-center">
          <span className="section-subtitle">Evidencia de Calidad</span>
          <h2 className="section-title">Galería de Fotos Reales de Nuestros Productos</h2>
          <p className="section-desc">
            Fotografías sin filtros directo desde nuestro taller y de gatitos felices disfrutando sus hamacas Hamacats. Síguenos en Instagram{' '}
            <a href="https://www.instagram.com/hamacats_" target="_blank" rel="noopener noreferrer" className="ig-link">
              @hamacats_
            </a>.
          </p>
        </div>

        <div className="gallery-grid">
          {GALLERY_PHOTOS.map((photo) => (
            <div
              key={photo.id}
              className="gallery-item"
              onClick={() => onOpenLightbox(photo.image, photo.title)}
            >
              <img src={photo.image} alt={photo.title} loading="lazy" />
              <div className="gallery-overlay">
                <i className="fa-solid fa-magnifying-glass-plus"></i>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
