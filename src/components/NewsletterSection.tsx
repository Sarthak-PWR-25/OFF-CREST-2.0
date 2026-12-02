import React, { useState } from 'react';
import { ArrowRight, CheckCircle2 } from 'lucide-react';

export const NewsletterSection: React.FC = () => {
  const [email, setEmail] = useState('');
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = email.trim();
    if (!trimmed || !trimmed.includes('@') || !trimmed.includes('.')) {
      setError('Please enter a valid email address.');
      return;
    }
    setError('');
    setSubmitted(true);
  };

  return (
    <section
      id="newsletter"
      aria-label="Newsletter Signup"
      className="bg-[#FFFFFF] dark:bg-[#141416] p-6 sm:p-8 transition-colors duration-200"
    >
      <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-end">
        <div className="md:col-span-6">
          <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-[#008F39] dark:text-[#00ff66] block mb-1.5">
            Private Dispatch · Drop 05
          </span>
          <h2
            className="font-display font-extrabold text-2xl sm:text-3xl tracking-[-0.04em] uppercase text-[#0b0b0c] dark:text-white leading-[0.9] mb-2"
            style={{ textWrap: 'balance' }}
          >
            First Access Before Public Grid
          </h2>
          <p className="text-xs text-[#6B7280] dark:text-white/50 max-w-md leading-relaxed">
            Receive private 24-hour early access links for numbered capsule drops and studio archive restocks.
          </p>
        </div>

        <div className="md:col-span-6">
          {submitted ? (
            <div className="inline-flex items-center gap-2.5 py-2 font-mono text-xs text-[#008F39] dark:text-[#00ff66]">
              <CheckCircle2 className="w-4 h-4 shrink-0" aria-hidden="true" />
              <span>Confirmed for {email.trim()} · Drop 05 Dispatch</span>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="max-w-lg md:ml-auto">
              <div className="flex flex-col sm:flex-row gap-2.5">
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="USER@STREET.SYS"
                  aria-label="Email address for OFF CREST newsletter"
                  className="flex-1 px-3 py-2.5 bg-[#F4F5F6] dark:bg-black border border-black/15 dark:border-white/15 font-mono text-xs text-[#0b0b0c] dark:text-white placeholder:text-[#9CA3AF] dark:placeholder:text-white/35 focus:outline-none focus:border-[#00ff66]"
                />
                <button
                  type="submit"
                  className="inline-flex items-center justify-center gap-2 px-5 py-2.5 bg-[#0b0b0c] hover:bg-[#00ff66] text-white hover:text-[#0b0b0c] dark:bg-[#00ff66] dark:hover:bg-white dark:text-[#0b0b0c] font-mono text-[10px] uppercase tracking-[0.14em] font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                >
                  <span>Subscribe</span>
                  <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                </button>
              </div>
              {error && <p className="font-mono text-xs text-red-500 mt-2">{error}</p>}
            </form>
          )}
        </div>
      </div>
    </section>
  );
};
