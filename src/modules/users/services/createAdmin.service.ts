import bcrypt from "bcryptjs";
import User from "../user.model";
import { ICreateAdminInput } from "../validations/createAdmin.validation";
import { AppError } from "../../../shared/utils";
import { UserRole } from "../../../shared/constants";
import { env } from "../../../config/env";

const createAdminService = async (input: ICreateAdminInput) => {
  const { name, email, password } = input;

  const existingUser = await User.findOne({ email });
  if (existingUser) {
    throw new AppError(409, "User with this email already exists");
  }

  const hashedPassword = await bcrypt.hash(password, Number(env.BCRYPT_SALT_ROUND));

  const admin = await User.create({
    name,
    email,
    password: hashedPassword,
    role: UserRole.ADMIN,
    isAuthenticated: true, // optional, depending on system's policy
  });

  return {
    id: admin._id,
    name: admin.name,
    email: admin.email,
    role: admin.role,
  };
};

export default createAdminService;
