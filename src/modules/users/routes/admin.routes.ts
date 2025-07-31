import { Router } from "express";
import { authenticate, authorize } from "../../../shared/middlewares";
import { UserRole } from "../../../shared/constants";
import { createAdminController } from "../controllers";

const router = Router();

router.post("/", authenticate, authorize(UserRole.SUPER_ADMIN), createAdminController);

export default router;