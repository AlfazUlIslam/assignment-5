import { AppError } from "../../../shared/utils";

export interface IApplyForDriverInput {
  licenseNumber: string;
  vehicleType: string;
}

export const applyForDriverValidation = (body: any): IApplyForDriverInput => {
    if (!body || typeof body !== "object") {
        throw new AppError(400, "Request body is required");
    }
  
    const { licenseNumber, vehicleType } = body;

  if (!licenseNumber || typeof licenseNumber !== "string") {
    throw new AppError(400, "License number is required");
  }

  if (!vehicleType || typeof vehicleType !== "string") {
    throw new AppError(400, "Vehicle type is required");
  }

  return {
    licenseNumber: licenseNumber.trim(),
    vehicleType: vehicleType.trim(),
  };
};