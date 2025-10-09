export type CatalogItem = {
  icon: string;
  title: string;
  isSpecial?: boolean;
};

export type DiscountItem = {
  img: string;
  title: string;
  value: number;
};

export type Product = {
  id: number;
  category: string;
  title: string;
  price: number;
  oldPrice?: number;
  discount?: number;
  image: string;
  isHit?: boolean;
  status?: string;
};

export interface CatalogMenuProps {
  isOpen: boolean;
  onClose: () => void;
}

export interface Category {
  name: string;
  subcategories: {
    name: string;
    sections: string[];
  }[];
}