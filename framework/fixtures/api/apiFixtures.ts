import { test as base, expect } from '@playwright/test';
import { APIClient} from '../../services/apiClient';

import { ProductService } from '../../services/productService';
import { CartService } from '../../services/cartService';
import { UserService } from '../../services/userService';
import { AuthService } from '../../services/authService';

type APIFixtures = {
    apiClient: APIClient;
    productService: ProductService;
    cartService: CartService;
    userService: UserService;
    authService: AuthService;
}

export const test = base.extend<APIFixtures>({
    apiClient: async ({ request }, use) => {
        const apiClient = new APIClient(request);
        await use(apiClient);
    },
    productService: async ({ apiClient }, use) => {
        const productService = new ProductService(apiClient);
        await use(productService);
    },
    cartService: async ({ apiClient }, use) => {
        const cartService = new CartService(apiClient);
        await use(cartService);
    },
    userService: async ({ apiClient }, use) => {
        const userService = new UserService(apiClient);
        await use(userService);
    },
    authService: async ({ apiClient }, use) => {
        const authService = new AuthService(apiClient);
        await use(authService);
    }
});

export { expect };

