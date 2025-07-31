import { Request, Response, NextFunction } from "express";
import { asyncHandler, sendResponse } from "../../../shared/utils";
import { loginWithCredentialsService } from "../services";
import { loginWithCredentialsValidation } from "../validations/loginWithCredentials.validation";

const loginWithCredentialsController = asyncHandler(
    async (req: Request, res: Response, next: NextFunction) => {
        const input = loginWithCredentialsValidation(req.body);
        const result = await loginWithCredentialsService(req.body);

        sendResponse(res, {
            statusCode: 200,
            success: true,
            message: "Logged in with credentials",
            data: result
        });
    }
);

export default loginWithCredentialsController;