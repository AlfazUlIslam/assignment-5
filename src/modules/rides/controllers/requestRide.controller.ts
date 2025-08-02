import { Request, Response } from "express";
import { asyncHandler, sendResponse } from "../../../shared/utils";
import { requestRideValidation } from "../validations/requestRide.validation";
import requestRideService from "../services/requestRide.service";
import { AppError } from "../../../shared/utils";

const requestRideController = asyncHandler(async (req: Request, res: Response) => {
    const input = requestRideValidation(req.body);
    const userId = req.user?._id;
  
    if (!userId) {
        throw new AppError(401, "User ID missing from request");
    };

    const result = await requestRideService(userId.toString(), input);

    sendResponse(res, {
        statusCode: 201,
        success: true,
        message: "Ride requested successfully",
        data: result,
    });
});

export default requestRideController;
