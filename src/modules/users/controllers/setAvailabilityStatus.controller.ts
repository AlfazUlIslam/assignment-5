import { Request, Response } from "express";
import { asyncHandler, sendResponse } from "../../../shared/utils";
import setAvailabilityStatusService from "../services/setAvailabilityStatus.service";
import { setAvailabilityStatusValidation } from "../validations/setAvailabilityStatus.validation";
import { AppError } from "../../../shared/utils";

const setAvailabilityStatusController = asyncHandler(
  async (req: Request, res: Response) => {
    const input = setAvailabilityStatusValidation(req.body);
    const userId = req.user?._id;
    
    if (!userId) {
        throw new AppError(401, "User ID missing from request");
    };
    
    const result = await setAvailabilityStatusService(userId.toString(), input);

    sendResponse(res, {
      statusCode: 200,
      success: true,
      message: result.message,
      data: result,
    });
  }
);

export default setAvailabilityStatusController;
