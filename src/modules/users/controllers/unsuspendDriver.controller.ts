import { Request, Response } from "express";
import { asyncHandler, sendResponse } from "../../../shared/utils";
import unsuspendDriverService from "../services/unsuspendDriver.service";

const unsuspendDriverController = asyncHandler(
  async (req: Request, res: Response) => {
    const userId = req.params.id;
    const result = await unsuspendDriverService(userId);

    sendResponse(res, {
      statusCode: 200,
      success: true,
      message: result.message,
      data: result,
    });
  }
);

export default unsuspendDriverController;
