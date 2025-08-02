import Ride from "../ride.model";
import { AppError } from "../../../shared/utils";
import { RideStatus } from "../../../shared/constants";

const allowedTransitions: Record<RideStatus, RideStatus[]> = {
  [RideStatus.ACCEPTED]: [RideStatus.IN_PROGRESS],
  [RideStatus.IN_PROGRESS]: [RideStatus.COMPLETED],
  [RideStatus.REQUESTED]: [],     // Should not be manually updated
  [RideStatus.COMPLETED]: [],
  [RideStatus.CANCELLED]: []
};

const updateRideStatusService = async (
  rideId: string,
  driverId: string,
  newStatus: RideStatus
) => {
  const ride = await Ride.findById(rideId);

  if (!ride) throw new AppError(404, "Ride not found");
  if (!ride.driver || ride.driver.toString() !== driverId) {
    throw new AppError(403, "You are not authorized to update this ride");
  }

  const currentStatus = ride.status as RideStatus;

  const validNextStatuses = allowedTransitions[currentStatus];
  if (!validNextStatuses.includes(newStatus)) {
    throw new AppError(
      400,
      `Invalid status transition from ${currentStatus} to ${newStatus}`
    );
  }

  ride.status = newStatus;
  await ride.save();

  return {
    rideId: ride._id,
    updatedStatus: ride.status,
  };
};

export default updateRideStatusService;
