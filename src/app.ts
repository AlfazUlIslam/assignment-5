import express from "express";
import { globalErrorHandler } from "./shared/middlewares";
import { AuthModule, UserModule } from "./modules";

const app = express();

AuthModule(app);
UserModule(app);

app.use(express.json());
app.use(globalErrorHandler);

export default app;