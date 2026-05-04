export type Category = "starters" | "mains" | "desserts" | "drinks";

export type MenuItem = {
  slug: string;
  name: string;
  description: string;
  price: number;
  category: Category;
  image: string;
  ratingAverage: number;
  ratingCount: number;
  ingredients?: string[];
};

export type CartItem = {
  slug: string;
  quantity: number;
};

export type OrderItem = {
  slug: string;
  name: string;
  price: number;
  quantity: number;
};

export type Order = {
  id: string;
  createdAt: string;
  customer: {
    name: string;
    phone: string;
    address: string;
    notes?: string;
  };
  items: OrderItem[];
  total: number;
};
