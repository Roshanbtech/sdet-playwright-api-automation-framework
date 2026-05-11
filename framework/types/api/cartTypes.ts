export interface CartProduct {
  productId: number;
  quantity: number;
}

export interface CartResponse {
  id: number;
  userId: number;
  date: string;
  products: CartProduct[];
  __v?: number;
}