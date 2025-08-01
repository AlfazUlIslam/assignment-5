import { AppError } from "../../../shared/utils";
import User from "../user.model";
import { IApplyForDriverInput } from "../validations/applyForDriver.validation";
import { DriverStatus } from "../../../shared/constants";

const applyForDriverService = async (userId: string, input: IApplyForDriverInput) => {
  const user = await User.findById(userId);
  if (!user) throw new AppError(404, "User not found");

  if (user.role === "driver") {
    throw new AppError(400, "You are already a driver");
  }

  if (user.driverStatus === "pending") {
    throw new AppError(400, "Application already submitted");
  }

  user.driverStatus = DriverStatus.PENDING;

  // Store application data directly for now
  (user as any).driverApplication = {
    ...input,
    submittedAt: new Date()
  };

  await user.save();

  return {
    message: "Driver application submitted",
    driverStatus: user.driverStatus
  };
};

export default applyForDriverService;
