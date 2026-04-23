import { Router } from "express";
import { getContentByKey, getSiteContent } from "../controllers/contentController.js";

const router = Router();

router.get("/", getSiteContent);
router.get("/:key", getContentByKey);

export default router;
