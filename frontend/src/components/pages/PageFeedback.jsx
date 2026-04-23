import React from "react";

const PageFeedback = ({ loading, error }) => {
  if (loading) {
    return (
      <div className="container py-5 text-center">
        <p className="text-muted mb-0">Loading school content...</p>
      </div>
    );
  }

  if (error) {
    return (
      <div className="container py-5">
        <div className="alert alert-warning mb-0">
          {error} Showing fallback content where possible.
        </div>
      </div>
    );
  }

  return null;
};

export default PageFeedback;
