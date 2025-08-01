import { Request, Response } from "express";
import { asyncHandler, sendResponse } from "../../../shared/utils";
import unblockUserService from "../services/unblockUser.service";

const unblockUserController = asyncHandler(async (req: Request, res: Response) => {
  const userId = req.params.id;
  const result = await unblockUserService(userId);

  sendResponse(res, {
    statusCode: 200,
    success: true,
    message: result.message,
    data: result,
  });
});

export default unblockUserController;
