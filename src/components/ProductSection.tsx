import React, { useState } from 'react';
import { PRODUCTS } from '../data/catalog';
import { Product } from '../types';

interface ProductSectionProps {
  onSelectB2BProduct: (product: Product) => void;
  onOpenLightbox: (imgSrc: string, caption: string) => void;
}

export const ProductSection: React.FC<ProductSectionProps> = ({
  onSelectB2BProduct,
  onOpenLightbox,
}) => {
  const [selectedProductIndex, setSelectedProductIndex] = useState<number>(0);

  const currentProduct = PRODUCTS[selectedProductIndex];

  return (
    <section className="section section-products" id="productos">
      <div className="container">
        <div className="section-header text-center">
          <span className="section-subtitle">Catálogo al por Mayor</span>
          <h2 className="section-title">Nuestras 3 Referencias Únicas para Tiendas</h2>
          <p className="section-desc">
            Nos enfocamos en confeccionar 3 modelos clave probados frente al uso diario. Diseñadas para destacar en la vitrina de tu negocio en una gran variedad de colores.
          </p>
        </div>

        {/* Product Selector Tabs */}
        <div className="product-tabs-bar">
          {PRODUCTS.map((prod, idx) => (
            <button
              key={prod.id}
              className={`product-tab-btn ${selectedProductIndex === idx ? 'active' : ''}`}
              onClick={() => setSelectedProductIndex(idx)}
            >
              <span className="tab-name">{prod.name}</span>
              <span className="tab-share">{prod.salesPercentage}% de los pedidos de tiendas</span>
            </button>
          ))}
        </div>

        {/* Detailed Product Card Showcase */}
        <div className="product-detail-card">
          <div className="product-visual-column">
            <div className="product-main-image-wrapper">
              {currentProduct.isTopSeller && (
                <div className="top-seller-badge">
                  <i className="fa-solid fa-crown"></i> Referencia Más Vendida (60%)
                </div>
              )}
              <img
                src={currentProduct.featuredImage}
                alt={currentProduct.name}
                className="product-main-image"
              />
              <button
                className="zoom-image-btn"
                onClick={() => onOpenLightbox(currentProduct.featuredImage, currentProduct.name)}
              >
                <i className="fa-solid fa-expand"></i> Ver Foto Real
              </button>
            </div>

            <div className="product-thumbnails-grid">
              {currentProduct.images.map((img, i) => (
                <img
                  key={i}
                  src={img}
                  alt={`${currentProduct.name} vista ${i + 1}`}
                  className="product-thumb"
                  onClick={() => onOpenLightbox(img, `${currentProduct.name} - Vista ${i + 1}`)}
                />
              ))}
            </div>
          </div>

          <div className="product-info-column">
            <div className="product-header-info">
              <span className="fabric-pill"><i className="fa-solid fa-store"></i> {currentProduct.fabricName}</span>
              <h2>{currentProduct.name}</h2>
              <p className="product-subtitle-text">{currentProduct.subtitle}</p>
            </div>

            <p className="product-main-description">{currentProduct.description}</p>

            {/* Pricing Box B2B */}
            <div className="product-pricing-box">
              <div className="price-item b2b-price-box">
                <span className="price-tag-label">Precio al por Mayor (B2B):</span>
                <span className="price-tag-amount">${currentProduct.wholesalePrice.toLocaleString('es-CO')} <small>COP</small></span>
                <span className="price-tag-note">Despachos rápidos y flexibles</span>
              </div>

              <div className="price-item b2c-price-box">
                <span className="price-tag-label">Precio Sugerido al Público:</span>
                <span className="price-tag-amount">${currentProduct.suggestedRetailPrice.toLocaleString('es-CO')} <small>COP</small></span>
                <span className="price-tag-note">Excelente margen para tu negocio</span>
              </div>
            </div>

            {/* Store Benefits */}
            <div className="product-spec-section">
              <h4><i className="fa-solid fa-chart-line"></i> Ventajas para tu Tienda:</h4>
              <ul>
                {currentProduct.benefitsForStore.map((b, i) => (
                  <li key={i}><i className="fa-solid fa-check"></i> {b}</li>
                ))}
              </ul>
            </div>

            {/* Materials */}
            <div className="product-spec-section">
              <h4><i className="fa-solid fa-layer-group"></i> Materiales y Confección:</h4>
              <ul>
                {currentProduct.materials.map((mat, idx) => (
                  <li key={idx}><i className="fa-solid fa-circle-dot"></i> {mat}</li>
                ))}
              </ul>
            </div>

            {/* Colors Info */}
            <div className="product-colors-info">
              <strong>Colores y Tonos Disponibles:</strong>
              <div className="color-tags">
                {currentProduct.availableColors.map((col, idx) => (
                  <span key={idx} className="color-tag color-tag-highlight">{col}</span>
                ))}
              </div>
            </div>

            {/* Single B2B Action Button */}
            <div className="product-actions-bar">
              <button
                className="btn btn-primary btn-lg btn-block"
                onClick={() => onSelectB2BProduct(currentProduct)}
              >
                <i className="fa-solid fa-calculator"></i> Cotizar {currentProduct.name} al por Mayor
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
