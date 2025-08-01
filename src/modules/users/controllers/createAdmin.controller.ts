import { Request, Response, NextFunction } from "express";
import { asyncHandler, sendResponse } from "../../../shared/utils";
import { createAdminValidation } from "../validations/createAdmin.validation";
import { createAdminService } from "../services";

const createAdminController = asyncHandler(
    async (req: Request, res: Response, next: NextFunction) => {
        const input = createAdminValidation(req.body);
        const result = await createAdminService(input);

        sendResponse(res, {
            statusCode: 201,
            success: true,
            message: "Admin created",
            data: result
        });
    }
);

export default createAdminController;