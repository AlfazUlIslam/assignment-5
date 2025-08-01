import { Request, Response, NextFunction } from "express";
import { AppError, asyncHandler, sendResponse } from "../../../shared/utils";
import { applyForDriverValidation } from "../validations/applyForDriver.validation";
import applyForDriverService from "../services/applyForDriver.service";

const applyForDriverController = asyncHandler(
  async (req: Request, res: Response, next: NextFunction) => {
    const input = applyForDriverValidation(req.body);
    const userId = req.user?._id;

    if (!userId) {
        throw new AppError(401, "User ID missing from request");
    };

    const result = await applyForDriverService(userId.toString(), input);

    sendResponse(res, {
      statusCode: 200,
      success: true,
      message: result.message,
      data: result
    });
  }
);

export default applyForDriverController;
