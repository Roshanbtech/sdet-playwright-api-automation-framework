import { APIResponse } from '@playwright/test';

export class ResponseHelper {

  static async getResponseBody<T>(
    response: APIResponse
  ): Promise<T> {

    return await response.json();
  }
}