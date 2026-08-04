import React, { useState, useImperativeHandle, forwardRef } from 'react';
import { WHATSAPP_NUMBER } from '../data/catalog';

export interface WholesaleSimulatorRef {
  addItem: (id: string) => void;
}

export const WholesaleSimulator = forwardRef<WholesaleSimulatorRef>((_, ref) => {
  const [quantities, setQuantities] = useState<Record<string, number>>({
    jovelina: 0,
    antirasguno: 0,
    peluche: 0,
    conejo: 0,
    terciopelo: 0,
  });

  const [storeName, setStoreName] = useState('');
  const [storeCity, setStoreCity] = useState('Soacha');

  const itemDetails = [
    { id: 'jovelina', name: 'Hamaca Tela Jovelina (50x55 cm)', price: 40000 },
    { id: 'antirasguno', name: 'Hamaca Tela Antirasguño (50x55 cm)', price: 40000 },
    { id: 'peluche', name: 'Hamaca Tela Peluche (50x55 cm)', price: 40000 },
    { id: 'conejo', name: 'Hamaca Piel de Conejo (50x55 cm)', price: 30000 },
    { id: 'terciopelo', name: 'Hamaca Terciopelo Lujo (50x55 cm)', price: 45000 },
  ];

  useImperativeHandle(ref, () => ({
    addItem: (id: string) => {
      const map: Record<string, string> = {
        '1': 'jovelina',
        '2': 'antirasguno',
        '3': 'peluche',
        '4': 'conejo',
        '5': 'terciopelo',
      };
      const key = map[id];
      if (key) {
        setQuantities((prev) => ({ ...prev, [key]: (prev[key] || 0) + 1 }));
      }
    },
  }));

  const handleQuantityChange = (id: string, delta: number) => {
    setQuantities((prev) => {
      const current = prev[id] || 0;
      const updated = Math.max(0, current + delta);
      return { ...prev, [id]: updated };
    });
  };

  const handleInputChange = (id: string, value: string) => {
    const val = parseInt(value, 10);
    setQuantities((prev) => ({
      ...prev,
      [id]: isNaN(val) || val < 0 ? 0 : val,
    }));
  };

  // Compute Totals
  const totalUnits = Object.values(quantities).reduce((acc, q) => acc + q, 0);
  const subtotal = itemDetails.reduce((acc, item) => acc + item.price * (quantities[item.id] || 0), 0);

  let discountPercent = 0;
  let discountLabel = 'Precios de Fábrica';

  if (totalUnits >= 20) {
    discountPercent = 0.1;
    discountLabel = '10% Desc. Mayorista Especial';
  } else if (totalUnits >= 10) {
    discountPercent = 0.05;
    discountLabel = '5% Desc. Volumen';
  } else if (totalUnits > 0) {
    discountLabel = 'Precio Fábrica Estándar';
  } else {
    discountLabel = 'Ingresa cantidades';
  }

  const finalTotal = subtotal * (1 - discountPercent);

  const handleSendWhatsApp = () => {
    if (totalUnits === 0) {
      alert('Por favor selecciona al menos 1 unidad en el simulador para armar tu pedido.');
      return;
    }

    const store = storeName.trim() || 'Mi Tienda / Pet Shop';
    let message = `🐾 *NUEVO PEDIDO MAYORISTA - HAMACATS (React App)* 🐾\n\n`;
    message += `🏢 *Negocio:* ${store}\n`;
    message += `📍 *Ubicación:* ${storeCity}\n\n`;
    message += `📦 *DETALLE DEL PEDIDO:*\n`;

    itemDetails.forEach((item) => {
      const qty = quantities[item.id] || 0;
      if (qty > 0) {
        message += `• ${qty}x ${item.name}\n`;
      }
    });

    message += `\n📊 *Total Unidades:* ${totalUnits} unds\n`;
    message += `💰 *Total Estimado:* $${finalTotal.toLocaleString('es-CO')} COP\n\n`;
    message += `Hola, quiero confirmar disponibilidad y coordinar la entrega de este pedido. ¡Gracias!`;

    const encodedMsg = encodeURIComponent(message);
    const waUrl = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodedMsg}`;
    window.open(waUrl, '_blank');
  };

  return (
    <section className="section section-simulator" id="cotizador">
      <div className="container">
        <div className="simulator-wrapper">
          <div className="simulator-header">
            <span className="badge badge-light">
              <i className="fa-solid fa-wand-magic-sparkles"></i> Herramienta React B2B
            </span>
            <h2>Simulador de Pedido Mayorista B2B</h2>
            <p>
              Selecciona la cantidad de unidades que deseas pedir para tu negocio y genera tu cotización con envío instantáneo a nuestro WhatsApp de ventas.
            </p>
          </div>

          <div className="simulator-grid">
            <div className="simulator-items">
              {itemDetails.map((item) => (
                <div key={item.id} className="sim-row">
                  <div className="sim-item-info">
                    <strong>{item.name}</strong>
                    <span className="sim-price-unit">${item.price.toLocaleString('es-CO')} COP / unid</span>
                  </div>
                  <div className="sim-controls">
                    <button className="sim-btn" onClick={() => handleQuantityChange(item.id, -1)}>
                      -
                    </button>
                    <input
                      type="number"
                      className="sim-input"
                      value={quantities[item.id] || 0}
                      onChange={(e) => handleInputChange(item.id, e.target.value)}
                    />
                    <button className="sim-btn" onClick={() => handleQuantityChange(item.id, 1)}>
                      +
                    </button>
                  </div>
                </div>
              ))}
            </div>

            <div className="simulator-summary">
              <h3>Resumen de tu Cotización</h3>

              <div className="summary-line">
                <span>Total Unidades:</span>
                <strong>{totalUnits} unds</strong>
              </div>

              <div className="summary-line">
                <span>Subtotal Pedido:</span>
                <strong>${subtotal.toLocaleString('es-CO')} COP</strong>
              </div>

              <div className="summary-line highlight-discount">
                <span>Descuento Taller:</span>
                <span className="discount-pill">{discountLabel}</span>
              </div>

              <div className="summary-total">
                <span>Total Estimado:</span>
                <span className="total-price">${finalTotal.toLocaleString('es-CO')} COP</span>
              </div>

              <div className="sim-store-form">
                <label htmlFor="storeNameInput">Nombre de tu Tienda / Negocio:</label>
                <input
                  id="storeNameInput"
                  type="text"
                  placeholder="Ej: PetShop San Mateo - Soacha"
                  className="form-control"
                  value={storeName}
                  onChange={(e) => setStoreName(e.target.value)}
                />

                <label htmlFor="storeCitySelect">Ciudad / Ubicación:</label>
                <select
                  id="storeCitySelect"
                  className="form-control"
                  value={storeCity}
                  onChange={(e) => setStoreCity(e.target.value)}
                >
                  <option value="Soacha">Soacha</option>
                  <option value="Bogotá - Norte">Bogotá - Norte</option>
                  <option value="Bogotá - Sur">Bogotá - Sur</option>
                  <option value="Bogotá - Occidente/Centro">Bogotá - Occidente / Centro</option>
                  <option value="Otra Ciudad (Envío Nacional)">Otra Ciudad (Envío Nacional)</option>
                </select>
              </div>

              <button className="btn btn-whatsapp btn-block btn-lg" onClick={handleSendWhatsApp}>
                <i className="fa-brands fa-whatsapp"></i> Enviar Pedido a WhatsApp
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
});
