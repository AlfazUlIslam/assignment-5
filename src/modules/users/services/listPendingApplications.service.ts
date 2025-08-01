import User from "../../users/user.model";

const listPendingDriverApplicationsService = async () => {
  const users = await User.find({ driverStatus: "pending" });
  return users;
};

export default listPendingDriverApplicationsService;
