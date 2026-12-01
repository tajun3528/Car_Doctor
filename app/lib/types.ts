// Shapes of the data returned by the Car Doctor API (car-doctor-server).

export type User = { id: string; name: string; email: string };

export type Service = {
  id: string;
  name: string;
  price: number;
  type: string;
  image: string;
  description: string;
  createdAt: string;
};

export type Product = { id: string; name: string; price: number; image: string };

export type ItemType = "service" | "product";

export type CartItem = {
  id: string;
  itemType: ItemType;
  itemId: string;
  name: string;
  image: string;
  price: number;
  quantity: number;
  createdAt: string;
};

export type OrderStatus = "Pending" | "Approved";

export type Order = {
  id: string;
  items: Omit<CartItem, "id" | "createdAt">[];
  total: number;
  firstName: string;
  lastName: string;
  phone: string;
  email: string;
  message: string;
  status: OrderStatus;
  createdAt: string;
};

export type AuthResponse = { token: string; user: User };

/** What actions return so forms can show an error or a success message. */
export type FormResult = { ok?: boolean; message?: string; error?: string };
