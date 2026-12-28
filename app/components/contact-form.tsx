"use client";

import { useState } from "react";
import { FaPaperPlane } from "react-icons/fa";

interface FormErrors {
  name?: string;
  email?: string;
  subject?: string;
  message?: string;
}

export default function ContactForm() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  });
  const [errors, setErrors] = useState<FormErrors>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState<
    "idle" | "success" | "error"
  >("idle");

  const contactEmail =
    process.env.NEXT_PUBLIC_CONTACT_EMAIL || "marvinchen@princeton.edu";

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (errors[name as keyof FormErrors]) {
      setErrors((prev) => ({ ...prev, [name]: undefined }));
    }
  };

  const validate = (): FormErrors => {
    const next: FormErrors = {};
    if (!formData.name.trim()) {
      next.name = "Please enter your name.";
    }
    if (!formData.email.trim()) {
      next.email = "Please enter your email address.";
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email.trim())) {
      next.email = "Please enter a valid email address.";
    }
    if (!formData.subject.trim()) {
      next.subject = "Please add a subject.";
    }
    if (!formData.message.trim()) {
      next.message = "Please enter a message.";
    }
    return next;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    const validationErrors = validate();
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      const firstInvalid = Object.keys(validationErrors)[0];
      document.getElementById(firstInvalid)?.focus();
      return;
    }

    setErrors({});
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
          name: formData.name.trim(),
          email: formData.email.trim(),
          subject: formData.subject.trim(),
          message: formData.message.trim(),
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
      <div
        role="status"
        aria-live="polite"
        className="rounded-card border border-line bg-surface p-6 sm:p-8 animate-state-in"
      >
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
          className="btn-secondary"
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
          <a href={`mailto:${contactEmail}`} className="link-inline">
            {contactEmail}
          </a>
          .
        </p>
      </div>

      <form
        onSubmit={handleSubmit}
        noValidate
        className="rounded-card border border-line bg-surface p-5 sm:p-6 space-y-5"
      >
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <div className="space-y-1.5 min-w-0">
            <label
              htmlFor="name"
              className="block text-meta font-medium text-ink"
            >
              Name{" "}
              <span className="text-danger" aria-hidden="true">
                *
              </span>
            </label>
            <input
              type="text"
              id="name"
              name="name"
              autoComplete="name"
              enterKeyHint="next"
              value={formData.name}
              onChange={handleChange}
              required
              aria-invalid={Boolean(errors.name)}
              aria-describedby={errors.name ? "name-error" : undefined}
              className="input-field"
              placeholder="Your full name"
            />
            {errors.name && (
              <p id="name-error" role="alert" className="text-caption text-danger">
                {errors.name}
              </p>
            )}
          </div>

          <div className="space-y-1.5 min-w-0">
            <label
              htmlFor="email"
              className="block text-meta font-medium text-ink"
            >
              Email{" "}
              <span className="text-danger" aria-hidden="true">
                *
              </span>
            </label>
            <input
              type="email"
              id="email"
              name="email"
              autoComplete="email"
              spellCheck={false}
              enterKeyHint="next"
              value={formData.email}
              onChange={handleChange}
              required
              aria-invalid={Boolean(errors.email)}
              aria-describedby={errors.email ? "email-error" : undefined}
              className="input-field"
              placeholder="your.email@example.com"
            />
            {errors.email && (
              <p id="email-error" role="alert" className="text-caption text-danger">
                {errors.email}
              </p>
            )}
          </div>
        </div>

        <div className="space-y-1.5">
          <label
            htmlFor="subject"
            className="block text-meta font-medium text-ink"
          >
            Subject{" "}
            <span className="text-danger" aria-hidden="true">
              *
            </span>
          </label>
          <input
            type="text"
            id="subject"
            name="subject"
            enterKeyHint="next"
            value={formData.subject}
            onChange={handleChange}
            required
            aria-invalid={Boolean(errors.subject)}
            aria-describedby={errors.subject ? "subject-error" : undefined}
            className="input-field"
            placeholder="What would you like to discuss?"
          />
          {errors.subject && (
            <p id="subject-error" role="alert" className="text-caption text-danger">
              {errors.subject}
            </p>
          )}
        </div>

        <div className="space-y-1.5">
          <label
            htmlFor="message"
            className="block text-meta font-medium text-ink"
          >
            Message{" "}
            <span className="text-danger" aria-hidden="true">
              *
            </span>
          </label>
          <textarea
            id="message"
            name="message"
            value={formData.message}
            onChange={handleChange}
            required
            rows={5}
            aria-invalid={Boolean(errors.message)}
            aria-describedby={errors.message ? "message-error" : undefined}
            className="input-field resize-y"
            placeholder="Tell me about your project, idea, or just say hello."
          />
          {errors.message && (
            <p id="message-error" role="alert" className="text-caption text-danger">
              {errors.message}
            </p>
          )}
        </div>

        <div className="flex flex-wrap items-center justify-between gap-4 pt-1">
          <button
            type="submit"
            disabled={isSubmitting}
            aria-busy={isSubmitting}
            className="btn-primary"
          >
            <FaPaperPlane className="size-3.5" aria-hidden="true" />
            {isSubmitting ? "Sending..." : "Send Message"}
          </button>
        </div>

        {submitStatus === "error" && (
          <div
            role="alert"
            className="rounded-control border border-danger/30 bg-danger/5 p-3.5 text-small text-danger animate-state-in"
          >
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
