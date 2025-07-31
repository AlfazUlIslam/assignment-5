import { Request, Response, NextFunction } from "express";
import jwt from "jsonwebtoken";
import { AppError } from "../utils";
import User from "../../modules/users/user.model";
import { env } from "../../config/env";

const authenticate = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const authHeader = req.headers.authorization;
    if (!authHeader || !authHeader.startsWith("Bearer ")) {
      throw new AppError(401, "No token provided");
    }

    const token = authHeader.split(" ")[1];
    const decoded = jwt.verify(token, env.JWT_ACCESS_SECRET) as { id: string };

    const user = await User.findById(decoded.id).select("-password");
    if (!user) throw new AppError(401, "User not found");
    if (user.isBlocked) throw new AppError(403, "Your account is blocked");

    req.user = user;
    next();
  } catch (err) {
    next(err);
  }
};

export default authenticate;