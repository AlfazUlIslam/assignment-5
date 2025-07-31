import { Router } from "express";
import { loginWithCredentialsController, logoutController } from "../controllers";

const router = Router();

router.post("/login/credentials", loginWithCredentialsController);
router.post("/logout", logoutController);

export default router;