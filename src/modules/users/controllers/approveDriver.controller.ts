import { Request, Response } from "express";
import { asyncHandler, sendResponse } from "../../../shared/utils";
import approveDriverService from "../services/approveDriver.service";

const approveDriverController = asyncHandler(
    async (req: Request, res: Response) => {
        const userId = req.params.id;
        const result = await approveDriverService(userId);

        sendResponse(res, {
            statusCode: 200,
            success: true,
            message: result.message,
            data: result,
        });
    }
);

export default approveDriverController;
