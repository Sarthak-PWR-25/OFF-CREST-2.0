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
      className="py-20 lg:py-24 bg-[#ECEAE2] dark:bg-[#131316] border-b border-black/[0.06] dark:border-white/[0.08] transition-colors duration-200"
    >
      <div className="max-w-[1440px] mx-auto px-6 lg:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-end">
          <div className="lg:col-span-6">
            <p className="font-mono text-xs uppercase tracking-[0.18em] text-[#D93800] dark:text-[#FF4D00] font-semibold mb-3">
              Private Dispatch · Drop 05
            </p>
            <h2
              className="font-display font-extrabold text-4xl sm:text-5xl lg:text-6xl tracking-tight uppercase text-[#0E0E10] dark:text-[#F6F5F0] leading-[0.9] mb-4"
              style={{ textWrap: 'balance' }}
            >
              First Access Before Public Grid
            </h2>
            <p className="text-sm sm:text-base text-[#575652] dark:text-[#A8A7A1] max-w-md leading-relaxed">
              Receive private 24-hour early access links for numbered capsule drops, studio lookbooks, and archive
              restocks.
            </p>
          </div>

          <div className="lg:col-span-6">
            {submitted ? (
              <div className="inline-flex items-center gap-3 px-5 py-3.5 rounded-2xl bg-white/70 dark:bg-white/[0.06] backdrop-blur-xl border border-[#FF4D00]/40 text-sm text-[#0E0E10] dark:text-[#F6F5F0]">
                <CheckCircle2 className="w-4 h-4 text-[#FF4D00] shrink-0" aria-hidden="true" />
                <span>
                  You are on the list ({email.trim()}). Look out for your Drop 05 dispatch.
                </span>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="max-w-lg lg:ml-auto">
                <div className="flex flex-col sm:flex-row gap-3">
                  <input
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="Enter your email address"
                    aria-label="Email address for OFF CREST newsletter"
                    className="flex-1 px-5 py-3.5 rounded-full bg-white/70 dark:bg-white/[0.06] backdrop-blur-md border border-black/[0.08] dark:border-white/[0.1] text-sm text-[#0E0E10] dark:text-[#F6F5F0] placeholder:text-[#575652] dark:placeholder:text-[#A8A7A1] focus:outline-none focus:border-[#FF4D00] transition-colors"
                  />
                  <button
                    type="submit"
                    className="btn-interactive coloros-btn-primary inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-full text-xs uppercase tracking-[0.16em] font-bold whitespace-nowrap shrink-0 cursor-pointer"
                  >
                    <span>Subscribe</span>
                    <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                  </button>
                </div>
                {error && <p className="text-xs text-[#D93800] dark:text-[#FF4D00] mt-2">{error}</p>}
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
};
