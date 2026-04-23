import { Enquiry } from "../models/Enquiry.js";
import { asyncHandler } from "../utils/asyncHandler.js";
import { ApiError } from "../utils/apiError.js";

function validateEnquiry(body) {
  const requiredFields = [
    "parentName",
    "email",
    "phone",
    "studentName",
    "grade",
    "message",
  ];

  const missingFields = requiredFields.filter((field) => !String(body[field] || "").trim());

  if (missingFields.length > 0) {
    throw new ApiError(400, "Please fill in all required enquiry fields.", {
      missingFields,
    });
  }

  const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!emailPattern.test(body.email)) {
    throw new ApiError(400, "Please provide a valid email address.");
  }
}

export const createEnquiry = asyncHandler(async (req, res) => {
  validateEnquiry(req.body);

  const enquiry = await Enquiry.create({
    parentName: req.body.parentName,
    email: req.body.email,
    phone: req.body.phone,
    studentName: req.body.studentName,
    grade: req.body.grade,
    message: req.body.message,
  });

  res.status(201).json({
    success: true,
    message: "Enquiry submitted successfully.",
    data: enquiry,
  });
});

export const getEnquiries = asyncHandler(async (req, res) => {
  const enquiries = await Enquiry.find().sort({ createdAt: -1 }).lean();
  res.json({ success: true, data: enquiries });
});
