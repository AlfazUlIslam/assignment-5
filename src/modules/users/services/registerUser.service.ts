import bcrypt from "bcryptjs";
import { IRegisterUserInput } from "../validations/registerUser.validation";
import User from "../../users/user.model";
import { UserRole } from "../../../shared/constants";
import { AppError } from "../../../shared/utils";
import { env } from "../../../config/env";
import { IAuthProvider, IUser } from "../user.types";
import { AuthProviderType } from "../../../shared/constants";

const registerUserService = async (input: IRegisterUserInput) => {
    const { name, email, password } = input;

    // Check if user exists with provided email
    const userExists = await User.findOne({email});

    if (userExists) {
        throw new AppError(400, `User already exists with email ${email}`);
    };

    // Hash password
    const hashedPassword = await bcrypt.hash(
        password, 
        Number(env.BCRYPT_SALT_ROUND)
    );

    // Create new user
    const authProvider: IAuthProvider = {
        provider: AuthProviderType.CREDENTIALS,
        providerId: email
    };

    const payload: Partial<IUser> = {
        name,
        email,
        password: hashedPassword,
        role: UserRole.RIDER,
        isAuthenticated: true,
        auths: [authProvider]
    };

    const createdUser = await User.create(payload);

    return createdUser;
};

export default registerUserService;