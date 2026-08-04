import React from 'react';
import { WHATSAPP_NUMBER } from '../data/catalog';
import { PageRoute } from '../types';

interface QuienesSomosProps {
  onNavigatePage?: (page: PageRoute) => void;
}

export const QuienesSomos: React.FC<QuienesSomosProps> = ({ onNavigatePage }) => {
  return (
    <div className="page-container section-quienes-somos" id="quienes-somos">
      <div className="container">
        <div className="section-header text-center">
          <span className="section-subtitle">Quiénes Somos</span>
          <h2 className="section-title">Hamacats: Empresa Fabricante Colombiana</h2>
          <p className="section-desc">
            Somos una empresa colombiana dedicada exclusivamente a confeccionar las mejores hamacas para gatos.
          </p>
        </div>

        <div className="quienes-grid">
          <div className="quienes-text-card">
            <div className="quienes-badge">
              <i className="fa-solid fa-industry"></i> Fabricación Propia en Bogotá / Soacha
            </div>
            
            <h3>3 años surtiendo a las mejores tiendas de mascotas</h3>
            
            <p>
              En <strong>Hamacats</strong> nacimos hace 3 años con una misión clara: fabricar una hamaca verdaderamente resistente, cómoda y atractiva para los gatos.
            </p>

            <p>
              Iniciamos surtiendo tiendas locales en Bogotá. Gracias a la durabilidad de nuestras costuras y la suavidad de las telas, hoy más de <strong>25 tiendas de mascotas y pet shops</strong> confían en nuestros productos para sus exhibiciones.
            </p>

            <p>
              No somos intermediarios ni importadores. Confeccionamos cada pieza en nuestra planta de producción en Bogotá / Soacha con un trato directo, transparente y puntual.
            </p>

            <div className="values-list">
              <div className="value-item">
                <i className="fa-solid fa-check-double"></i>
                <div>
                  <strong>Calidad y Resistencia:</strong>
                  <span>Hilos de alta densidad y telas seleccionadas para uso diario.</span>
                </div>
              </div>

              <div className="value-item">
                <i className="fa-solid fa-handshake"></i>
                <div>
                  <strong>Trato Directo y Cumplimiento:</strong>
                  <span>Precios directos de fábrica sin sobrecostos ni demoras.</span>
                </div>
              </div>
            </div>

            <div className="quienes-cta">
              <a
                href={`https://wa.me/${WHATSAPP_NUMBER}?text=Hola%20Hamacats!%20Quiero%20conocer%20m%C3%A1s%20sobre%20sus%20productos`}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-whatsapp"
              >
                <i className="fa-brands fa-whatsapp"></i> Hablar con Hamacats
              </a>
              {onNavigatePage && (
                <button
                  className="btn btn-outline"
                  onClick={() => onNavigatePage('mayoristas')}
                >
                  <i className="fa-solid fa-calculator"></i> Ver Precios Mayoristas
                </button>
              )}
            </div>
          </div>

          <div className="quienes-stats-column">
            <div className="stat-card highlight-card">
              <span className="stat-number">3 Años</span>
              <span className="stat-title">Confeccionando Calidad</span>
              <p className="stat-desc">Trayectoria comprobada en Bogotá.</p>
            </div>

            <div className="stat-card">
              <span className="stat-number">25+</span>
              <span className="stat-title">Tiendas Aliadas</span>
              <p className="stat-desc">Pet shops recurrentes en Bogotá y Soacha.</p>
            </div>

            <div className="stat-card">
              <span className="stat-number">100%</span>
              <span className="stat-title">Producción Propia</span>
              <p className="stat-desc">Fabricación sin intermediarios.</p>
            </div>

            <div className="taller-photo-box">
              <img src="/photos/hamacats_photo_10.jpg" alt="Fabricación Hamacats" className="taller-img" />
              <span className="taller-caption"><i className="fa-solid fa-camera"></i> Planta de fabricación Hamacats Bogotá / Soacha</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
