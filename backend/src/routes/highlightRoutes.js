import { Router } from "express";
import { getHighlightsAndEvents } from "../controllers/highlightController.js";

const router = Router();

router.get("/", getHighlightsAndEvents);

export default router;
