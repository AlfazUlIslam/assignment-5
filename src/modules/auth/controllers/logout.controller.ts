import { Request, Response, NextFunction } from "express";
import { asyncHandler, sendResponse, clearCookie } from "../../../shared/utils";

const logoutController = asyncHandler(
    async (req: Request, res: Response, next: NextFunction) => {
        clearCookie(res, "accessToken");

        sendResponse(res, {
            statusCode: 200,
            success: true,
            message: "User logged out successfully",
            data: null
        });
    }
);

export default logoutController;