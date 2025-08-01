import { Schema, model } from "mongoose";
import { IOtp } from "./otp.types";

const otpSchema = new Schema<IOtp>({
    userId: { type: Schema.Types.ObjectId, ref: "User", required: true },
    otp: { type: String, required: true },
    expiresAt: { type: Date, required: true }
}, {
    timestamps: true,
    versionKey: false
});

const Otp = model<IOtp>("Otp", otpSchema);
export default Otp;