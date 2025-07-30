import { Router } from "express";
import { createAdminController } from "../controllers";

const router = Router();

router.post("/", createAdminController);

export default router;