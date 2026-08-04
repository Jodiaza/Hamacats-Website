import React from 'react';
import { WHATSAPP_NUMBER, WHATSAPP_DISPLAY, INSTAGRAM_HANDLE, INSTAGRAM_URL, BUSINESS_INFO } from '../data/catalog';

export const Footer: React.FC = () => {
  return (
    <footer className="footer">
      <div className="container footer-grid">
        <div className="footer-col brand-col">
          <div className="footer-logo">
            <img src="/logo.jpg" alt="Hamacats Logo" />
            <span>Hamacats</span>
          </div>
          <p>
            Fabricantes de hamacas artesanales para gatos en Colombia. Surtimos directamente a tiendas de mascotas, pet shops y veterinarias en Bogotá y Soacha.
          </p>
          <div className="social-links">
            <a href={INSTAGRAM_URL} target="_blank" rel="noopener noreferrer" aria-label="Instagram">
              <i className="fa-brands fa-instagram"></i>
            </a>
            <a href={`https://wa.me/${WHATSAPP_NUMBER}`} target="_blank" rel="noopener noreferrer" aria-label="WhatsApp">
              <i className="fa-brands fa-whatsapp"></i>
            </a>
          </div>
        </div>

        <div className="footer-col">
          <h4>Ventas al por Mayor</h4>
          <ul>
            <li><a href="#mayoristas">Calculadora Mayorista</a></li>
            <li><a href="#productos">Nuestras 3 Referencias</a></li>
            <li><a href="#quienes-somos">Sobre Nuestro Taller</a></li>
            <li><a href="#faqs">Preguntas Frecuentes</a></li>
            <li><a href="/CATALOGO_HAMACATS_2025.pdf" download>Descargar Catálogo PDF</a></li>
          </ul>
        </div>

        <div className="footer-col contact-col">
          <h4>Contacto Comercial B2B</h4>
          <p><i className="fa-solid fa-location-dot"></i> {BUSINESS_INFO.location}</p>
          <p><i className="fa-brands fa-whatsapp"></i> {WHATSAPP_DISPLAY}</p>
          <p><i className="fa-brands fa-instagram"></i> {INSTAGRAM_HANDLE}</p>
          <a
            href={`https://wa.me/${WHATSAPP_NUMBER}?text=Hola%20Hamacats!%20Quiero%20hablar%20con%20un%20asesor%20comercial`}
            target="_blank"
            rel="noopener noreferrer"
            className="btn btn-whatsapp-sm margin-top"
          >
            <i className="fa-brands fa-whatsapp"></i> Asesoría Mayorista Directa
          </a>
        </div>
      </div>

      <div className="footer-bottom">
        <div className="container text-center">
          <p>&copy; 2026 Hamacats - Venta al por Mayor para Tiendas de Mascotas. Todos los derechos reservados. Hecho en Bogotá / Soacha, Colombia.</p>
        </div>
      </div>
    </footer>
  );
};
