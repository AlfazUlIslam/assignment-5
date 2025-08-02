import User from "../../users/user.model";
import { AppError } from "../../../shared/utils";
import { DriverStatus } from "../../../shared/constants";
import { ISetAvailabilityStatusInput } from "../validations/setAvailabilityStatus.validation";

const setAvailabilityStatusService = async (
  userId: string,
  input: ISetAvailabilityStatusInput
) => {
  const user = await User.findById(userId);

  if (!user) throw new AppError(404, "User not found");

  if (user.role !== "driver" || user.driverStatus !== DriverStatus.APPROVED) {
    throw new AppError(403, "Only active drivers can update availability status");
  }

  user.isAvailable = input.isAvailable;
  await user.save();

  return {
    message: `Driver is now ${user.isAvailable ? "Online" : "Offline"}`,
    userId: user._id,
    isAvailable: user.isAvailable,
  };
};

export default setAvailabilityStatusService;
