"use client";

import { useState } from "react";
import Button from "@/components/ui/Button";

export default function ContactForm() {
  const [submitted, setSubmitted] = useState(false);
  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    message: "",
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  if (submitted) {
    return (
      <div
        className="rounded-[12px] border border-[rgba(201,168,76,0.3)] bg-cream p-6 text-center sm:p-8"
        role="status"
      >
        <p className="font-display text-xl text-rich-dark sm:text-2xl">
          Thank you!
        </p>
        <p className="mt-2 text-sm text-subtle-text">
          We&apos;ll be in touch soon.
        </p>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      {[
        { id: "name", label: "Full Name", required: true, type: "text" },
        { id: "email", label: "Email", required: true, type: "email" },
        { id: "phone", label: "Phone", required: false, type: "tel" },
      ].map((field) => (
        <div key={field.id}>
          <label
            htmlFor={field.id}
            className="mb-2 block text-[11px] font-semibold uppercase tracking-[0.1em] text-medium-text"
          >
            {field.label}
            {field.required && (
              <span className="text-gold" aria-hidden="true">
                {" "}
                *
              </span>
            )}
          </label>
          <input
            id={field.id}
            type={field.type}
            required={field.required}
            value={form[field.id as keyof typeof form]}
            onChange={(e) =>
              setForm((prev) => ({ ...prev, [field.id]: e.target.value }))
            }
            className="w-full border-0 border-b border-beige-dark bg-transparent py-3 text-sm text-rich-dark outline-none transition-colors focus:border-gold focus:ring-0"
          />
        </div>
      ))}

      <div>
        <label
          htmlFor="message"
          className="mb-2 block text-[11px] font-semibold uppercase tracking-[0.1em] text-medium-text"
        >
          Message <span className="text-gold">*</span>
        </label>
        <textarea
          id="message"
          required
          rows={4}
          value={form.message}
          onChange={(e) =>
            setForm((prev) => ({ ...prev, message: e.target.value }))
          }
          className="w-full resize-y border-0 border-b border-beige-dark bg-transparent py-3 text-sm text-rich-dark outline-none transition-colors focus:border-gold"
        />
      </div>

      <Button type="submit" className="w-full sm:w-auto">
        Send Message
      </Button>
    </form>
  );
}
