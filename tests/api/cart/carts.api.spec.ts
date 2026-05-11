import { test } from "../../../framework/fixtures/api/apiFixtures";

import { APIValidators } from "../../../framework/validators/api/apiValidators";
import { CartResponse } from "../../../framework/types/api/cartTypes";
import { STATUS_CODES } from "../../../framework/constants/statusCodes";

import { ResponseHelper } from "../../../framework/utils/responseHelper";

import { logger } from "../../../framework/utils/logger";

import createCart from "../../../test-data/carts/createCart.json";

import updateCart from "../../../test-data/carts/updateCart.json";

test.describe("Carts API", () => {
  test("@smoke Get all carts", async ({ cartService }) => {
    logger.info("Fetching all carts");

    const response = await cartService.getAllCarts();

    APIValidators.validateStatusCode(response, STATUS_CODES.SUCCESS);

    const body = await ResponseHelper.getResponseBody<CartResponse[]>(response);
    logger.info(JSON.stringify(body, null, 2));
    APIValidators.validateArray(body);

    APIValidators.validateTruthy(body.length > 0);
  });

  test("@smoke Get single cart", async ({ cartService }) => {
    logger.info("Fetching single cart");

    const response = await cartService.getSingleCart(1);

    APIValidators.validateStatusCode(response, STATUS_CODES.SUCCESS);

    const body = await ResponseHelper.getResponseBody<CartResponse>(response);
    logger.info(JSON.stringify(body, null, 2));
    APIValidators.validateValue(body.id, 1);

    APIValidators.validateProperty(body, "products");
  });

  test("@regression Create cart", async ({ cartService }) => {
    logger.info("Creating cart");

    const response = await cartService.createCart(createCart);

    APIValidators.validateStatusCode(response, STATUS_CODES.CREATED);

    const body = await ResponseHelper.getResponseBody<CartResponse>(response);
    logger.info(JSON.stringify(body, null, 2));
    APIValidators.validateValue(body.userId, createCart.userId);
  });

  test("@regression Update cart", async ({ cartService }) => {
    logger.info("Updating cart");

    const response = await cartService.updateCart(1, updateCart);

    APIValidators.validateStatusCode(response, STATUS_CODES.SUCCESS);

    const body = await ResponseHelper.getResponseBody<CartResponse>(response);
    logger.info(JSON.stringify(body, null, 2));
    APIValidators.validateValue(body.products[0].quantity, 5);
  });

  test("@regression Delete cart", async ({ cartService }) => {
    logger.info("Deleting cart");

    const response = await cartService.deleteCart(1);
      logger.info(JSON.stringify(response, null, 2));
    APIValidators.validateStatusCode(response, STATUS_CODES.SUCCESS);
  });
});
