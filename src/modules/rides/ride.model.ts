import { Schema, model } from "mongoose";
import { RideStatus } from "../../shared/constants";

const rideSchema = new Schema({
  rider: { type: Schema.Types.ObjectId, ref: "User", required: true },
  driver: { type: Schema.Types.ObjectId, ref: "User", default: null },
  pickupLocation: { type: String, required: true },
  destinationLocation: { type: String, required: true },
  status: {
    type: String,
    enum: Object.values(RideStatus),
    default: RideStatus.REQUESTED
  },
  requestedAt: { type: Date, default: Date.now }
}, {
  timestamps: true,
  versionKey: false
});

const Ride = model("Ride", rideSchema);
export default Ride;
