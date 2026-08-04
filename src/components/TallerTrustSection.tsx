import React from 'react';

export const TallerTrustSection: React.FC = () => {
  return (
    <section className="section section-trust" id="nosotros">
      <div className="container grid-2-col">
        <div className="trust-content">
          <span className="section-subtitle">Fabricación Local & Responsable</span>
          <h2 className="section-title">Hecho a Mano con Pasión en Soacha</h2>
          <p className="lead-text">
            En Hamacats no revendemos productos importados de baja calidad. Somos un taller artesanal colombiano especializado exclusivamente en el descanso y confort animal.
          </p>

          <div className="trust-features">
            <div className="trust-feature">
              <div className="feature-icon">
                <i className="fa-solid fa-industry"></i>
              </div>
              <div>
                <h4>Directo de Fábrica</h4>
                <p>Sin intermediarios. Le permitimos a tu pet shop obtener márgenes de ganancia altamente competitivos.</p>
              </div>
            </div>

            <div className="trust-feature">
              <div className="feature-icon">
                <i className="fa-solid fa-scissors"></i>
              </div>
              <div>
                <h4>Costura Acolchada y Reforzada</h4>
                <p>Hilos de alta tenacidad y maderas tratadas garantizan resistencia comprobada de hasta 15kg por gato.</p>
              </div>
            </div>

            <div className="trust-feature">
              <div className="feature-icon">
                <i className="fa-solid fa-map-location-dot"></i>
              </div>
              <div>
                <h4>Cobertura Soacha y Bogotá</h4>
                <p>Atención directa, muestras físicas para tu negocio y despachos organizados periódicamente.</p>
              </div>
            </div>
          </div>
        </div>

        <div className="trust-image-card">
          <img src="/photos/hamacats_photo_10.jpg" alt="Taller Hamacats Soacha" className="trust-img" />
          <div className="trust-card-overlay">
            <div className="taller-info">
              <i className="fa-solid fa-location-dot"></i>
              <div>
                <strong>Taller de Fabricación</strong>
                <span>Soacha, Cundinamarca - Colombia</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
