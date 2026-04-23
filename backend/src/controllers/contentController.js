import { asyncHandler } from "../utils/asyncHandler.js";
import { getSiteContentDocument, getSiteContentValue } from "../services/contentStore.js";

export const getSiteContent = asyncHandler(async (req, res) => {
  res.json({
    success: true,
    data: await getSiteContentDocument(),
  });
});

export const getContentByKey = asyncHandler(async (req, res) => {
  const content = await getSiteContentValue(req.params.key);

  if (!content) {
    return res.status(404).json({
      success: false,
      message: `No site content found for key: ${req.params.key}`,
    });
  }

  res.json({
    success: true,
    data: content,
  });
});
