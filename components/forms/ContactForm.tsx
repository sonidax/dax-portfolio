"use client";

import React, { useState, useEffect, useRef } from "react";
import Script from "next/script";
import { contactCopy } from "@/content/copy/contact";
import { contactSchema, ContactFormData, PROJECT_TYPES, ProjectType } from "@/lib/validation";
import { Button } from "@/components/ui/Button";

declare global {
  interface Window {
    turnstile?: {
      render: (
        container: string | HTMLElement,
        options: {
          sitekey: string;
          callback?: (token: string) => void;
          "error-callback"?: () => void;
          theme?: "auto" | "light" | "dark";
        }
      ) => string;
      reset: (widgetId: string) => void;
    };
  }
}

export function ContactForm() {
  const [formData, setFormData] = useState<{
    name: string;
    email: string;
    projectType: ProjectType;
    message: string;
    website: string;
  }>({
    name: "",
    email: "",
    projectType: PROJECT_TYPES[0],
    message: "",
    website: "",
  });

  const [errors, setErrors] = useState<Record<string, string>>({});
  const [status, setStatus] = useState<"idle" | "submitting" | "success" | "error">("idle");
  const [statusMessage, setStatusMessage] = useState<string>("");
  const [turnstileToken, setTurnstileToken] = useState<string>("");

  const timestampRef = useRef<number>(0);
  const turnstileContainerRef = useRef<HTMLDivElement>(null);
  const widgetIdRef = useRef<string | null>(null);

  useEffect(() => {
    timestampRef.current = Date.now();
  }, []);

  const siteKey =
    process.env.NEXT_PUBLIC_TURNSTILE_SITE_KEY || "1x00000000000000000000AA"; // Cloudflare official test key

  const renderTurnstile = () => {
    if (typeof window !== "undefined" && window.turnstile && turnstileContainerRef.current) {
      if (widgetIdRef.current) return;
      try {
        const id = window.turnstile.render(turnstileContainerRef.current, {
          sitekey: siteKey,
          callback: (token: string) => {
            setTurnstileToken(token);
          },
          theme: "auto",
        });
        widgetIdRef.current = id;
      } catch {
        // Turnstile already rendered or unsupported
      }
    }
  };

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>
  ) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors((prev) => {
        const next = { ...prev };
        delete next[name];
        return next;
      });
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrors({});
    setStatus("submitting");

    const submissionData: ContactFormData = {
      name: formData.name,
      email: formData.email,
      projectType: formData.projectType,
      message: formData.message,
      website: formData.website,
      timestamp: timestampRef.current,
      turnstileToken: turnstileToken || undefined,
    };

    // Client-side Zod validation
    const validationResult = contactSchema.safeParse(submissionData);
    if (!validationResult.success) {
      const fieldErrors: Record<string, string> = {};
      for (const issue of validationResult.error.issues) {
        const key = issue.path[0] as string;
        if (!fieldErrors[key]) {
          fieldErrors[key] = issue.message;
        }
      }
      setErrors(fieldErrors);
      setStatus("idle");
      return;
    }

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(submissionData),
      });

      const data = await res.json().catch(() => ({}));

      if (res.ok && data.ok) {
        setStatus("success");
        setStatusMessage(contactCopy.success);
        setFormData({
          name: "",
          email: "",
          projectType: PROJECT_TYPES[0],
          message: "",
          website: "",
        });
      } else {
        setStatus("error");
        setStatusMessage(contactCopy.errorNetwork);
      }
    } catch {
      setStatus("error");
      setStatusMessage(contactCopy.errorNetwork);
    }
  };

  return (
    <>
      <Script
        src="https://challenges.cloudflare.com/turnstile/v0/api.js?render=explicit"
        strategy="lazyOnload"
        onLoad={renderTurnstile}
      />

      <form onSubmit={handleSubmit} noValidate className="flex flex-col gap-6 w-full max-w-xl">
        {/* Spam Protection Honeypot */}
        <div className="sr-only" aria-hidden="true">
          <label htmlFor="website">Website</label>
          <input
            id="website"
            name="website"
            type="text"
            tabIndex={-1}
            autoComplete="off"
            value={formData.website}
            onChange={handleChange}
          />
        </div>

        {/* Name */}
        <div className="flex flex-col gap-2">
          <label htmlFor="name" className="text-ui text-text font-medium">
            {contactCopy.fields.name}
          </label>
          <input
            id="name"
            name="name"
            type="text"
            required
            maxLength={100}
            placeholder={contactCopy.placeholders.name}
            value={formData.name}
            onChange={handleChange}
            className={`w-full px-4 py-3 rounded-input bg-surface border text-text placeholder:text-muted focus:outline-2 focus:outline-accent focus:outline-offset-2 transition-colors duration-fast ${
              errors.name ? "border-accent text-accent" : "border-line-strong hover:border-text"
            }`}
          />
          {errors.name && (
            <span role="alert" className="text-small text-accent">
              {errors.name}
            </span>
          )}
        </div>

        {/* Email */}
        <div className="flex flex-col gap-2">
          <label htmlFor="email" className="text-ui text-text font-medium">
            {contactCopy.fields.email}
          </label>
          <input
            id="email"
            name="email"
            type="email"
            required
            maxLength={200}
            placeholder={contactCopy.placeholders.email}
            value={formData.email}
            onChange={handleChange}
            className={`w-full px-4 py-3 rounded-input bg-surface border text-text placeholder:text-muted focus:outline-2 focus:outline-accent focus:outline-offset-2 transition-colors duration-fast ${
              errors.email ? "border-accent text-accent" : "border-line-strong hover:border-text"
            }`}
          />
          {errors.email && (
            <span role="alert" className="text-small text-accent">
              {errors.email}
            </span>
          )}
        </div>

        {/* Project Type */}
        <div className="flex flex-col gap-2">
          <label htmlFor="projectType" className="text-ui text-text font-medium">
            {contactCopy.fields.projectType}
          </label>
          <select
            id="projectType"
            name="projectType"
            value={formData.projectType}
            onChange={handleChange}
            className="w-full px-4 py-3 rounded-input bg-surface border border-line-strong hover:border-text text-text focus:outline-2 focus:outline-accent focus:outline-offset-2 transition-colors duration-fast"
          >
            {PROJECT_TYPES.map((opt) => (
              <option key={opt} value={opt} className="bg-surface text-text">
                {opt}
              </option>
            ))}
          </select>
        </div>

        {/* Message */}
        <div className="flex flex-col gap-2">
          <label htmlFor="message" className="text-ui text-text font-medium">
            {contactCopy.fields.message}
          </label>
          <textarea
            id="message"
            name="message"
            required
            rows={5}
            maxLength={2000}
            placeholder={contactCopy.placeholders.message}
            value={formData.message}
            onChange={handleChange}
            className={`w-full px-4 py-3 rounded-input bg-surface border text-text placeholder:text-muted focus:outline-2 focus:outline-accent focus:outline-offset-2 transition-colors duration-fast resize-y ${
              errors.message ? "border-accent text-accent" : "border-line-strong hover:border-text"
            }`}
          />
          {errors.message && (
            <span role="alert" className="text-small text-accent">
              {errors.message}
            </span>
          )}
        </div>

        {/* Turnstile Container */}
        <div ref={turnstileContainerRef} className="my-1 min-h-[65px]" />

        {/* Status notification */}
        <div aria-live="polite" className="min-h-[24px]">
          {status === "success" && (
            <div className="p-4 rounded-input bg-surface border border-line text-ui text-text">
              {statusMessage}
            </div>
          )}
          {status === "error" && (
            <div className="p-4 rounded-input bg-surface border border-line-strong text-ui text-text">
              {statusMessage}
            </div>
          )}
        </div>

        {/* Submit Button */}
        <div>
          <Button
            type="submit"
            variant="primary"
            disabled={status === "submitting"}
            className="w-full sm:w-auto"
          >
            {status === "submitting" ? contactCopy.sending : contactCopy.submit}
          </Button>
        </div>
      </form>
    </>
  );
}
