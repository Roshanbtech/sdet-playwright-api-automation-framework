import { APIResponse, expect } from '@playwright/test';

export class APIValidators {
    static validateStatusCode(response: APIResponse, expectedStatusCode: number): void {
        expect(response.status()).toBe(expectedStatusCode);
    }

    static validateProperty(body: unknown, property: string): void {
        expect(body).toHaveProperty(property);
    }

    static validateArray(body:unknown): void {
        expect(Array.isArray(body)).toBeTruthy();
    }

    static validateValue(actual: unknown, expected: unknown): void {
        expect(actual).toBe(expected);
    }

    static validateTruthy(value: unknown): void {
        expect(value).toBeTruthy();
    }
}
