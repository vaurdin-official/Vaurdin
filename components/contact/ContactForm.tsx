"use client";

import { useState } from "react";
import { Button } from "@/components/ui/Button";

export function ContactForm() {
  const [status, setStatus] = useState<"idle" | "submitting" | "success" | "error">("idle");
  const [errorMessage, setErrorMessage] = useState<string>("");

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setStatus("submitting");
    setErrorMessage("");

    const form = e.currentTarget;

    try {
      const formData = new FormData(form);
      
      const data = {
        firstName: formData.get("firstName") as string,
        lastName: formData.get("lastName") as string,
        email: formData.get("email") as string,
        company: formData.get("company") as string,
        service: formData.get("service") as string,
        message: formData.get("message") as string,
      };

      const controller = new AbortController();
      const timeoutId = setTimeout(() => controller.abort(), 15000);

      const response = await fetch("/api/contact", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(data),
        signal: controller.signal,
      });

      clearTimeout(timeoutId);

      if (!response.ok) {
        const errorData = await response.json();
        throw new Error(errorData.error || "Failed to send message");
      }

      setStatus("success");
      form.reset();
    } catch (error) {
      setStatus("error");
      if (error instanceof Error && error.name === "AbortError") {
        setErrorMessage("Request timed out. Please try again or contact us directly.");
      } else {
        setErrorMessage(error instanceof Error ? error.message : "Failed to send message. Please try again.");
      }
    }
  };

  return (
    <div className="bg-[var(--color-surface-default)] border border-[var(--color-border)] rounded-[var(--radius-lg)] p-10">
      <h3 className="font-head text-[1.4rem] mb-2 font-bold">Send Us a Message</h3>
      <p className="text-[0.88rem] mb-7 text-[var(--color-text-muted)]">
        Fill in the details below and we&apos;ll be in touch shortly.
      </p>

      {status === "success" ? (
        <div className="text-center p-5 bg-[rgba(79,247,150,0.08)] border border-[rgba(79,247,150,0.2)] rounded-[10px] text-[#4ff796] font-semibold mt-4">
          ✓ Message sent! We&apos;ll get back to you within 24 hours.
        </div>
      ) : status === "error" ? (
        <div className="text-center p-5 bg-[rgba(255,100,100,0.08)] border border-[rgba(255,100,100,0.2)] rounded-[10px] text-[#ff6464] font-semibold mt-4">
          ✗ {errorMessage}
        </div>
      ) : (
        <form onSubmit={handleSubmit} className="space-y-[22px]">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block mb-2 text-[0.88rem] font-semibold text-[var(--color-text-primary)]">
                First Name
              </label>
              <input
                type="text"
                name="firstName"
                placeholder="John"
                required
                className="w-full p-[13px_16px] bg-[var(--color-bg-alt)] border border-[var(--color-border)] rounded-[10px] text-[var(--color-text-primary)] font-body text-[0.95rem] transition-all duration-250 outline-none focus:border-[var(--color-accent-primary)] focus:shadow-[0_0_0_3px_rgba(79,110,247,0.15)]"
              />
            </div>
            <div>
              <label className="block mb-2 text-[0.88rem] font-semibold text-[var(--color-text-primary)]">
                Last Name
              </label>
              <input
                type="text"
                name="lastName"
                placeholder="Doe"
                required
                className="w-full p-[13px_16px] bg-[var(--color-bg-alt)] border border-[var(--color-border)] rounded-[10px] text-[var(--color-text-primary)] font-body text-[0.95rem] transition-all duration-250 outline-none focus:border-[var(--color-accent-primary)] focus:shadow-[0_0_0_3px_rgba(79,110,247,0.15)]"
              />
            </div>
          </div>
          
          <div>
            <label className="block mb-2 text-[0.88rem] font-semibold text-[var(--color-text-primary)]">
              Email Address
            </label>
            <input
              type="email"
              name="email"
              placeholder="john@example.com"
              required
              className="w-full p-[13px_16px] bg-[var(--color-bg-alt)] border border-[var(--color-border)] rounded-[10px] text-[var(--color-text-primary)] font-body text-[0.95rem] transition-all duration-250 outline-none focus:border-[var(--color-accent-primary)] focus:shadow-[0_0_0_3px_rgba(79,110,247,0.15)]"
            />
          </div>

          <div>
            <label className="block mb-2 text-[0.88rem] font-semibold text-[var(--color-text-primary)]">
              Company (Optional)
            </label>
            <input
              type="text"
              name="company"
              placeholder="Your Company Name"
              className="w-full p-[13px_16px] bg-[var(--color-bg-alt)] border border-[var(--color-border)] rounded-[10px] text-[var(--color-text-primary)] font-body text-[0.95rem] transition-all duration-250 outline-none focus:border-[var(--color-accent-primary)] focus:shadow-[0_0_0_3px_rgba(79,110,247,0.15)]"
            />
          </div>

          <div>
            <label className="block mb-2 text-[0.88rem] font-semibold text-[var(--color-text-primary)]">
              Service Interested In
            </label>
            <select
              name="service"
              className="w-full p-[13px_16px] bg-[var(--color-bg-alt)] border border-[var(--color-border)] rounded-[10px] text-[var(--color-text-primary)] font-body text-[0.95rem] transition-all duration-250 outline-none appearance-none focus:border-[var(--color-accent-primary)] focus:shadow-[0_0_0_3px_rgba(79,110,247,0.15)]"
              required
            >
              <option value="">Select a service...</option>
              <option>Website Development</option>
              <option>App Development</option>
              <option>UI/UX Design</option>
              <option>Maintenance & Support</option>
              <option>Other / Not Sure</option>
            </select>
          </div>

          <div>
            <label className="block mb-2 text-[0.88rem] font-semibold text-[var(--color-text-primary)]">
              Your Message
            </label>
            <textarea
              name="message"
              placeholder="Tell us about your project, timeline, and budget..."
              required
              className="w-full min-h-[120px] p-[13px_16px] bg-[var(--color-bg-alt)] border border-[var(--color-border)] rounded-[10px] text-[var(--color-text-primary)] font-body text-[0.95rem] transition-all duration-250 outline-none resize-y focus:border-[var(--color-accent-primary)] focus:shadow-[0_0_0_3px_rgba(79,110,247,0.15)]"
            />
          </div>

          <Button
            type="submit"
            className="w-full py-4 text-[1rem]"
            disabled={status === "submitting"}
          >
            {status === "submitting" ? "Sending..." : "Send Message \u2192"}
          </Button>
        </form>
      )}
    </div>
  );
}
