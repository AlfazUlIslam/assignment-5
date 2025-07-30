import express from "express";
import { globalErrorHandler } from "./shared/middlewares";
import { UserModule } from "./modules";

const app = express();

UserModule(app);

app.use(globalErrorHandler);

export default app;