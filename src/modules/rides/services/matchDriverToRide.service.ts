import Ride from "../ride.model";
import User from "../../users/user.model";
import { AppError } from "../../../shared/utils";
import { DriverStatus, RideStatus } from "../../../shared/constants";

const matchDriverToRideService = async (rideId: string) => {
  const ride = await Ride.findById(rideId);

  if (!ride) throw new AppError(404, "Ride not found");
  if (ride.driver) throw new AppError(400, "Driver already assigned");

  // Find an available driver
  const driver = await User.findOne({
    role: "driver",
    driverStatus: DriverStatus.APPROVED,
    isAvailable: true,
    isBlocked: false,
  });

  if (!driver) throw new AppError(404, "No available drivers at the moment");

  // Assign driver to ride
  ride.driver = driver._id;
  ride.status = RideStatus.ACCEPTED;
  await ride.save();

  // Mark driver as unavailable
  driver.isAvailable = false;
  await driver.save();

  return {
    rideId: ride._id,
    driverId: driver._id,
    driverName: driver.name,
    status: ride.status,
  };
};

export default matchDriverToRideService;
