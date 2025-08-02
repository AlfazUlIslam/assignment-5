import { Application } from "express";
import rideRoutes from "./routes/ride.routes";

const RideModule = (app: Application) => {
    app.use("/api/v1/rides", rideRoutes);
};

export default RideModule;