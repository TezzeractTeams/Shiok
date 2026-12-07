"use client";

import { AnimatePresence, motion } from "framer-motion";
import { useState } from "react";

const fieldClass =
  "w-full rounded-lg bg-white/70 px-4 text-base text-neutral-800 placeholder:text-orange transition-colors duration-300 focus:outline-none focus:ring-2 focus:ring-orange/40";

export default function ContactForm() {
  const [status, setStatus] = useState<"idle" | "sent">("idle");

  return (
    <form
      onSubmit={(e) => {
        e.preventDefault();
        setStatus("sent");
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
        className="mt-[2px] h-[42px] w-full rounded-lg bg-orange text-base font-light text-white transition-opacity duration-300 hover:opacity-90"
      >
        Send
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
      </AnimatePresence>
    </form>
  );
}
