import Ride from "../ride.model";
import { AppError } from "../../../shared/utils";
import { RideStatus, CANCELLATION_WINDOW_MINUTES } from "../../../shared/constants";

const cancelRideService = async (rideId: string, userId: string) => {
  const ride = await Ride.findById(rideId);

  if (!ride) {
    throw new AppError(404, "Ride not found");
  }

  if (ride.rider.toString() !== userId) {
    throw new AppError(403, "You are not allowed to cancel this ride");
  }

  if (ride.status !== RideStatus.REQUESTED) {
    throw new AppError(400, "You can only cancel a requested ride");
  }

  const now = new Date();
  const requestedAt = ride.requestedAt ?? ride.createdAt ?? ride.updatedAt;
  const minutesSinceRequest = (now.getTime() - new Date(requestedAt).getTime()) / 1000 / 60;

  if (minutesSinceRequest > CANCELLATION_WINDOW_MINUTES) {
    throw new AppError(400, "Cancellation window has expired");
  }

  ride.status = RideStatus.CANCELLED;
  await ride.save();

  return {
    rideId: ride._id,
    status: ride.status,
    cancelledAt: new Date(),
  };
};

export default cancelRideService;
