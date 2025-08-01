import { Request, Response } from "express";
import { asyncHandler, sendResponse } from "../../../shared/utils";
import blockUserService from "../services/blockUser.service";

const blockUserController = asyncHandler(async (req: Request, res: Response) => {
  const userId = req.params.id;
  const result = await blockUserService(userId);

  sendResponse(res, {
    statusCode: 200,
    success: true,
    message: result.message,
    data: result,
  });
});

export default blockUserController;
