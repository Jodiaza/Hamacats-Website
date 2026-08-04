import React from 'react';
import { WHATSAPP_NUMBER } from '../data/catalog';
import { PageRoute } from '../types';

interface HeroProps {
  onNavigatePage: (page: PageRoute) => void;
}

export const Hero: React.FC<HeroProps> = ({ onNavigatePage }) => {
  return (
    <header className="hero" id="home">
      <div className="hero-bg-shapes">
        <div className="shape shape-1"></div>
        <div className="shape shape-2"></div>
      </div>

      <div className="container hero-grid">
        <div className="hero-text">
          <div className="badge hero-badge">
            <i className="fa-solid fa-fire"></i> Hamacats Colombia &nbsp;•&nbsp; Venta Mayorista para Tiendas
          </div>

          <h1 className="hero-title">
            Hamacas para gatos de alta rotación <span className="highlight">para tu tienda de mascotas</span>
          </h1>

          <p className="hero-description">
            Fabricamos en Bogotá hamacas resistentes, cómodas y fáciles de lavar en una amplia variedad de colores. Aumenta las ganancias de tu pet shop con precios directos de fábrica y excelente margen comercial.
          </p>

          {/* Clean 3 Key Answers (<10s rule) */}
          <div className="hero-quick-answers">
            <div className="answer-card">
              <i className="fa-solid fa-paw"></i>
              <div>
                <strong>¿Qué ofrecemos?</strong>
                <span>Hamacas de ventana y pared al por mayor.</span>
              </div>
            </div>

            <div className="answer-card">
              <i className="fa-solid fa-palette"></i>
              <div>
                <strong>¿Variedad de Colores?</strong>
                <span>Múltiples tonos y acabados a tu elección.</span>
              </div>
            </div>

            <div className="answer-card">
              <i className="fa-solid fa-location-dot"></i>
              <div>
                <strong>¿Ubicación?</strong>
                <span>Fabricación local en Bogotá / Soacha.</span>
              </div>
            </div>
          </div>

          {/* Marketing CTAs */}
          <div className="hero-dual-cta">
            <button
              className="btn btn-primary btn-lg"
              onClick={() => onNavigatePage('mayoristas')}
            >
              <i className="fa-solid fa-calculator"></i> Ver Precios Mayoristas
            </button>

            <a
              href={`https://wa.me/${WHATSAPP_NUMBER}?text=Hola%20Hamacats!%20Quiero%20cotizar%20pedido%20al%20por%20mayor%20para%20mi%20tienda`}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-whatsapp btn-lg"
            >
              <i className="fa-brands fa-whatsapp"></i> Hablar con Asesor
            </a>
          </div>

          <div className="hero-subtext">
            <span><i className="fa-solid fa-check"></i> Entregas en 24-48h en Bogotá</span>
            <span><i className="fa-solid fa-check"></i> Gran variedad de colores y telas</span>
            <span><i className="fa-solid fa-check"></i> +25 pet shops aliadas</span>
          </div>
        </div>

        <div className="hero-visual">
          <div className="hero-card-featured">
            <img src="/photos/hamacats_photo_5.jpg" alt="Hamaca Piel de Conejo Hamacats" className="hero-main-img" />
            <div className="floating-badge badge-top">
              <i className="fa-solid fa-star"></i> Piel de Conejo (60% de pedidos)
            </div>
            <div className="floating-badge badge-bottom">
              <i className="fa-solid fa-shield-heart"></i> Costura doble reforzada
            </div>
          </div>
        </div>
      </div>
    </header>
  );
};
