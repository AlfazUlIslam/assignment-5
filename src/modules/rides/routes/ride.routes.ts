import { Router } from "express";
import { authenticate, authorize, authorizeActiveDriver } from "../../../shared/middlewares";
import { UserRole } from "../../../shared/constants";
import requestRideController from "../controllers/requestRide.controller";
import matchDriverToRideController from "../controllers/matchDriverToRide.controller";
import cancelRideController from "../controllers/cancelRide.controller";
import getRideHistoryController from "../controllers/getRideHistory.controller";
import acceptRideController from "../controllers/acceptRide.controller";
import updateRideStatusController from "../controllers/updateRideStatus.controller";

const router = Router();

router.post("/request", authenticate, authorize(UserRole.RIDER, UserRole.DRIVER), requestRideController);
router.patch("/match-driver/:id", authenticate, authorize(UserRole.SUPER_ADMIN, UserRole.ADMIN), matchDriverToRideController);
router.patch("/cancel/:id", authenticate, authorize(UserRole.RIDER, UserRole.DRIVER), cancelRideController);
router.get("/history", authenticate, authorize(UserRole.RIDER, UserRole.DRIVER), getRideHistoryController);
router.patch("/accept/:id", authenticate, authorizeActiveDriver, acceptRideController);
router.patch("/update-status/:id", authenticate, authorizeActiveDriver, updateRideStatusController);

export default router;