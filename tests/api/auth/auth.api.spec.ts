import { test } from "../../../framework/fixtures/api/apiFixtures";

import { APIValidators } from "../../../framework/validators/api/apiValidators";
import { AuthResponse } from "../../../framework/types/api/authTypes";
import { STATUS_CODES } from "../../../framework/constants/statusCodes";

import { ResponseHelper } from "../../../framework/utils/responseHelper";

import { logger } from "../../../framework/utils/logger";

import validLogin from "../../../test-data/auth/validLogin.json";

import invalidLogin from "../../../test-data/auth/invalidLogin.json";

test.describe("Auth API", () => {
  test("@smoke Valid login", async ({ authService }) => {
    logger.info("Executing valid login API");

    const response = await authService.login(validLogin);

    APIValidators.validateStatusCode(response, STATUS_CODES.CREATED);

    const body = await ResponseHelper.getResponseBody<AuthResponse>(response);
    logger.info(JSON.stringify(body, null, 2));
    APIValidators.validateProperty(body, "token");
    APIValidators.validateTruthy(body.token);
  });

  test("@regression Invalid login", async ({ authService }) => {
    logger.info("Executing invalid login API");

    const response = await authService.login(invalidLogin);
    logger.info(JSON.stringify(response, null, 2));
    APIValidators.validateStatusCode(response, STATUS_CODES.UNAUTHORIZED);
  });
});
