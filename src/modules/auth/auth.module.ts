import { Application } from "express";
import authRoutes from "./routes/auth.routes";

const AuthModule = (app: Application) => {
    app.use("/api/v1/auth", authRoutes);
};

export default AuthModule;