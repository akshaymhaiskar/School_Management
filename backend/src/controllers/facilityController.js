import { asyncHandler } from "../utils/asyncHandler.js";
import { getSiteContentValue } from "../services/contentStore.js";

export const getFacilities = asyncHandler(async (req, res) => {
  const facilities = (await getSiteContentValue("facilities")) || [];
  res.json({ success: true, data: facilities });
});
