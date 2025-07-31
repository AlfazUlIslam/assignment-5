import bcrypt from "bcryptjs";
import { ILoginWithCredentialsInput } from "../validations/loginWithCredentials.validation";
import User from "../../users/user.model";
import { UserRole } from "../../../shared/constants";
import { AppError } from "../../../shared/utils";
import { genJwtAccessToken } from "../../../shared/utils";

const loginWithCredentialsService = async (input: ILoginWithCredentialsInput) => {
    const { email, password } = input;

    const user = await User.findOne({ email });
    if (!user) throw new AppError(401, "Invalid email or password");

    // Blocked check
    if (user.isBlocked) throw new AppError(403, "Your account is blocked");

    // Check for verified/authenticated status
    if (!user.isAuthenticated) {
        throw new AppError(403, "Please verify your account before logging in");
    }

    const passwordMatch = await bcrypt.compare(password, user.password!);
    if (!passwordMatch) throw new AppError(401, "Invalid email or password");

    const accessToken = genJwtAccessToken({ id: user._id, role: user.role });

    return {
        accessToken,
        user: {
            id: user._id,
            name: user.name,
            email: user.email,
            role: user.role,
            ...(user.role === UserRole.DRIVER && user.driverStatus && {
                driverStatus: user.driverStatus,
            })
        }
    };
};

export default loginWithCredentialsService;