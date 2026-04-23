import React, { useState } from "react";
import { submitEnquiry } from "../../api/schoolApi";

const initialForm = {
  parentName: "",
  email: "",
  phone: "",
  studentName: "",
  grade: "",
  message: "",
};

function validateForm(data) {
  const requiredFields = [
    ["parentName", "Parent name is required."],
    ["email", "Email is required."],
    ["phone", "Phone number is required."],
    ["studentName", "Student name is required."],
    ["grade", "Please select a grade."],
    ["message", "Message is required."],
  ];

  for (const [field, message] of requiredFields) {
    if (!String(data[field] || "").trim()) {
      return message;
    }
  }

  const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!emailPattern.test(data.email.trim())) {
    return "Please enter a valid email address.";
  }

  const phoneDigits = data.phone.replace(/\D/g, "");
  if (phoneDigits.length < 10) {
    return "Please enter a valid phone number.";
  }

  return "";
}

const EnquirePage = () => {
  const [formData, setFormData] = useState(initialForm);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [successMessage, setSuccessMessage] = useState("");

  const handleChange = (event) => {
    const { name, value } = event.target;
    setFormData((current) => ({ ...current, [name]: value }));
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    const validationError = validateForm(formData);

    if (validationError) {
      setError(validationError);
      setSuccessMessage("");
      return;
    }

    setLoading(true);
    setError("");
    setSuccessMessage("");

    try {
      await submitEnquiry(formData);
      setSuccessMessage("Your enquiry has been submitted. Our admissions team will contact you soon.");
      setFormData(initialForm);
    } catch (err) {
      setError(err.message || "Unable to submit your enquiry right now.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <section className="container py-5">
      <div className="row justify-content-center">
        <div className="col-lg-8">
          <div className="text-center mb-4">
            <h1 className="fw-bold text-primary">Admissions Enquiry</h1>
            <p className="text-muted">
              Share your details and we will help you with admissions, fee structure, and campus information.
            </p>
          </div>

          <form className="card shadow-sm border-0 p-4" onSubmit={handleSubmit}>
            <div className="row g-3">
              <div className="col-md-6">
                <label className="form-label">Parent Name</label>
                <input className="form-control" name="parentName" value={formData.parentName} onChange={handleChange} required />
              </div>
              <div className="col-md-6">
                <label className="form-label">Email</label>
                <input className="form-control" name="email" type="email" value={formData.email} onChange={handleChange} required />
              </div>
              <div className="col-md-6">
                <label className="form-label">Phone</label>
                <input className="form-control" name="phone" value={formData.phone} onChange={handleChange} minLength="10" required />
              </div>
              <div className="col-md-6">
                <label className="form-label">Student Name</label>
                <input className="form-control" name="studentName" value={formData.studentName} onChange={handleChange} required />
              </div>
              <div className="col-12">
                <label className="form-label">Interested Grade</label>
                <select className="form-select" name="grade" value={formData.grade} onChange={handleChange} required>
                  <option value="">Select a grade</option>
                  <option value="Nursery">Nursery</option>
                  <option value="LKG">LKG</option>
                  <option value="UKG">UKG</option>
                  <option value="Grade 1">Grade 1</option>
                  <option value="Grade 2">Grade 2</option>
                  <option value="Grade 3">Grade 3</option>
                  <option value="Grade 4">Grade 4</option>
                  <option value="Grade 5">Grade 5</option>
                  <option value="Grade 6">Grade 6</option>
                  <option value="Grade 7">Grade 7</option>
                  <option value="Grade 8">Grade 8</option>
                </select>
              </div>
              <div className="col-12">
                <label className="form-label">Message</label>
                <textarea className="form-control" rows="5" name="message" value={formData.message} onChange={handleChange} required />
              </div>
            </div>

            {error ? <div className="alert alert-danger mt-3 mb-0">{error}</div> : null}
            {successMessage ? <div className="alert alert-success mt-3 mb-0">{successMessage}</div> : null}

            <button className="btn btn-warning mt-4" disabled={loading} type="submit">
              {loading ? "Submitting..." : "Submit Enquiry"}
            </button>
          </form>
        </div>
      </div>
    </section>
  );
};

export default EnquirePage;
