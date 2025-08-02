import { Request, Response } from "express";
import { asyncHandler, sendResponse } from "../../../shared/utils";
import getAllDriversService from "../services/getAllDrivers.service";

const getAllDriversController = asyncHandler(async (_req: Request, res: Response) => {
  const drivers = await getAllDriversService();

  sendResponse(res, {
    statusCode: 200,
    success: true,
    message: "All drivers fetched successfully",
    data: drivers,
  });
});

export default getAllDriversController;
