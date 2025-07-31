import type { Request, Response, NextFunction } from "express";
import { env } from "../../config/env";

type TController = (req: Request, res: Response, next: NextFunction) => Promise<void>;

const asyncHandler = (fn: TController) =>
  (req: Request, res: Response, next: NextFunction) => {
    try {
      fn(req, res, next).catch(next); // catch async errors
    } catch (error) {
      if (env.NODE_ENV === "development") {
        console.log("Sync error caught:", error);
      }
      next(error); // catch sync errors
    }
  };

export default asyncHandler;