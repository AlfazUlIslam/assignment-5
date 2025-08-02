import { Router } from "express";
import { authenticate, authorize } from "../../../shared/middlewares";
import { UserRole } from "../../../shared/constants";
import { createAdminController } from "../controllers";
import getAllUsersController from "../controllers/getAllUsers.controller";
import getAllRidesController from "../controllers/getAllRides.controller";

const router = Router();

router.post("/", authenticate, authorize(UserRole.SUPER_ADMIN), createAdminController);
router.get("/users", authenticate, authorize(UserRole.SUPER_ADMIN, UserRole.ADMIN), getAllUsersController);
router.get("/rides", authenticate, authorize(UserRole.SUPER_ADMIN, UserRole.ADMIN), getAllRidesController);

export default router;