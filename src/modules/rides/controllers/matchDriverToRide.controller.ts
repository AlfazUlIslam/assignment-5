import { Request, Response } from "express";
import { asyncHandler, sendResponse } from "../../../shared/utils";
import matchDriverToRideService from "../services/matchDriverToRide.service";

const matchDriverToRideController = asyncHandler(async (req: Request, res: Response) => {
  const rideId = req.params.id;

  const result = await matchDriverToRideService(rideId);

  sendResponse(res, {
    statusCode: 200,
    success: true,
    message: "Driver matched to ride",
    data: result,
  });
});

export default matchDriverToRideController;
