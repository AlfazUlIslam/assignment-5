import express from "express";
import { globalErrorHandler } from "./shared/middlewares";
import { AuthModule, UserModule } from "./modules";

const app = express();

app.use(express.json());

AuthModule(app);
UserModule(app);

app.use(globalErrorHandler);

export default app;