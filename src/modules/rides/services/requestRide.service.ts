import Ride from "../ride.model";
import { AppError } from "../../../shared/utils";
import { IRequestRideInput } from "../validations/requestRide.validation";
import User from "../../users/user.model";
import { UserRole } from "../../../shared/constants";

const requestRideService = async (riderId: string, input: IRequestRideInput) => {
    const rider = await User.findById(riderId);

    if (!rider) {
        throw new AppError(404, "User not found");
    }

    if (rider.isBlocked) {
        throw new AppError(403, "Your account has been blocked");
    }

    const ride = await Ride.create({
        rider: rider._id,
        pickupLocation: input.pickupLocation,
        destinationLocation: input.destinationLocation,
    });

    return {
        rideId: ride._id,
        status: ride.status,
        pickupLocation: ride.pickupLocation,
        destinationLocation: ride.destinationLocation,
        requestedAt: ride.requestedAt,
    };
};

export default requestRideService;
