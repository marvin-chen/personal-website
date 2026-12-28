"use client";

import { useState } from "react";
import { FaPaperPlane } from "react-icons/fa";

export default function ContactForm() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState<"idle" | "success" | "error">("idle");

  const contactEmail =
    process.env.NEXT_PUBLIC_CONTACT_EMAIL || "marvinchen@princeton.edu";

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!formData.name.trim()) {
      alert("Please enter your name");
      return;
    }

    if (!formData.email.trim()) {
      alert("Please enter your email address");
      return;
    }

    if (!formData.message.trim()) {
      alert("Please enter a message");
      return;
    }

    setIsSubmitting(true);
    setSubmitStatus("idle");

    try {
      const formId = process.env.NEXT_PUBLIC_FORMSPREE_FORM_ID;

      if (!formId) {
        setSubmitStatus("error");
        setIsSubmitting(false);
        return;
      }

      const response = await fetch(`https://formspree.io/f/${formId}`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          name: formData.name,
          email: formData.email,
          subject: formData.subject,
          message: formData.message,
        }),
      });

      if (response.ok) {
        setSubmitStatus("success");
        setFormData({ name: "", email: "", subject: "", message: "" });
      } else {
        setSubmitStatus("error");
      }
    } catch {
      setSubmitStatus("error");
    }

    setIsSubmitting(false);
  };

  if (submitStatus === "success") {
    return (
      <div className="rounded-card border border-line bg-surface p-6 sm:p-8">
        <h2 id="contact-heading" className="text-heading text-ink mb-2">
          Message sent
        </h2>
        <p className="text-small text-body mb-5">
          Thank you for reaching out. I&apos;ll get back to you as soon as
          possible.
        </p>
        <button
          type="button"
          onClick={() => setSubmitStatus("idle")}
          className="rounded-control border border-line-strong bg-canvas px-4 py-2 text-small font-medium text-ink"
        >
          Send another message
        </button>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div className="max-w-measure space-y-2">
        <h2 id="contact-heading" className="text-heading text-ink">
          Get in Touch
        </h2>
        <p className="text-small text-muted">
          I&apos;m always interested in discussing new opportunities,
          collaborations, or chatting about technology. Prefer email? Reach me
          at{" "}
          <a
            href={`mailto:${contactEmail}`}
            className="text-ink underline decoration-line-strong underline-offset-[3px] hover:decoration-accent"
          >
            {contactEmail}
          </a>
          .
        </p>
      </div>

      <form
        onSubmit={handleSubmit}
        className="rounded-card border border-line bg-surface p-5 sm:p-6 space-y-5"
      >
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <div className="space-y-1.5">
            <label
              htmlFor="name"
              className="block text-meta font-medium text-ink"
            >
              Name <span className="text-danger">*</span>
            </label>
            <input
              type="text"
              id="name"
              name="name"
              value={formData.name}
              onChange={handleChange}
              required
              className="w-full rounded-control border border-line-strong bg-canvas px-3 py-2 text-small text-ink placeholder:text-muted"
              placeholder="Your full name"
            />
          </div>

          <div className="space-y-1.5">
            <label
              htmlFor="email"
              className="block text-meta font-medium text-ink"
            >
              Email <span className="text-danger">*</span>
            </label>
            <input
              type="email"
              id="email"
              name="email"
              value={formData.email}
              onChange={handleChange}
              required
              className="w-full rounded-control border border-line-strong bg-canvas px-3 py-2 text-small text-ink placeholder:text-muted"
              placeholder="your.email@example.com"
            />
          </div>
        </div>

        <div className="space-y-1.5">
          <label
            htmlFor="subject"
            className="block text-meta font-medium text-ink"
          >
            Subject
          </label>
          <input
            type="text"
            id="subject"
            name="subject"
            value={formData.subject}
            onChange={handleChange}
            required
            className="w-full rounded-control border border-line-strong bg-canvas px-3 py-2 text-small text-ink placeholder:text-muted"
            placeholder="What would you like to discuss?"
          />
        </div>

        <div className="space-y-1.5">
          <label
            htmlFor="message"
            className="block text-meta font-medium text-ink"
          >
            Message <span className="text-danger">*</span>
          </label>
          <textarea
            id="message"
            name="message"
            value={formData.message}
            onChange={handleChange}
            required
            rows={5}
            className="w-full rounded-control border border-line-strong bg-canvas px-3 py-2 text-small text-ink placeholder:text-muted resize-y"
            placeholder="Tell me about your project, idea, or just say hello."
          />
        </div>

        <div className="flex flex-wrap items-center justify-between gap-4 pt-1">
          <button
            type="submit"
            disabled={isSubmitting}
            className="inline-flex items-center gap-2 rounded-control bg-ink px-4 py-2 text-small font-medium text-canvas disabled:opacity-50 disabled:cursor-not-allowed"
          >
            <FaPaperPlane className="size-3.5" aria-hidden="true" />
            {isSubmitting ? "Sending..." : "Send Message"}
          </button>
        </div>

        {submitStatus === "error" && (
          <div className="rounded-control border border-danger/30 bg-danger/5 p-3.5 text-small text-danger">
            <p className="mb-1.5">
              There was an issue submitting your message.
            </p>
            <button
              type="button"
              onClick={() => {
                const mailtoLink = `mailto:${contactEmail}?subject=${encodeURIComponent(
                  formData.subject
                )}&body=${encodeURIComponent(
                  `Name: ${formData.name}\nEmail: ${formData.email}\n\nMessage:\n${formData.message}`
                )}`;
                window.location.href = mailtoLink;
              }}
              className="font-medium underline underline-offset-[3px]"
            >
              Open in email client instead
            </button>
          </div>
        )}
      </form>
    </div>
  );
}
