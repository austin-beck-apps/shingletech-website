/**
 * Web3Forms delivers email notifications to the office. This is the same
 * access key the contact form uses (ContactForm.tsx keeps its own copy so
 * that form stays untouched). Called from the browser for bookings and from
 * the server for blog-draft notices.
 */
const WEB3FORMS_ACCESS_KEY = "480b35d3-0c47-4eb4-a72f-ab320f297e4d";

export async function sendOfficeNotification(subject: string, message: string, replyTo?: string) {
  const data = new FormData();
  data.append("access_key", WEB3FORMS_ACCESS_KEY);
  data.append("subject", subject);
  data.append("from_name", "ShingleTech Website");
  data.append("message", message);
  if (replyTo) data.append("email", replyTo);
  const response = await fetch("https://api.web3forms.com/submit", { method: "POST", body: data });
  const result = await response.json();
  if (!result.success) throw new Error(result.message || "Web3Forms notification failed");
}
