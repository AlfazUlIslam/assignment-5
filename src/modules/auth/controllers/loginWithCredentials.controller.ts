import { Request, Response, NextFunction } from "express";
import { asyncHandler, sendResponse } from "../../../shared/utils";

const loginWithCredentialsController = asyncHandler(
    async (req: Request, res: Response, next: NextFunction) => {
        sendResponse(res, {
            statusCode: 201,
            success: true,
            message: "Logged in with credentials",
            data: {}
        });
    }
);

export default loginWithCredentialsController;