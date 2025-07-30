import { Request, Response, NextFunction } from "express";
import { asyncHandler, sendResponse } from "../../../shared/utils";

const createAdminController = asyncHandler(
    async (req: Request, res: Response, next: NextFunction) => {
        sendResponse(res, {
            statusCode: 201,
            success: true,
            message: "Admin created",
            data: {}
        });
    }
);

export default createAdminController;