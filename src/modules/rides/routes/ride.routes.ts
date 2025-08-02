import { Router } from "express";
import { authenticate, authorize } from "../../../shared/middlewares";
import { UserRole } from "../../../shared/constants";
import requestRideController from "../controllers/requestRide.controller";

const router = Router();

router.post("/request", authenticate, authorize(UserRole.RIDER, UserRole.DRIVER), requestRideController);

export default router;