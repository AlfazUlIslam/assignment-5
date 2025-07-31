import { Request, Response, NextFunction } from "express";
import { AppError } from "../utils";
import { UserRole } from "../constants";

const authorize =
  (...allowedRoles: UserRole[]) =>
    (req: Request, res: Response, next: NextFunction) => {
        const user = req.user;

        if (!user) {
        return next(new AppError(401, "Unauthorized: No user found on request"));
        }

        if (!allowedRoles.includes(user.role)) {
        return next(new AppError(403, "Forbidden: You do not have access to this resource"));
        }

        next();
    };

    export default authorize;