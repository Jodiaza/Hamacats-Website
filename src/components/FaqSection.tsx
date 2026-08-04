import React, { useState } from 'react';
import { FAQS } from '../data/catalog';

export const FaqSection: React.FC = () => {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section className="section section-faqs" id="faqs">
      <div className="container">
        <div className="section-header text-center">
          <span className="section-subtitle">Respuestas Rápidas</span>
          <h2 className="section-title">Preguntas Frecuentes de Tiendas Aliadas</h2>
          <p className="section-desc">
            Resolvemos las dudas más habituales sobre compras al por mayor, pedidos mínimos y tiempos de entrega.
          </p>
        </div>

        <div className="faq-accordion">
          {FAQS.map((faq, idx) => {
            const isOpen = openIndex === idx;
            return (
              <div key={idx} className={`faq-item ${isOpen ? 'open' : ''}`}>
                <button
                  className="faq-question"
                  onClick={() => setOpenIndex(isOpen ? null : idx)}
                >
                  <span>{faq.question}</span>
                  <i className={`fa-solid ${isOpen ? 'fa-minus' : 'fa-plus'}`}></i>
                </button>
                {isOpen && (
                  <div className="faq-answer">
                    <p>{faq.answer}</p>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
