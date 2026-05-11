import { test } from "../../../framework/fixtures/api/apiFixtures";

import { APIValidators } from "../../../framework/validators/api/apiValidators";

import { UserResponse } from "../../../framework/types/api/userTypes";
import { STATUS_CODES } from "../../../framework/constants/statusCodes";

import { ResponseHelper } from "../../../framework/utils/responseHelper";

import { logger } from "../../../framework/utils/logger";

import createUser from "../../../test-data/users/createUser.json";

import updateUser from "../../../test-data/users/updateUser.json";

test.describe("Users API", () => {
  test("@smoke Get all users", async ({ userService }) => {
    logger.info("Fetching all users");

    const response = await userService.getAllUsers();

    APIValidators.validateStatusCode(response, STATUS_CODES.SUCCESS);

    const body = await ResponseHelper.getResponseBody<UserResponse[]>(response);
    logger.info(JSON.stringify(body, null, 2));
    APIValidators.validateArray(body);

    APIValidators.validateTruthy(body.length > 0);
  });

  test("@smoke Get single user", async ({ userService }) => {
    logger.info("Fetching single user");

    const response = await userService.getSingleUser(1);

    APIValidators.validateStatusCode(response, STATUS_CODES.SUCCESS);

    const body = await ResponseHelper.getResponseBody<UserResponse>(response);
    logger.info(JSON.stringify(body, null, 2));
    APIValidators.validateValue(body.id, 1);
  });

  test("@regression Create user", async ({ userService }) => {
    logger.info("Creating user");

    const response = await userService.createUser(createUser);

    APIValidators.validateStatusCode(response, STATUS_CODES.CREATED);

    const body = await ResponseHelper.getResponseBody<UserResponse>(response);
    logger.info(JSON.stringify(body, null, 2));
    APIValidators.validateProperty(body, "id");
    // APIValidators.validateValue(body.username, createUser.username);
    // APIValidators.validateValue(body.email, createUser.email);
  });

  test("@regression Update user", async ({ userService }) => {
    logger.info("Updating user");

    const response = await userService.updateUser(1, updateUser);

    APIValidators.validateStatusCode(response, STATUS_CODES.SUCCESS);

    const body = await ResponseHelper.getResponseBody<UserResponse>(response);
    logger.info(JSON.stringify(body, null, 2));
    APIValidators.validateValue(body.username, updateUser.username);
  });

  test("@regression Delete user", async ({ userService }) => {
    logger.info("Deleting user");

    const response = await userService.deleteUser(1);
    logger.info(JSON.stringify(response, null, 2));
    APIValidators.validateStatusCode(response, STATUS_CODES.SUCCESS);
  });
});
