import express from "express";
import { globalErrorHandler } from "./shared/middlewares";
import { AuthModule, UserModule, RideModule } from "./modules";

const app = express();

app.use(express.json());

AuthModule(app);
UserModule(app);
RideModule(app);

app.use(globalErrorHandler);

export default app;