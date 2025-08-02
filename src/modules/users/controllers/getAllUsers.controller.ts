import { Request, Response } from "express";
import { asyncHandler, sendResponse } from "../../../shared/utils";
import getAllUsersService from "../services/getAllUsers.service";

const getAllUsersController = asyncHandler(async (req: Request, res: Response) => {
  const { role } = req.query;
  const users = await getAllUsersService(role?.toString());

  sendResponse(res, {
    statusCode: 200,
    success: true,
    message: "Users fetched successfully",
    data: users,
  });
});

export default getAllUsersController;
