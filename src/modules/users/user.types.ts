import { Types } from "mongoose";
import { UserRole, DriverStatus, AuthProviderType } from "../../shared/constants";

export interface IAuthProvider {
    provider: AuthProviderType;
    providerId: string;
};

export interface IDriverApplication {
  licenseNumber: string;
  vehicleType: string;
  submittedAt: Date;
}

export interface IUser {
    _id?: Types.ObjectId;
    name: string;
    email: string;
    password?: string;
    role: UserRole;
    isAuthenticated: boolean;
    isBlocked: boolean;
    driverStatus?: DriverStatus;
    driverApplication?: IDriverApplication;
    isAvailable?: boolean;
    auths: IAuthProvider[];
    createdAt?: Date;
    updatedAt?: Date;
};