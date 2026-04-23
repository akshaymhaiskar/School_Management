import { Router } from "express";
import { getAcademicPrograms } from "../controllers/academicController.js";

const router = Router();

router.get("/", getAcademicPrograms);

export default router;
