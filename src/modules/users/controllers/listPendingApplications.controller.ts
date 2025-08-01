import { Request, Response } from "express";
import { asyncHandler, sendResponse } from "../../../shared/utils";
import listPendingDriverApplicationsService from "../services/listPendingApplications.service";

const listPendingApplicationsController = asyncHandler(
    async (_req: Request, res: Response) => {
        const users = await listPendingDriverApplicationsService();

        sendResponse(res, {
            statusCode: 200,
            success: true,
            message: "Pending driver applications",
            data: users,
        });
    }
);

export default listPendingApplicationsController;
