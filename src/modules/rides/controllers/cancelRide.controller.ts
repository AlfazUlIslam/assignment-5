import { Request, Response } from "express";
import { asyncHandler, sendResponse } from "../../../shared/utils";
import cancelRideService from "../services/cancelRide.service";
import { AppError } from "../../../shared/utils";

const cancelRideController = asyncHandler(async (req: Request, res: Response) => {
    const rideId = req.params.id;
    const userId = req.user?._id;

    if (!userId) {
        throw new AppError(401, "User ID missing from request");
    };

    const result = await cancelRideService(rideId, userId.toString());

    sendResponse(res, {
        statusCode: 200,
        success: true,
        message: "Ride cancelled successfully",
        data: result,
    });
});

export default cancelRideController;
