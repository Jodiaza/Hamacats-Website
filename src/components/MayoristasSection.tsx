import React, { useState } from 'react';
import { PRODUCTS, WHATSAPP_NUMBER } from '../data/catalog';

export const MayoristasSection: React.FC = () => {
  const [conejoQty, setConejoQty] = useState(5);
  const [terciopeloQty, setTerciopeloQty] = useState(3);
  const [pelucheQty, setPelucheQty] = useState(2);

  const totalUnits = conejoQty + terciopeloQty + pelucheQty;
  const totalInversion = conejoQty * 30000 + terciopeloQty * 40000 + pelucheQty * 40000;
  const totalRevenue = conejoQty * 55000 + terciopeloQty * 70000 + pelucheQty * 70000;
  const estimatedProfit = totalRevenue - totalInversion;

  const handleSendB2BOrder = () => {
    let msg = `🏪 *PEDIDO MAYORISTA - HAMACATS* 🏪\n\n`;
    msg += `Hola Hamacats, quiero cotizar el siguiente pedido para mi tienda de mascotas:\n\n`;
    if (conejoQty > 0) msg += `• ${conejoQty}x Hamaca Piel de Conejo ($30.000 COP c/u)\n`;
    if (terciopeloQty > 0) msg += `• ${terciopeloQty}x Hamaca Terciopelo Royale ($40.000 COP c/u)\n`;
    if (pelucheQty > 0) msg += `• ${pelucheQty}x Hamaca Peluche Acolchada ($40.000 COP c/u)\n`;
    msg += `\n📊 Total Unidades: ${totalUnits} unds\n`;
    msg += `💰 Inversión Mayorista: $${totalInversion.toLocaleString('es-CO')} COP\n\n`;
    msg += `Por favor envíenme disponibilidad de colores para coordinar el despacho a mi negocio. ¡Gracias!`;

    const encoded = encodeURIComponent(msg);
    window.open(`https://wa.me/${WHATSAPP_NUMBER}?text=EncodedMsg`.replace('EncodedMsg', encoded), '_blank');
  };

  return (
    <section className="section section-mayoristas" id="mayoristas">
      <div className="container">
        <div className="section-header text-center">
          <span className="section-subtitle">Venta al por Mayor</span>
          <h2 className="section-title">Surte tu Tienda Directamente con Hamacats</h2>
          <p className="section-desc">
            Excelente margen de ganancia, entregas en 24-48h en Bogotá/Soacha y gran variedad de colores para tu exhibición.
          </p>
        </div>

        {/* Benefits Grid */}
        <div className="b2b-benefits-grid">
          <div className="b2b-card">
            <div className="b2b-icon"><i className="fa-solid fa-sack-dollar"></i></div>
            <h3>Alta Rentabilidad</h3>
            <p>Compras a precio de fábrica ($30k - $40k COP) y vendes entre $55k y $70k COP en tu negocio.</p>
          </div>

          <div className="b2b-card">
            <div className="b2b-icon"><i className="fa-solid fa-truck-fast"></i></div>
            <h3>Entregas en 24h - 48h</h3>
            <p>Despachos rápidos en Bogotá y Soacha para mantener tu exhibición siempre surtida.</p>
          </div>

          <div className="b2b-card">
            <div className="b2b-icon"><i className="fa-solid fa-palette"></i></div>
            <h3>Variedad de Colores</h3>
            <p>Contamos con múltiples colores y tonos en cada referencia para atraer a todo tipo de compradores en tu vitrina.</p>
          </div>

          <div className="b2b-card">
            <div className="b2b-icon"><i className="fa-solid fa-handshake"></i></div>
            <h3>Atención Directa</h3>
            <p>Sin intermediarios ni trámites. Trato directo con los fabricantes de Hamacats.</p>
          </div>
        </div>

        {/* Calculator */}
        <div className="calculator-box">
          <div className="calc-header">
            <h3><i className="fa-solid fa-calculator"></i> Cotizador Rápido para tu Tienda</h3>
            <p>Ajusta las cantidades y calcula tu pedido al instante:</p>
          </div>

          <div className="calc-grid">
            <div className="calc-inputs">
              <div className="calc-row">
                <div className="calc-info">
                  <strong>Hamaca Piel de Conejo</strong>
                  <span className="calc-prices">Mayorista: $30.000 COP | Venta Sugerida: $55.000 COP</span>
                </div>
                <div className="calc-controls">
                  <button onClick={() => setConejoQty(Math.max(0, conejoQty - 1))}>-</button>
                  <span>{conejoQty} unds</span>
                  <button onClick={() => setConejoQty(conejoQty + 1)}>+</button>
                </div>
              </div>

              <div className="calc-row">
                <div className="calc-info">
                  <strong>Hamaca Terciopelo Royale</strong>
                  <span className="calc-prices">Mayorista: $40.000 COP | Venta Sugerida: $70.000 COP</span>
                </div>
                <div className="calc-controls">
                  <button onClick={() => setTerciopeloQty(Math.max(0, terciopeloQty - 1))}>-</button>
                  <span>{terciopeloQty} unds</span>
                  <button onClick={() => setTerciopeloQty(terciopeloQty + 1)}>+</button>
                </div>
              </div>

              <div className="calc-row">
                <div className="calc-info">
                  <strong>Hamaca Peluche Acolchada</strong>
                  <span className="calc-prices">Mayorista: $40.000 COP | Venta Sugerida: $70.000 COP</span>
                </div>
                <div className="calc-controls">
                  <button onClick={() => setPelucheQty(Math.max(0, pelucheQty - 1))}>-</button>
                  <span>{pelucheQty} unds</span>
                  <button onClick={() => setPelucheQty(pelucheQty + 1)}>+</button>
                </div>
              </div>
            </div>

            <div className="calc-summary">
              <h4>Resumen de tu Pedido</h4>

              <div className="summary-row">
                <span>Total Unidades:</span>
                <strong>{totalUnits} unds</strong>
              </div>

              <div className="summary-row">
                <span>Tu Inversión:</span>
                <strong>${totalInversion.toLocaleString('es-CO')} COP</strong>
              </div>

              <div className="summary-row profit-highlight">
                <span>Tu Ganancia Estimada:</span>
                <span className="profit-amount">+ ${estimatedProfit.toLocaleString('es-CO')} COP</span>
              </div>

              <button className="btn btn-whatsapp btn-block btn-lg" onClick={handleSendB2BOrder}>
                <i className="fa-brands fa-whatsapp"></i> Solicitar este Lote por WhatsApp
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
