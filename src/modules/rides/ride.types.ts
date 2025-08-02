import { Types } from "mongoose";
import { RideStatus } from "../../shared/constants";

export interface IRide {
    _id: Types.ObjectId,
    rider: Types.ObjectId,
    driver: Types.ObjectId,
    pickupLocation: string,
    destinationLocation: string,
    status: RideStatus,
    requestedAt: Date,
    createdAt?: Date,
    updatedAt?: Date
};