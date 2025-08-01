import { Router } from "express";
import { listPendingApplicationsController } from "../controllers";
import { authenticate, authorize } from "../../../shared/middlewares";
import { UserRole } from "../../../shared/constants";

const router = Router();

router.use(authenticate, authorize(UserRole.ADMIN, UserRole.SUPER_ADMIN));

router.get("/applications", listPendingApplicationsController);

export default router;