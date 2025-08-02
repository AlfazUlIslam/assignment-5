import { AppError } from "../../../shared/utils";

export interface IRequestRideInput {
  pickupLocation: string;
  destinationLocation: string;
}

export const requestRideValidation = (body: any): IRequestRideInput => {
  if (!body || typeof body !== "object") {
    throw new AppError(400, "Request body is required");
  }

  const { pickupLocation, destinationLocation } = body;

  if (!pickupLocation || typeof pickupLocation !== "string") {
    throw new AppError(400, "Pickup location is required");
  }

  if (!destinationLocation || typeof destinationLocation !== "string") {
    throw new AppError(400, "Destination location is required");
  }

  return {
    pickupLocation: pickupLocation.trim(),
    destinationLocation: destinationLocation.trim()
  };
};
