import React, { useState } from 'react';
import { WHATSAPP_NUMBER, WHATSAPP_DISPLAY, INSTAGRAM_HANDLE, INSTAGRAM_URL, BUSINESS_INFO } from '../data/catalog';

export const ContactSection: React.FC = () => {
  const [formName, setFormName] = useState('');
  const [formMessage, setFormMessage] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    let text = `📩 *CONTACTO COMERCIAL HAMACATS* 📩\n\n`;
    text += `🏢 *Tienda / Negocio:* ${formName || 'Tienda'}\n`;
    text += `💬 *Mensaje:* ${formMessage || 'Hola Hamacats, deseo información mayorista'}\n`;

    const encoded = encodeURIComponent(text);
    window.open(`https://wa.me/${WHATSAPP_NUMBER}?text=${encoded}`, '_blank');
  };

  return (
    <section className="section section-contact" id="contacto">
      <div className="container">
        <div className="contact-grid">
          <div className="contact-info-col">
            <span className="section-subtitle">Contacto Directo</span>
            <h2 className="section-title">¿Tienes preguntas o quieres hacer un pedido?</h2>
            <p className="lead-text">
              Atendemos directamente a tiendas de mascotas, pet shops y veterinarias en Bogotá y Soacha.
            </p>

            <div className="contact-details-list">
              <div className="contact-detail-item">
                <div className="contact-icon"><i className="fa-brands fa-whatsapp"></i></div>
                <div>
                  <strong>WhatsApp Comercial:</strong>
                  <a href={`https://wa.me/${WHATSAPP_NUMBER}`} target="_blank" rel="noopener noreferrer">
                    {WHATSAPP_DISPLAY}
                  </a>
                </div>
              </div>

              <div className="contact-detail-item">
                <div className="contact-icon"><i className="fa-brands fa-instagram"></i></div>
                <div>
                  <strong>Instagram Oficial:</strong>
                  <a href={INSTAGRAM_URL} target="_blank" rel="noopener noreferrer">
                    {INSTAGRAM_HANDLE}
                  </a>
                </div>
              </div>

              <div className="contact-detail-item">
                <div className="contact-icon"><i className="fa-solid fa-location-dot"></i></div>
                <div>
                  <strong>Ubicación:</strong>
                  <span>{BUSINESS_INFO.location}</span>
                </div>
              </div>
            </div>
          </div>

          <div className="contact-form-card">
            <h3>Escríbenos un Mensaje</h3>
            <form onSubmit={handleSubmit}>
              <div className="form-group">
                <label htmlFor="contactFormName">Nombre de tu Tienda de Mascotas:</label>
                <input
                  id="contactFormName"
                  type="text"
                  className="form-control"
                  placeholder="Ej: PetShop San Mateo - Soacha"
                  value={formName}
                  onChange={(e) => setFormName(e.target.value)}
                  required
                />
              </div>

              <div className="form-group">
                <label htmlFor="contactFormMsg">¿Qué información o pedido necesitas?:</label>
                <textarea
                  id="contactFormMsg"
                  className="form-control"
                  rows={4}
                  placeholder="Escribe aquí tu consulta..."
                  value={formMessage}
                  onChange={(e) => setFormMessage(e.target.value)}
                ></textarea>
              </div>

              <button type="submit" className="btn btn-whatsapp btn-block btn-lg">
                <i className="fa-brands fa-whatsapp"></i> Enviar Mensaje a WhatsApp
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
};
