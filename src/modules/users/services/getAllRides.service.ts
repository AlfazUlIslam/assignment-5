import Ride from "../../rides/ride.model";

const getAllRidesService = async () => {
  const rides = await Ride.find()
    .populate("rider", "name email")
    .populate("driver", "name email")
    .sort({ createdAt: -1 });
  return rides;
};

export default getAllRidesService;
