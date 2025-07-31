import { Router } from "express";
import { loginWithCredentialsController } from "../controllers";

const router = Router();

router.post("/login/credentials", loginWithCredentialsController);

export default router;