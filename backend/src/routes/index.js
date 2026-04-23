import { Router } from "express";
import academicRoutes from "./academicRoutes.js";
import contentRoutes from "./contentRoutes.js";
import enquiryRoutes from "./enquiryRoutes.js";
import facilityRoutes from "./facilityRoutes.js";
import healthRoutes from "./healthRoutes.js";
import highlightRoutes from "./highlightRoutes.js";
import testimonialRoutes from "./testimonialRoutes.js";

const router = Router();

router.use("/health", healthRoutes);
router.use("/content", contentRoutes);
router.use("/academics", academicRoutes);
router.use("/facilities", facilityRoutes);
router.use("/highlights", highlightRoutes);
router.use("/testimonials", testimonialRoutes);
router.use("/enquiries", enquiryRoutes);

export default router;
