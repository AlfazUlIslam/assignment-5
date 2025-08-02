import { Request, Response } from "express";
import { asyncHandler, sendResponse } from "../../../shared/utils";
import acceptRideService from "../services/acceptRide.service";
import { AppError } from "../../../shared/utils";

const acceptRideController = asyncHandler(async (req: Request, res: Response) => {
  const rideId = req.params.id;
  const driverId = req.user?._id;

    if (!driverId) {
        throw new AppError(401, "User ID missing from request");
    };

  const updatedRide = await acceptRideService(rideId, driverId.toString());

  sendResponse(res, {
    statusCode: 200,
    success: true,
    message: "Ride accepted successfully",
    data: updatedRide,
  });
});

export default acceptRideController;
