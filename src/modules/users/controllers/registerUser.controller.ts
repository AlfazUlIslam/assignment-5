import { Request, Response, NextFunction } from "express";
import { asyncHandler, sendResponse } from "../../../shared/utils";

const registerUserController = asyncHandler(
    async (req: Request, res: Response, next: NextFunction) => {
        sendResponse(res, {
            statusCode: 201,
            success: true,
            message: "User Registered",
            data: {}
        });
    }
);

export default registerUserController;