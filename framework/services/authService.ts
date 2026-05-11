import { APIClient } from "./apiClient";
import { ENDPOINTS } from "../constants/endpoints";

export class AuthService {
    constructor(private apiClient: APIClient) {}

    async login(payload: object) {
        return await this.apiClient.post(ENDPOINTS.LOGIN, payload);
    }
  }