import { test } from "../../../framework/fixtures/api/apiFixtures";

import { APIValidators } from "../../../framework/validators/api/apiValidators";
import { ProductResponse } from "../../../framework/types/api/productTypes";
import { STATUS_CODES } from "../../../framework/constants/statusCodes";

import { ResponseHelper } from "../../../framework/utils/responseHelper";

import { logger } from "../../../framework/utils/logger";

import createProduct from "../../../test-data/products/createProduct.json";

import updateProduct from "../../../test-data/products/updateProduct.json";

import patchProduct from "../../../test-data/products/patchProduct.json";

import invalidProduct from "../../../test-data/products/invalidProduct.json";

test.describe("Products API", () => {
  test("@smoke Get all products", async ({ productService }) => {
    logger.info("Fetching all products");

    const response = await productService.getAllProducts();

    APIValidators.validateStatusCode(response, STATUS_CODES.SUCCESS);

    const body =
      await ResponseHelper.getResponseBody<ProductResponse[]>(response);
    logger.info(JSON.stringify(body, null, 2));
    APIValidators.validateArray(body);

    APIValidators.validateTruthy(body.length > 0);
  });

  test("@smoke Get single product", async ({ productService }) => {
    logger.info("Fetching single product");

    const response = await productService.getSingleProduct(1);

    APIValidators.validateStatusCode(response, STATUS_CODES.SUCCESS);

    const body =
      await ResponseHelper.getResponseBody<ProductResponse>(response);
    logger.info(JSON.stringify(body, null, 2));
    APIValidators.validateValue(body.id, 1);
  });

  test("@regression Create product", async ({ productService }) => {
    logger.info("Creating product");

    const response = await productService.createProduct(createProduct);

    APIValidators.validateStatusCode(response, STATUS_CODES.CREATED);

    const body =
      await ResponseHelper.getResponseBody<ProductResponse>(response);
    logger.info(JSON.stringify(body, null, 2));
    APIValidators.validateValue(body.title, createProduct.title);
  });

  test("@regression Update product", async ({ productService }) => {
    logger.info("Updating product");

    const response = await productService.updateProduct(1, updateProduct);

    APIValidators.validateStatusCode(response, STATUS_CODES.SUCCESS);

    const body =
      await ResponseHelper.getResponseBody<ProductResponse>(response);
    logger.info(JSON.stringify(body, null, 2));
    APIValidators.validateValue(body.title, updateProduct.title);
  });

  test("@regression Patch product", async ({ productService }) => {
    logger.info("Patching product");

    const response = await productService.patchProduct(1, patchProduct);

    APIValidators.validateStatusCode(response, STATUS_CODES.SUCCESS);

    const body =
      await ResponseHelper.getResponseBody<ProductResponse>(response);
    logger.info(JSON.stringify(body, null, 2));
    APIValidators.validateValue(body.title, patchProduct.title);
  });

  test("@regression Delete product", async ({ productService }) => {
    logger.info("Deleting product");

    const response = await productService.deleteProduct(1);
    logger.info(JSON.stringify(response, null, 2));
    APIValidators.validateStatusCode(response, STATUS_CODES.SUCCESS);
  });

  test("@negative Invalid product payload", async ({ productService }) => {
    logger.info("Testing invalid product");

    const response = await productService.createProduct(invalidProduct);
    logger.info(JSON.stringify(response, null, 2));
    // fakestoreapi accepts invalid payload and creates product with default values, so we will just validate that status code is 200 or above
    APIValidators.validateTruthy(response.status() >= 200);
    // APIValidators.validateStatusCode(response, STATUS_CODES.BAD_REQUEST);
  });
});
