import { Request, Response } from "express";
import { asyncHandler, sendResponse } from "../../../shared/utils";
import rejectDriverService from "../services/rejectDriver.service";

const rejectDriverController = asyncHandler(async (req: Request, res: Response) => {
  const userId = req.params.id;
  const result = await rejectDriverService(userId);

  sendResponse(res, {
    statusCode: 200,
    success: true,
    message: result.message,
    data: result,
  });
});

export default rejectDriverController;
