import { Request, Response, NextFunction } from "express";
import { asyncHandler, sendResponse } from "../../../shared/utils";
import { registerUserValidation } from "../validations/registerUser.validation";
import registerUserService from "../services/registerUser.service";

const registerUserController = asyncHandler(
    async (req: Request, res: Response, next: NextFunction) => {
        const input = registerUserValidation(req.body);
        const result = await registerUserService(input);

        sendResponse(res, {
            statusCode: 201,
            success: true,
            message: "User Registered",
            data: result
        });
    }
);

export default registerUserController;