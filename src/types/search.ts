export interface SearchProduct {
  id: number;
  title: string; 
  image: string; 
  price: number; 
  oldPrice?: number; 
  discount?: number; 
  isHit?: boolean; 
  article?: string; 
  inStock?: boolean; 
  category?: string; 
}
