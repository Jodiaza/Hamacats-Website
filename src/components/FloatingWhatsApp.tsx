import React from 'react';
import { WHATSAPP_NUMBER } from '../data/catalog';

export const FloatingWhatsApp: React.FC = () => {
  return (
    <a
      href={`https://wa.me/${WHATSAPP_NUMBER}?text=Hola%20Hamacats!%20Tengo%20una%20tienda%20de%20mascotas%20y%20quiero%20informaci%C3%B3n%20al%20por%20mayor`}
      target="_blank"
      rel="noopener noreferrer"
      className="floating-whatsapp"
      title="Hablar con Asesor Mayorista"
    >
      <i className="fa-brands fa-whatsapp"></i>
      <span className="whatsapp-tooltip">Pedidos por WhatsApp</span>
    </a>
  );
};
