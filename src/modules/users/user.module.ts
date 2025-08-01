import { Application } from "express";
import adminsRoutes from "./routes/admin.routes";
import userRoutes from "./routes/user.routes";
import driverRoutes from "./routes/driver.routes";

const UserModule = (app: Application) => {
    app.use("/api/v1/admins", adminsRoutes);
    app.use("/api/v1/users", userRoutes);
    app.use("/api/v1/drivers", driverRoutes);
};

export default UserModule;