import React, { useState } from 'react';
import { Product } from '../types';
import { WHATSAPP_NUMBER } from '../data/catalog';

interface B2COrderModalProps {
  product: Product | null;
  onClose: () => void;
}

export const B2COrderModal: React.FC<B2COrderModalProps> = ({ product, onClose }) => {
  if (!product) return null;

  const [quantity, setQuantity] = useState(1);
  const [selectedColor, setSelectedColor] = useState(product.availableColors[0] || 'Gris');
  const [customerName, setCustomerName] = useState('');
  const [city, setCity] = useState('Bogotá');

  const totalPrice = product.suggestedRetailPrice * quantity;

  const handleSendB2COrder = () => {
    let msg = `🐱 *NUEVO PEDIDO B2C - HAMACATS* 🐱\n\n`;
    msg += `Hola, quiero comprar la siguiente hamaca para mi gato:\n\n`;
    msg += `• *Producto:* ${product.name}\n`;
    msg += `• *Cantidad:* ${quantity} und(s)\n`;
    msg += `• *Color:* ${selectedColor}\n`;
    msg += `• *Total a Pagar:* $${totalPrice.toLocaleString('es-CO')} COP\n\n`;
    msg += `👤 *Nombre:* ${customerName.trim() || 'Cliente'}\n`;
    msg += `📍 *Ciudad/Ubicación:* ${city}\n\n`;
    msg += `Por favor confirmen disponibilidad para coordinar el envío. ¡Gracias!`;

    const encoded = encodeURIComponent(msg);
    window.open(`https://wa.me/${WHATSAPP_NUMBER}?text=${encoded}`, '_blank');
    onClose();
  };

  return (
    <div className="lightbox active" onClick={onClose}>
      <div className="lightbox-content b2c-modal-content" onClick={(e) => e.stopPropagation()}>
        <button className="lightbox-close" onClick={onClose}>&times;</button>
        
        <div className="b2c-modal-grid">
          <img src={product.featuredImage} alt={product.name} className="modal-product-img" />
          
          <div className="modal-details">
            <span className="badge"><i className="fa-solid fa-cat"></i> Compra Directa para Tu Gato</span>
            <h3>{product.name}</h3>
            <p className="modal-subtitle">{product.subtitle}</p>

            <div className="modal-price">
              Precio: <strong>${product.suggestedRetailPrice.toLocaleString('es-CO')} COP</strong>
            </div>

            <div className="form-group">
              <label>Selecciona Color:</label>
              <select
                className="form-control"
                value={selectedColor}
                onChange={(e) => setSelectedColor(e.target.value)}
              >
                {product.availableColors.map((col, idx) => (
                  <option key={idx} value={col}>{col}</option>
                ))}
              </select>
            </div>

            <div className="form-group">
              <label>Cantidad:</label>
              <div className="quantity-controls">
                <button onClick={() => setQuantity(Math.max(1, quantity - 1))}>-</button>
                <span>{quantity}</span>
                <button onClick={() => setQuantity(quantity + 1)}>+</button>
              </div>
            </div>

            <div className="form-group">
              <label>Tu Nombre:</label>
              <input
                type="text"
                className="form-control"
                placeholder="Ej: Ana María"
                value={customerName}
                onChange={(e) => setCustomerName(e.target.value)}
              />
            </div>

            <div className="form-group">
              <label>Ciudad de Envío:</label>
              <select
                className="form-control"
                value={city}
                onChange={(e) => setCity(e.target.value)}
              >
                <option value="Bogotá">Bogotá</option>
                <option value="Soacha">Soacha</option>
                <option value="Medellín">Medellín</option>
                <option value="Cali">Cali</option>
                <option value="Otra Ciudad Colombia">Otra Ciudad en Colombia</option>
              </select>
            </div>

            <div className="modal-total-line">
              <span>Total Estimado:</span>
              <strong>${totalPrice.toLocaleString('es-CO')} COP</strong>
            </div>

            <button className="btn btn-whatsapp btn-block btn-lg" onClick={handleSendB2COrder}>
              <i className="fa-brands fa-whatsapp"></i> Finalizar Pedido por WhatsApp
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
