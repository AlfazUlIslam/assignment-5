import { Router } from "express";
import { registerUserController, applyForDriverController } from "../controllers";
import { authenticate } from "../../../shared/middlewares";

const router = Router();

router.post("/register", registerUserController);
router.post("/apply-driver", authenticate, applyForDriverController);

export default router;