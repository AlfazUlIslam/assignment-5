import Ride from "../ride.model";
import User from "../../users/user.model";
import { AppError } from "../../../shared/utils";
import { DriverStatus, RideStatus } from "../../../shared/constants";

const acceptRideService = async (rideId: string, driverId: string) => {
  const driver = await User.findById(driverId);
  if (!driver || driver.role !== "driver" || driver.driverStatus !== DriverStatus.APPROVED) {
    throw new AppError(403, "You are not an active driver");
  }

  const ride = await Ride.findById(rideId);
  if (!ride) throw new AppError(404, "Ride not found");

  if (ride.status !== RideStatus.REQUESTED || ride.driver) {
    throw new AppError(400, "Ride already assigned or unavailable");
  }

  ride.driver = driver._id;
  ride.status = RideStatus.ACCEPTED;

  await ride.save();

  return {
    rideId: ride._id,
    status: ride.status,
    rider: ride.rider,
    pickupLocation: ride.pickupLocation,
    destinationLocation: ride.destinationLocation,
    acceptedBy: driver.name,
  };
};

export default acceptRideService;
