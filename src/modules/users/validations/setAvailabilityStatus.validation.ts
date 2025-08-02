import { AppError } from "../../../shared/utils";

export interface ISetAvailabilityStatusInput {
  isAvailable: boolean;
}

export const setAvailabilityStatusValidation = (body: any): ISetAvailabilityStatusInput => {
  if (!body || typeof body !== "object") {
    throw new AppError(400, "Request body is required");
  }

  const { isAvailable } = body;

  if (typeof isAvailable !== "boolean") {
    throw new AppError(400, "`isAvailable` must be a boolean");
  }

  return { isAvailable };
};
