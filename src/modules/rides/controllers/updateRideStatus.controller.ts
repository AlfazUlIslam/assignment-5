import { Request, Response } from "express";
import { asyncHandler, sendResponse } from "../../../shared/utils";
import updateRideStatusService from "../services/updateRideStatus.service";
import { RideStatus } from "../../../shared/constants";
import { AppError } from "../../../shared/utils";

const updateRideStatusController = asyncHandler(async (req: Request, res: Response) => {
    const rideId = req.params.id;
    const { status } = req.body;

    const driverId = req.user?._id;

        if (!driverId) {
            throw new AppError(401, "User ID missing from request");
        };

    if (!Object.values(RideStatus).includes(status)) {
        throw new Error("Invalid ride status provided");
    }

    const result = await updateRideStatusService(rideId, driverId.toString(), status);

    sendResponse(res, {
        statusCode: 200,
        success: true,
        message: "Ride status updated successfully",
        data: result,
    });
});

export default updateRideStatusController;
