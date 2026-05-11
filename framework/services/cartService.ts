import { ENDPOINTS } from "../constants/endpoints";
import { APIClient } from "./apiClient";

export class CartService {
    constructor(private apiClient: APIClient) {}

    async getAllCarts() {
        return await this.apiClient.get(ENDPOINTS.CARTS);
    }

    async getSingleCart(id: number) {
        return await this.apiClient.get(ENDPOINTS.CART_BY_ID(id));
    }

    async createCart(payload: object) {
        return await this.apiClient.post(ENDPOINTS.CARTS, payload);
    }   

    async updateCart(id: number, payload: object) {
        return await this.apiClient.put(ENDPOINTS.CART_BY_ID(id), payload);
    }

    async deleteCart(id: number) {
        return await this.apiClient.delete(ENDPOINTS.CART_BY_ID(id));
    }
}