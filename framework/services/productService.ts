import { APIClient } from "./apiClient";
import { ENDPOINTS } from "../constants/endpoints";

export class ProductService {
  constructor(private apiClient: APIClient) {}

  async getAllProducts() {

    return await this.apiClient.get(ENDPOINTS.PRODUCTS);
  }

  async getSingleProduct(id: number) {

    return await this.apiClient.get(ENDPOINTS.PRODUCT_BY_ID(id));
  }
  
  async createProduct(payload: object) {

    return await this.apiClient.post(ENDPOINTS.PRODUCTS, payload);
  }

  async updateProduct(id: number, payload: object) {
    return await this.apiClient.put(ENDPOINTS.PRODUCT_BY_ID(id), payload);
  }

  async patchProduct(id: number, payload: object) {

    return await this.apiClient.patch(ENDPOINTS.PRODUCT_BY_ID(id), payload);
  }

  async deleteProduct(id: number) {

    return await this.apiClient.delete(ENDPOINTS.PRODUCT_BY_ID(id));
  }
}