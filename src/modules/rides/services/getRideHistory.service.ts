import Ride from "../ride.model";

const getRideHistoryService = async (userId: string, role: "rider" | "driver") => {
  const queryKey = role === "rider" ? "rider" : "driver";

  const rides = await Ride.find({ [queryKey]: userId })
    .sort({ createdAt: -1 })
    .select("-__v");

  return rides;
};

export default getRideHistoryService;
