export interface Product {
  id: string;
  name: string;
  category: string;
  price: number;
  condition: "New" | "Used" | "Remanufactured";
  compatibility: string[];
  partNumber: string;
  oemNumber: string;
  warranty: string;
  image: string;
  brand: string;
  availability: "In Stock" | "Out of Stock" | "Special Order";
  description?: string;
  features?: string[];
}

export interface Category {
  id: string;
  name: string;
  count: number;
  image: string;
  icon: string;
}

export interface Testimonial {
  id: string;
  name: string;
  location: string;
  rating: number;
  review: string;
  image: string;
}
