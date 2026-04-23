import { asyncHandler } from "../utils/asyncHandler.js";
import { getSiteContentValue } from "../services/contentStore.js";

export const getTestimonials = asyncHandler(async (req, res) => {
  const testimonials = (await getSiteContentValue("testimonials")) || [];
  res.json({ success: true, data: testimonials });
});
