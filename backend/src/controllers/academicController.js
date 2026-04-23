import { asyncHandler } from "../utils/asyncHandler.js";
import { getSiteContentValue } from "../services/contentStore.js";

export const getAcademicPrograms = asyncHandler(async (req, res) => {
  const programs = (await getSiteContentValue("academics")) || [];
  res.json({ success: true, data: programs });
});
