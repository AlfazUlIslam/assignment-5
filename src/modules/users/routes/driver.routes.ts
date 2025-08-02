import { Router } from "express";
import { authenticate, authorize, authorizeActiveDriver } from "../../../shared/middlewares";
import { UserRole } from "../../../shared/constants";
import { listPendingApplicationsController, approveDriverController, rejectDriverController, suspendDriverController, unsuspendDriverController, setAvailabilityStatusController } from "../controllers";

const router = Router();

router.get("/applications", authenticate, authorize(UserRole.ADMIN, UserRole.SUPER_ADMIN), listPendingApplicationsController);
router.patch("/approve/:id", authenticate, authorize(UserRole.ADMIN, UserRole.SUPER_ADMIN), approveDriverController);
router.patch("/reject/:id", authenticate, authorize(UserRole.ADMIN, UserRole.SUPER_ADMIN), rejectDriverController);
router.patch("/suspend/:id", authenticate, authorize(UserRole.ADMIN, UserRole.SUPER_ADMIN), suspendDriverController);
router.patch("/unsuspend/:id", authenticate, authorize(UserRole.ADMIN, UserRole.SUPER_ADMIN), unsuspendDriverController);
router.patch("/availability", authenticate, authorizeActiveDriver, setAvailabilityStatusController);

export default router;