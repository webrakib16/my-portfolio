"use client";

import { useState } from "react";
import ContactInfoList from "@/components/contact/ContactInfoList";
import ContactForm from "@/components/contact/ContactForm";

const Contact = () => {
  const [copiedLabel, setCopiedLabel] = useState<string | null>(null);

  const copyValue = async (label: string, value: string) => {
    try {
      await navigator.clipboard.writeText(value);
      setCopiedLabel(label);
      window.setTimeout(() => {
        setCopiedLabel((current) => (current === label ? null : current));
      }, 2000);
    } catch {
      // Clipboard API unavailable
    }
  };

  return (
    <section id="contact" className="relative overflow-hidden py-20 sm:py-28">
      <div className="pointer-events-none absolute inset-0" aria-hidden>
        <div className="absolute left-1/2 top-0 h-[420px] w-[720px] -translate-x-1/2 rounded-full bg-violet-600/10 blur-[140px]" />
      </div>

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-10 lg:grid-cols-2 lg:gap-14">
          <ContactInfoList copiedLabel={copiedLabel} onCopy={copyValue} />
          <ContactForm />
        </div>
      </div>
    </section>
  );
};

export default Contact;
