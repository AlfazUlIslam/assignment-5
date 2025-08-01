import User from "../../users/user.model";
import { AppError } from "../../../shared/utils";
import { DriverStatus, UserRole } from "../../../shared/constants";

const approveDriverService = async (userId: string) => {
  const user = await User.findById(userId);
  if (!user) throw new AppError(404, "User not found");

  if (user.driverStatus !== "pending") {
    throw new AppError(400, "User has not applied or is already processed");
  }

  user.role = UserRole.DRIVER;
  user.driverStatus = DriverStatus.APPROVED;
  await user.save();

  return {
    message: "Driver application approved",
    userId: user._id,
  };
};

export default approveDriverService;
