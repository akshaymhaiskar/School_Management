import { apiRequest } from "./client";

export function getSiteContent() {
  return apiRequest("/content");
}

export function submitEnquiry(data) {
  return apiRequest("/enquiries", {
    method: "POST",
    body: JSON.stringify(data),
  });
}
