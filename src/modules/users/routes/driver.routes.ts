import { Router } from "express";
import { authenticate, authorize } from "../../../shared/middlewares";
import { UserRole } from "../../../shared/constants";
import { listPendingApplicationsController, approveDriverController, rejectDriverController } from "../controllers";

const router = Router();

router.use(authenticate, authorize(UserRole.ADMIN, UserRole.SUPER_ADMIN));

router.get("/applications", listPendingApplicationsController);
router.patch("/approve/:id", approveDriverController);
router.patch("/reject/:id", rejectDriverController);

export default router;