import { Request, Response } from "express";
import { asyncHandler, sendResponse } from "../../../shared/utils";
import getAllRidesService from "../services/getAllRides.service";

const getAllRidesController = asyncHandler(async (req: Request, res: Response) => {
  const rides = await getAllRidesService();

  sendResponse(res, {
    statusCode: 200,
    success: true,
    message: "All rides fetched successfully",
    data: rides,
  });
});

export default getAllRidesController;
