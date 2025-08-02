import User from "../user.model";

const getAllUsersService = async (role?: string) => {
  const filter = role ? { role } : {};
  const users = await User.find(filter).select("-password -__v");
  return users;
};

export default getAllUsersService;
