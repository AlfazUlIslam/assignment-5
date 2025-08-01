import { Router } from "express";
import { registerUserController, applyForDriverController, blockUserController, unblockUserController } from "../controllers";
import { authenticate, authorize } from "../../../shared/middlewares";
import { UserRole } from "../../../shared/constants";

const router = Router();

router.post("/register", registerUserController);
router.post("/apply-driver", authenticate, applyForDriverController);
router.patch("/block/:id", authenticate, authorize(UserRole.SUPER_ADMIN, UserRole.ADMIN), blockUserController);
router.patch("/unblock/:id", authenticate, authorize(UserRole.SUPER_ADMIN, UserRole.ADMIN), unblockUserController);

export default router;