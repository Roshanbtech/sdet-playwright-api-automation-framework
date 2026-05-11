import { APIClient } from "./apiClient";
import { ENDPOINTS } from "../constants/endpoints";

export class UserService {
    constructor(private apiClient: APIClient) {}

    async getAllUsers() {
        return await this.apiClient.get(ENDPOINTS.USERS);
    }

    async getSingleUser(id: number) {
        return await this.apiClient.get(ENDPOINTS.USER_BY_ID(id));
    }

    async createUser(payload: object) {
        return await this.apiClient.post(ENDPOINTS.USERS, payload);
    }

    async updateUser(id: number, payload: object) {
        return await this.apiClient.put(ENDPOINTS.USER_BY_ID(id), payload);
    }

    async deleteUser(id: number) {
        return await this.apiClient.delete(ENDPOINTS.USER_BY_ID(id));
    }

}