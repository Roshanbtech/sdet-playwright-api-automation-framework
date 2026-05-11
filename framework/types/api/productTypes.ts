export type ProductRating = {
  rate: number;
  count: number;
};

export type ProductResponse = {
  id: number;
  title: string;
  price?: number;
  description?: string;
  category?: string;
  image?: string;
  rating?: ProductRating;
};