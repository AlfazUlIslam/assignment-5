import User from "../../users/user.model";
import { AppError } from "../../../shared/utils";
import { DriverStatus } from "../../../shared/constants";

const rejectDriverService = async (userId: string) => {
  const user = await User.findById(userId);
  if (!user) throw new AppError(404, "User not found");

  if (user.driverStatus !== "pending") {
    throw new AppError(400, "User has not applied or is already processed");
  }

  user.driverStatus = DriverStatus.REJECTED;
  await user.save();

  return {
    message: "Driver application rejected",
    userId: user._id,
  };
};

export default rejectDriverService;
