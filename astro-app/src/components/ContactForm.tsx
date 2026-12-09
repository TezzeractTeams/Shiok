"use client";

import { AnimatePresence, motion } from "framer-motion";
import { useState } from "react";
import { SITE } from "@/lib/site-data";

const fieldClass =
  "w-full rounded-lg bg-white/70 px-4 text-base text-neutral-800 placeholder:text-orange transition-colors duration-300 focus:outline-none focus:ring-2 focus:ring-orange/40";

const WEB3FORMS_ACCESS_KEY = import.meta.env.PUBLIC_WEB3FORMS_ACCESS_KEY as string | undefined;

export default function ContactForm() {
  const [status, setStatus] = useState<"idle" | "sending" | "sent" | "error">("idle");

  return (
    <form
      onSubmit={async (e) => {
        e.preventDefault();

        if (!WEB3FORMS_ACCESS_KEY) {
          console.error(
            "Missing PUBLIC_WEB3FORMS_ACCESS_KEY — contact form cannot send.",
          );
          setStatus("error");
          return;
        }

        const form = e.currentTarget;
        setStatus("sending");

        try {
          const res = await fetch("https://api.web3forms.com/submit", {
            method: "POST",
            headers: { "Content-Type": "application/json", Accept: "application/json" },
            body: JSON.stringify({
              access_key: WEB3FORMS_ACCESS_KEY,
              subject: `New message from ${SITE.name} website`,
              from_name: SITE.name,
              to: SITE.email,
              name: form.name.value,
              email: form.email.value,
              message: form.message.value,
            }),
          });
          const data = await res.json();

          if (data.success) {
            setStatus("sent");
            form.reset();
          } else {
            console.error("Web3Forms error:", data);
            setStatus("error");
          }
        } catch (err) {
          console.error("Contact form submit failed:", err);
          setStatus("error");
        }
      }}
      className="space-y-[18px]"
    >
      <input type="text" name="name" placeholder="Name" required className={`${fieldClass} h-[41px]`} />
      <input type="email" name="email" placeholder="Email" required className={`${fieldClass} h-[41px]`} />
      <textarea
        name="message"
        placeholder="Message"
        required
        className={`${fieldClass} block h-[210px] resize-y py-2.5`}
      />
      <button
        type="submit"
        disabled={status === "sending"}
        className="mt-[2px] h-[42px] w-full rounded-lg bg-orange text-base font-light text-white transition-opacity duration-300 hover:opacity-90 disabled:opacity-60"
      >
        {status === "sending" ? "Sending..." : "Send"}
      </button>
      <AnimatePresence>
        {status === "sent" && (
          <motion.p
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0 }}
            className="text-sm font-medium text-orange"
          >
            Thanks! We&rsquo;ll get back to you shortly.
          </motion.p>
        )}
        {status === "error" && (
          <motion.p
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0 }}
            className="text-sm font-medium text-red-600"
          >
            Something went wrong. Please try again, or call us directly.
          </motion.p>
        )}
      </AnimatePresence>
    </form>
  );
}
