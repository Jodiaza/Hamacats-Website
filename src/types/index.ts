export type PageRoute = 'home' | 'quienes-somos' | 'productos' | 'mayoristas' | 'preguntas' | 'contacto';

export type ProductId = 'piel-de-conejo' | 'terciopelo' | 'peluche';

export interface Product {
  id: ProductId;
  name: string;
  subtitle: string;
  wholesalePrice: number;
  suggestedRetailPrice: number;
  manufacturingCostApprox: number;
  salesPercentage: number;
  fabricName: string;
  description: string;
  materials: string[];
  benefitsForStore: string[];
  availableColors: string[];
  images: string[];
  featuredImage: string;
  isTopSeller?: boolean;
}

export interface PhotoItem {
  id: number;
  title: string;
  image: string;
}
