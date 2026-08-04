import React, { useState } from 'react';
import { PRODUCTS, WHATSAPP_NUMBER } from '../data/catalog';
import { Product } from '../types';

interface B2CCustomerSectionProps {
  onSelectB2CProduct: (product: Product) => void;
}

export const B2CCustomerSection: React.FC<B2CCustomerSectionProps> = ({ onSelectB2CProduct }) => {
  return (
    <section className="section section-b2c" id="para-mi-gato">
      <div className="container">
        <div className="section-header text-center">
          <span className="section-subtitle">Venta Directa para Dueños de Mascotas</span>
          <h2 className="section-title">El Regalo Perfecto para el Rey de la Casa 🐱</h2>
          <p className="section-desc">
            A los gatos les encanta estar elevados para observar su territorio y tomar el sol del día. Diseñamos nuestras hamacas para brindarles confort térmico, máxima seguridad y un descanso profundo.
          </p>
        </div>

        {/* 3 Pillars of Cat Comfort */}
        <div className="cat-pillars-grid">
          <div className="pillar-card">
            <div className="pillar-icon"><i className="fa-solid fa-sun"></i></div>
            <h3>Baños de Sol Diarios</h3>
            <p>Se adhiere a ventanas para que tu gato disfrute de la luz natural calentita mientras duerme placenteramente.</p>
          </div>

          <div className="pillar-card">
            <div className="pillar-icon"><i className="fa-solid fa-shield-heart"></i></div>
            <h3>Seguridad Probada (Hasta 15 kg)</h3>
            <p>Estructura rígida con soportes de fijación probados. Ideal para gatos de cualquier tamaño o parejas de gatitos.</p>
          </div>

          <div className="pillar-card">
            <div className="pillar-icon"><i className="fa-solid fa-pump-soap"></i></div>
            <h3>Fácil Limpieza y Lavado</h3>
            <p>La funda textil se retira en segundos para lavar a mano o en lavadora sin deformar la hamaca.</p>
          </div>
        </div>

        {/* 3 Real Product Cards for Retail B2C */}
        <div className="b2c-products-grid">
          {PRODUCTS.map((prod) => (
            <div key={prod.id} className="b2c-product-card">
              <div className="b2c-card-img-wrapper">
                <img src={prod.featuredImage} alt={prod.name} className="b2c-card-img" />
                {prod.isTopSeller && <span className="b2c-tag">Más Vendida</span>}
              </div>

              <div className="b2c-card-body">
                <h3>{prod.name}</h3>
                <p className="b2c-fabric">{prod.fabricName}</p>
                <p className="b2c-desc">{prod.subtitle}</p>

                <div className="b2c-price-tag">
                  <span className="price-label">Precio Venta Directa:</span>
                  <span className="price-amount">${prod.suggestedRetailPrice.toLocaleString('es-CO')} <small>COP</small></span>
                </div>

                <button
                  className="btn btn-primary btn-block"
                  onClick={() => onSelectB2CProduct(prod)}
                >
                  <i className="fa-solid fa-cart-shopping"></i> Comprar para mi Gato
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
