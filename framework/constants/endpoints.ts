export const ENDPOINTS = {

  PRODUCTS: '/products',

  PRODUCT_BY_ID: (id: number): string =>
    `/products/${id}`,

  CARTS: '/carts',

  CART_BY_ID: (id: number): string =>
    `/carts/${id}`,

  USERS: '/users',

  USER_BY_ID: (id: number): string =>
    `/users/${id}`,

  LOGIN: '/auth/login'
};