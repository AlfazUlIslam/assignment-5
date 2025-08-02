import { Router } from "express";
import { authenticate, authorize } from "../../../shared/middlewares";
import { UserRole } from "../../../shared/constants";
import { listPendingApplicationsController, approveDriverController, rejectDriverController, suspendDriverController, unsuspendDriverController } from "../controllers";

const router = Router();

router.use(authenticate, authorize(UserRole.ADMIN, UserRole.SUPER_ADMIN));

router.get("/applications", listPendingApplicationsController);
router.patch("/approve/:id", approveDriverController);
router.patch("/reject/:id", rejectDriverController);
router.patch("/suspend/:id", suspendDriverController);
router.patch("/unsuspend/:id", unsuspendDriverController);

export default router;