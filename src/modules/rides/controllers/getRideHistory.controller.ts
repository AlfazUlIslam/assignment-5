import { Request, Response } from "express";
import { asyncHandler, sendResponse } from "../../../shared/utils";
import getRideHistoryService from "../services/getRideHistory.service";
import { UserRole } from "../../../shared/constants";
import { AppError } from "../../../shared/utils";

const getRideHistoryController = asyncHandler(async (req: Request, res: Response) => {
    const user = req.user!;
    const userId = req.user?._id;

    if (!userId) {
        throw new AppError(401, "User ID missing from request");
    };

    const role = user.role === UserRole.DRIVER ? "driver" : "rider";

    const rides = await getRideHistoryService(userId.toString(), role);

    sendResponse(res, {
        statusCode: 200,
        success: true,
        message: "Ride history fetched successfully",
        data: rides,
    });
});

export default getRideHistoryController;
