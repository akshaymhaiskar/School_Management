import { Router } from "express";
import { createEnquiry, getEnquiries } from "../controllers/enquiryController.js";

const router = Router();

router.route("/").get(getEnquiries).post(createEnquiry);

export default router;
