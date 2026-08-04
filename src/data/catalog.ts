import { Product, PhotoItem } from '../types';

export const WHATSAPP_NUMBER = '573015181916';
export const WHATSAPP_DISPLAY = '+57 301 518 1916';
export const INSTAGRAM_HANDLE = '@hamacats_';
export const INSTAGRAM_URL = 'https://www.instagram.com/hamacats_';

export const BUSINESS_INFO = {
  name: 'Hamacats',
  tagline: 'Hamacas Premium para Gatos al por Mayor',
  location: 'Bogotá / Soacha, Colombia',
  yearsOperating: 3,
  activeStoresCount: 25,
};

// Las 3 Referencias Reales con variedad de colores y sin mínimo de 6 unidades
export const PRODUCTS: Product[] = [
  {
    id: 'piel-de-conejo',
    name: 'Hamaca Piel de Conejo',
    subtitle: 'Nuestra referencia #1 en ventas (60% de los pedidos)',
    wholesalePrice: 30000,
    suggestedRetailPrice: 55000,
    manufacturingCostApprox: 13000,
    salesPercentage: 60,
    fabricName: 'Piel de Conejo Sintética',
    description: 'La hamaca favorita por su textura ultrasuave. Alta rotación asegurada en la vitrina de tu pet shop con una amplia gama de colores a elegir.',
    materials: [
      'Tela Piel de Conejo sintética súper suave',
      'Soporta hasta 15 kg con total seguridad',
      'Ventosas de alta sujeción para ventana/pared',
      'Costura manual reforzada'
    ],
    benefitsForStore: [
      'Referencia de mayor rotación (60% de pedidos)',
      '83% de margen de utilidad para tu negocio',
      'Precio de venta muy atractivo ($55.000 COP)'
    ],
    availableColors: ['Amplia variedad de colores (Gris, Beige, Rosa, Azul, Negro y tonos de temporada)'],
    images: [
      '/photos/hamacats_photo_5.jpg',
      '/photos/hamacats_photo_1.jpg',
      '/photos/hamacats_photo_6.jpg'
    ],
    featuredImage: '/photos/hamacats_photo_5.jpg',
    isTopSeller: true
  },
  {
    id: 'terciopelo',
    name: 'Hamaca Terciopelo Royale',
    subtitle: 'Elegancia y brillo sutil para vitrinas de gama alta',
    wholesalePrice: 40000,
    suggestedRetailPrice: 70000,
    manufacturingCostApprox: 21000,
    salesPercentage: 30,
    fabricName: 'Terciopelo Premium',
    description: 'Confeccionada en terciopelo elegante de tacto sedoso. Excelente valor percibido para clientes exigentes.',
    materials: [
      'Tela Terciopelo premium de alta densidad',
      'Soportes reforzados para 15 kg',
      'Funda desmontable y lavable',
      'Confección limpia hecha en Bogotá'
    ],
    benefitsForStore: [
      '75% de margen comercial sobre costo mayorista',
      'Alto valor percibido en tu exhibición',
      'Ideal para pet shops y veterinarias de gama alta'
    ],
    availableColors: ['Variedad de tonos elegantes (Azul Noche, Verde Esmeralda, Gris Plomo, Rojo Vino y más)'],
    images: [
      '/photos/hamacats_photo_3.jpg',
      '/photos/hamacats_photo_2.jpg',
      '/photos/hamacats_photo_4.jpg'
    ],
    featuredImage: '/photos/hamacats_photo_3.jpg'
  },
  {
    id: 'peluche',
    name: 'Hamaca Peluche Acolchada',
    subtitle: 'Máximo confort térmico para el clima de Bogotá',
    wholesalePrice: 40000,
    suggestedRetailPrice: 70000,
    manufacturingCostApprox: 23000,
    salesPercentage: 10,
    fabricName: 'Peluche Afelpado',
    description: 'La opción más abrigada y afelpada de Hamacats. Aislamiento térmico perfecto para días fríos.',
    materials: [
      'Tela Peluche afelpada de pelo medio',
      'Relleno acolchado para mayor amortiguación',
      'Estructura probada de hasta 15 kg',
      'Costuras de seguridad'
    ],
    benefitsForStore: [
      'Ideal para el clima frío de Bogotá y la sabana',
      'Variedad atractiva para tu catálogo',
      '75% de rentabilidad en tu tienda'
    ],
    availableColors: ['Múltiples colores cálidos (Marfil, Gris Topo, Marrón, Beige y combinaciones)'],
    images: [
      '/photos/hamacats_photo_4.jpg',
      '/photos/hamacats_photo_7.jpg',
      '/photos/hamacats_photo_8.jpg'
    ],
    featuredImage: '/photos/hamacats_photo_4.jpg'
  }
];

export const GALLERY_PHOTOS: PhotoItem[] = [
  { id: 1, title: 'Hamaca de Ventana', image: '/photos/hamacats_photo_1.jpg' },
  { id: 2, title: 'Hamaca Piel de Conejo', image: '/photos/hamacats_photo_5.jpg' },
  { id: 3, title: 'Hamaca Terciopelo Royale', image: '/photos/hamacats_photo_3.jpg' },
  { id: 4, title: 'Hamaca Peluche Acolchada', image: '/photos/hamacats_photo_4.jpg' },
  { id: 5, title: 'Costuras Reforzadas', image: '/photos/hamacats_photo_2.jpg' },
  { id: 6, title: 'Fabricación Hamacats', image: '/photos/hamacats_photo_10.jpg' },
  { id: 7, title: 'Camas y Accesorios', image: '/photos/hamacats_photo_7.jpg' },
  { id: 8, title: 'Gato en Hamacats', image: '/photos/hamacats_photo_9.jpg' }
];

export const FAQS = [
  {
    question: '¿Cómo funcionan los pedidos al por mayor?',
    answer: 'Te ofrecemos flexibilidad según la necesidad de tu tienda. Puedes coordinar las cantidades y combinar las referencias de Piel de Conejo, Terciopelo y Peluche según prefieras.',
  },
  {
    question: '¿Tiempos de entrega en Bogotá y Soacha?',
    answer: 'Enviamos directo a tu negocio en 24 a 48 horas.',
  },
  {
    question: '¿Qué variedad de colores tienen?',
    answer: 'Manejamos una amplia variedad de colores y tonos para cada referencia (Gris, Beige, Azul, Rosa, Verde, Negro, entre otros) que puedes seleccionar para tu tienda.',
  },
  {
    question: '¿Qué margen le deja a mi negocio?',
    answer: 'Ganancia del 50% al 83% según la referencia sobre tu precio de compra mayorista.',
  },
  {
    question: '¿Dónde están ubicados?',
    answer: 'Somos una empresa radicada en Bogotá / Soacha y despachamos a toda la ciudad.',
  },
  {
    question: '¿Cuánto peso aguantan?',
    answer: 'Resistencia comprobada de hasta 15 kg.',
  }
];
