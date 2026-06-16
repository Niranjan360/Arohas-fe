"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import { Check, X } from "lucide-react";
import logo from "@/app/assets/logo.jpg";
import GoldDivider from "./GoldDivider";
import Button from "./Button";

const MODAL_SHOWN_KEY = "modal_shown";
const MODAL_SUBMITTED_KEY = "modal_submitted";

export default function LeadModal() {
  const [isOpen, setIsOpen] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [form, setForm] = useState({
    name: "",
    phone: "",
    email: "",
    location: "",
  });

  useEffect(() => {
    if (typeof window === "undefined") return;
    if (localStorage.getItem(MODAL_SUBMITTED_KEY) === "true") return;
    if (sessionStorage.getItem(MODAL_SHOWN_KEY) === "true") return;

    const timer = window.setTimeout(() => {
      setIsOpen(true);
      sessionStorage.setItem(MODAL_SHOWN_KEY, "true");
    }, 5000);

    return () => window.clearTimeout(timer);
  }, []);

  useEffect(() => {
    if (!submitted) return;
    const timer = window.setTimeout(() => setIsOpen(false), 3000);
    return () => window.clearTimeout(timer);
  }, [submitted]);

  useEffect(() => {
    document.body.style.overflow = isOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [isOpen]);

  const close = () => setIsOpen(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    localStorage.setItem(MODAL_SUBMITTED_KEY, "true");
    setSubmitted(true);
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          className="fixed inset-0 z-[100] flex items-end justify-center p-4 sm:items-center sm:p-6"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          role="dialog"
          aria-modal="true"
          aria-labelledby="lead-modal-title"
        >
          <button
            type="button"
            className="absolute inset-0 bg-[rgba(28,20,10,0.55)]"
            onClick={close}
            aria-label="Close modal backdrop"
          />

          <motion.div
            className="relative w-full max-w-[460px] overflow-hidden rounded-[14px] border border-[rgba(201,168,76,0.3)] bg-beige-light shadow-[var(--shadow-modal)]"
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.95 }}
            transition={{ duration: 0.3, ease: "easeOut" }}
          >
            <div className="h-1 bg-gold" />

            <div className="p-6 sm:p-9">
              <button
                type="button"
                onClick={close}
                className="absolute right-4 top-5 flex h-10 w-10 items-center justify-center text-medium-text transition-colors hover:text-gold"
                aria-label="Close modal"
              >
                <X className="h-5 w-5" />
              </button>

              <div className="mb-5 flex flex-col items-center text-center">
                <Image
                  src={logo}
                  alt="Arohas Premium Cashews"
                  width={72}
                  height={72}
                  className="h-14 w-auto object-contain sm:h-16"
                />
                <GoldDivider className="mt-4 w-full max-w-[200px]" />
              </div>

              {submitted ? (
                <div className="flex flex-col items-center py-4 text-center">
                  <Check
                    className="mb-4 h-12 w-12 text-gold"
                    strokeWidth={1.5}
                    aria-hidden="true"
                  />
                  <h2
                    id="lead-modal-title"
                    className="font-display text-xl text-rich-dark sm:text-2xl"
                  >
                    Thank you for joining!
                  </h2>
                  <p className="mt-2 text-sm text-subtle-text">
                    We&apos;ll be in touch with exclusive updates soon.
                  </p>
                </div>
              ) : (
                <>
                  <h2
                    id="lead-modal-title"
                    className="text-center font-display text-xl text-rich-dark sm:text-2xl"
                  >
                    Join Our Premium Circle
                  </h2>
                  <p className="mt-2 text-center text-sm text-subtle-text">
                    Be the first to know about exclusive arrivals and special
                    offers.
                  </p>

                  <form onSubmit={handleSubmit} className="mt-6 space-y-4">
                    {[
                      { id: "name", label: "Full Name", required: true, type: "text" },
                      { id: "phone", label: "Phone Number", required: true, type: "tel" },
                      { id: "email", label: "Email Address", required: true, type: "email" },
                      {
                        id: "location",
                        label: "Location (Optional)",
                        required: false,
                        type: "text",
                      },
                    ].map((field) => (
                      <div key={field.id}>
                        <label
                          htmlFor={field.id}
                          className="mb-1.5 block text-[11px] font-semibold uppercase tracking-[0.1em] text-medium-text"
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
                            setForm((prev) => ({
                              ...prev,
                              [field.id]: e.target.value,
                            }))
                          }
                          className="w-full rounded-[6px] border border-beige-dark bg-cream px-3 py-3 text-sm text-rich-dark outline-none transition-colors focus:border-gold"
                        />
                      </div>
                    ))}

                    <Button type="submit" className="mt-2 w-full">
                      Join Now
                    </Button>

                    <button
                      type="button"
                      onClick={close}
                      className="w-full py-2 text-sm text-subtle-text transition-colors hover:text-medium-text"
                    >
                      Maybe Later
                    </button>
                  </form>
                </>
              )}
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
