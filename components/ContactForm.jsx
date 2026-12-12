"use client";

import { useState } from "react";

// Sends the enquiry to the PHP mailer (public/assets/js/send-email.php),
// which replies with JSON: { ok: boolean, message: string }.
const MAILER_URL = "/assets/js/send-email.php";

export default function ContactForm() {
  const [status, setStatus] = useState(null); // { ok, message }
  const [sending, setSending] = useState(false);

  async function handleSubmit(event) {
    event.preventDefault();
    const form = event.currentTarget;
    setSending(true);
    setStatus(null);
    try {
      const res = await fetch(MAILER_URL, { method: "POST", body: new FormData(form) });
      const data = await res.json().catch(() => null);
      if (data?.ok) form.reset();
      setStatus(data ?? { ok: false, message: "Sorry, your message could not be sent. Please try again or call us." });
    } catch {
      setStatus({ ok: false, message: "Network error. Please check your connection and try again." });
    } finally {
      setSending(false);
    }
  }

  return (
    <>
      <form data-aos="fade-in" id="contactForm" onSubmit={handleSubmit}>
        <div className="row gx-4 gy-3">
          <div className="col-xl-6">
            <input type="text" name="userName" className="form-control bg-white border-0 py-3 px-4" placeholder="Your Name" required maxLength={200} />
          </div>
          <div className="col-xl-6">
            <input type="email" name="userEmail" className="form-control bg-white border-0 py-3 px-4" placeholder="Your Email" required />
          </div>
          <div className="col-xl-6">
            <input type="tel" name="userPhone" className="form-control bg-white border-0 py-3 px-4" placeholder="Your Phone" maxLength={50} />
          </div>
          <div className="col-xl-6">
            <input type="text" name="userSubject" className="form-control bg-white border-0 py-3 px-4" placeholder="Subject" maxLength={200} />
          </div>
          <div className="col-12">
            <textarea name="userMessage" className="form-control bg-white border-0 py-3 px-4" rows="7" cols="10" placeholder="Your Message" required maxLength={5000}></textarea>
          </div>
          <div className="col-12">
            <button className="btn-hover-bg btn btn-primary text-white w-100 py-3 px-5" type="submit" disabled={sending}>
              {sending ? "Sending..." : "Submit"}
            </button>
          </div>
        </div>
      </form>
      <div id="response" className="mt-3" role="status">
        {status && <div className={`alert ${status.ok ? "alert-success" : "alert-danger"}`}>{status.message}</div>}
      </div>
    </>
  );
}
