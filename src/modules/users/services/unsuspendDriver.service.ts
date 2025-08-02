import User from "../../users/user.model";
import { AppError } from "../../../shared/utils";
import { DriverStatus } from "../../../shared/constants";

const unsuspendDriverService = async (userId: string) => {
  const user = await User.findById(userId);
  if (!user) throw new AppError(404, "User not found");

  if (user.role !== "driver" || user.driverStatus !== DriverStatus.SUSPENDED) {
    throw new AppError(400, "User is not suspended");
  }

  user.driverStatus = DriverStatus.APPROVED;
  await user.save();

  return {
    message: "Driver unsuspended successfully",
    userId: user._id,
  };
};

export default unsuspendDriverService;
