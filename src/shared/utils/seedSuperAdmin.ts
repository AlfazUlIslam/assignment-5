import bcryptjs from "bcryptjs";
import User from "../../modules/users/users.model";
import { env } from "../../config/env";
import { IAuthProvider, IUser } from "../../modules/users/users.types";
import { UserRole, AuthProviderType } from "../constants";

const seedSuperAdmin = async () => {
    try {
        const isSuperAdminExist = await User.findOne({email: env.SUPER_ADMIN_EMAIL});

        if (isSuperAdminExist) {
            console.log("Super admin already exists");
            return;
        }

        const hashedPassword = await bcryptjs.hash(
            env.SUPER_ADMIN_PASSWORD,
            Number(env.BCRYPT_SALT_ROUND)
        );

        const authProvider: IAuthProvider = {
            provider: AuthProviderType.CREDENTIALS,
            providerId: env.SUPER_ADMIN_EMAIL
        };

        const payload: Partial<IUser> = {
            name: "Super Admin",
            role: UserRole.SUPER_ADMIN,
            email: env.SUPER_ADMIN_EMAIL,
            password: hashedPassword,
            isAuthenticated: true,
            auths: [authProvider]
        };

        const superAdmin = await User.create(payload);
        console.log("Super admin created successfully \n");
        console.log({
            id: superAdmin._id,
            email: superAdmin.email,
            role: superAdmin.role
        });
    } catch (error) {
        console.log("Failed to create super admin:", error);
    }
};

export default seedSuperAdmin;