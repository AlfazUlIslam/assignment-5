import { Request, Response, NextFunction } from "express";
import User from "../../modules/users/user.model";
import { asyncHandler, AppError } from "../utils";
import { DriverStatus, UserRole } from "../constants";

const authorizeActiveDriver = asyncHandler(
  async (req: Request, _res: Response, next: NextFunction) => {
    if (!req.user) {
      throw new AppError(401, "User not authenticated");
    }

    const user = await User.findById(req.user._id);

    if (!user || user.role !== UserRole.DRIVER) {
      throw new AppError(403, "Driver access only");
    }

    if (user.driverStatus !== DriverStatus.APPROVED) {
      throw new AppError(403, "You are not an active driver");
    }

    next();
  }
);

export default authorizeActiveDriver;
