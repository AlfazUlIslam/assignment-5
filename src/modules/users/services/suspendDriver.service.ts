import User from "../../users/user.model";
import { AppError } from "../../../shared/utils";
import { DriverStatus } from "../../../shared/constants";

const suspendDriverService = async (userId: string) => {
  const user = await User.findById(userId);
  if (!user) throw new AppError(404, "User not found");

  if (user.role !== "driver" || user.driverStatus !== DriverStatus.APPROVED) {
    throw new AppError(400, "User is not an approved driver");
  }

  user.driverStatus = DriverStatus.SUSPENDED;
  await user.save();

  return {
    message: "Driver suspended successfully",
    userId: user._id,
  };
};

export default suspendDriverService;
