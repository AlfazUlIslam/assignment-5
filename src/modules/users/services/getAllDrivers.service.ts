import User from "../../users/user.model";
import { UserRole } from "../../../shared/constants";

const getAllDriversService = async () => {
  const drivers = await User.find({ role: UserRole.DRIVER })
    .select("-password -__v")
    .sort({ createdAt: -1 });

  return drivers;
};

export default getAllDriversService;
