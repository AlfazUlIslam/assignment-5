import { model, Schema } from "mongoose";
import { IAuthProvider, IDriverApplication, IUser } from "./user.types";
import { UserRole, DriverStatus } from "../../shared/constants";

const authProviderSchema = new Schema<IAuthProvider>({
    provider: { type: String, required: true },
    providerId: { type: String, required: true }
}, {
    versionKey: false,
    _id: false
});

const driverApplicationSchema = new Schema<IDriverApplication>({
  licenseNumber: { type: String, required: true },
  vehicleType: { type: String, required: true },
  submittedAt: { type: Date, required: true }
}, { 
    versionKey: false, 
    _id: false 
});

const userSchema = new Schema<IUser>({
    name: { type: String, required: true },
    email: { type: String, required: true, unique: true },
    password: { type: String },
    role: {
        type: String,
        enum: Object.values(UserRole),
        default: UserRole.RIDER
    },
    isAuthenticated: { type: Boolean, default: false },
    isBlocked: { type: Boolean, default: false },
    driverStatus: {
        type: String,
        enum: Object.values(DriverStatus),
        default: undefined
    },
    driverApplication: { type: driverApplicationSchema },
    isAvailable: { type: Boolean, default: false },
    auths: [authProviderSchema]
}, {
    timestamps: true,
    versionKey: false
});

const User = model<IUser>("User", userSchema);

export default User;