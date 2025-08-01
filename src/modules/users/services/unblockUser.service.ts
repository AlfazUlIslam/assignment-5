import User from "../../users/user.model";
import { AppError } from "../../../shared/utils";

const unblockUserService = async (userId: string) => {
  const user = await User.findById(userId);
  if (!user) throw new AppError(404, "User not found");

  if (!user.isBlocked) throw new AppError(400, "User is not blocked");

  user.isBlocked = false;
  await user.save();

  return {
    message: "User unblocked successfully",
    userId: user._id,
  };
};

export default unblockUserService;
