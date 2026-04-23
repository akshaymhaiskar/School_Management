import { asyncHandler } from "../utils/asyncHandler.js";
import { getSiteContentValue } from "../services/contentStore.js";

export const getHighlightsAndEvents = asyncHandler(async (req, res) => {
  const [highlights, events] = await Promise.all([
    getSiteContentValue("highlights"),
    getSiteContentValue("events"),
  ]);

  res.json({
    success: true,
    data: { highlights: highlights || [], events: events || [] },
  });
});
