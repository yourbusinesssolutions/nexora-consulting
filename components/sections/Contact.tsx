'use client';

import { useState } from 'react';
import { SectionHeader } from '@/components/ui/SectionHeader';
import { Reveal } from '@/components/ui/Reveal';

export function Contact() {
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
    setTimeout(() => setSubmitted(false), 3000);
  };

  return (
    <section className="py-28 px-6 md:px-12" id="contact">
      <div className="max-w-[1200px] mx-auto">
        <SectionHeader label="Contact" title="Start a Conversation" />

        <div className="grid grid-cols-1 lg:grid-cols-[1fr_1.2fr] gap-16 mt-12">
          <Reveal variant="slide-left">
            <div>
              <h3 className="font-serif text-3xl font-normal mb-4 text-text-primary">
                Let&apos;s discuss your supply chain challenges.
              </h3>
              <p className="text-text-secondary text-[0.95rem] leading-relaxed mb-8">
                Our consultants will review your operational context and propose a tailored assessment approach. All initial conversations are confidential.
              </p>
              <div className="flex items-center gap-3 text-text-secondary text-[0.9rem] mb-3">
                <svg className="w-[18px] h-[18px] text-accent shrink-0" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                  <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z" />
                  <polyline points="22,6 12,13 2,6" />
                </svg>
                consult@nexora.ai
              </div>
              <div className="flex items-center gap-3 text-text-secondary text-[0.9rem]">
                <svg className="w-[18px] h-[18px] text-accent shrink-0" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                  <circle cx="12" cy="12" r="10" />
                  <line x1="2" y1="12" x2="22" y2="12" />
                  <path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z" />
                </svg>
                Global Availability
              </div>
            </div>
          </Reveal>

          <Reveal variant="slide-right" delay={1}>
            <form onSubmit={handleSubmit} className="bg-bg-card border border-border p-8">
              <div className="mb-4">
                <label className="block text-[0.75rem] font-semibold tracking-widest uppercase text-text-secondary mb-2">Name</label>
                <input type="text" required placeholder="Your name" className="w-full px-4 py-3 bg-bg-primary border border-border text-text-primary font-sans text-[0.9rem] outline-none transition-colors duration-300 focus:border-accent" />
              </div>

              <div className="mb-4">
                <label className="block text-[0.75rem] font-semibold tracking-widest uppercase text-text-secondary mb-2">Email</label>
                <input type="email" required placeholder="name@company.com" className="w-full px-4 py-3 bg-bg-primary border border-border text-text-primary font-sans text-[0.9rem] outline-none transition-colors duration-300 focus:border-accent" />
              </div>

              <div className="mb-6">
                <label className="block text-[0.75rem] font-semibold tracking-widest uppercase text-text-secondary mb-2">Message</label>
                <textarea placeholder="Tell us about your supply chain challenges..." className="w-full px-4 py-3 bg-bg-primary border border-border text-text-primary font-sans text-[0.9rem] outline-none transition-colors duration-300 focus:border-accent min-h-[140px] resize-y" />
              </div>

              <button
                type="submit"
                disabled={submitted}
                className={`btn-shine w-full inline-flex items-center justify-center gap-2 px-8 py-4 font-sans text-[0.85rem] font-semibold uppercase tracking-wider transition-all duration-300 cursor-pointer border-none ${
                  submitted
                    ? 'bg-accent/70 text-bg-primary'
                    : 'bg-accent text-bg-primary hover:shadow-[0_0_30px_var(--color-accent-glow)] hover:-translate-y-0.5'
                }`}
              >
                {submitted ? 'Message Sent' : <>Send Message <span>&rarr;</span></>}
              </button>
            </form>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
