import React, { useState } from 'react';
import { Truck, RotateCcw, PackageCheck, Send, CheckCircle2 } from 'lucide-react';
import {
  FREE_SHIPPING_THRESHOLD_INR,
  STANDARD_SHIPPING_INR,
  formatINR,
} from '../data/catalog';
import { ColorOSDropdown, DropdownOption } from './ColorOSDropdown';

const SUPPORT_TOPICS: DropdownOption[] = [
  { value: 'Size Exchange', label: 'Size Exchange' },
  { value: 'Order Inquiry', label: 'Order Inquiry' },
  { value: 'Bulk / Stockist Inquiry', label: 'Bulk / Stockist Inquiry' },
  { value: 'Garment Care', label: 'Garment Care' },
];

export const SizingAndSupportSection: React.FC = () => {
  const [supportMessageSent, setSupportMessageSent] = useState(false);
  const [supportEmail, setSupportEmail] = useState('');
  const [supportTopic, setSupportTopic] = useState('Size Exchange');
  const [supportBody, setSupportBody] = useState('');

  const handleSupportSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!supportEmail.trim() || !supportBody.trim()) return;
    setSupportMessageSent(true);
  };

  return (
    <section
      id="support"
      aria-label="Client Care and Direct Support"
      className="py-20 lg:py-28 border-b border-black/[0.06] dark:border-white/[0.08] bg-[#F6F5F0] dark:bg-[#0E0E10] transition-colors duration-200"
    >
      <div className="max-w-[1440px] mx-auto px-6 lg:px-12">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-12">
          <div>
            <p className="font-mono text-xs uppercase tracking-[0.18em] text-[#D93800] dark:text-[#FF4D00] font-semibold mb-3">
              Client Care
            </p>
            <h2
              className="font-display font-extrabold text-5xl sm:text-6xl tracking-tight uppercase text-[#0E0E10] dark:text-[#F6F5F0] leading-[0.9]"
              style={{ textWrap: 'balance' }}
            >
              Shipping, Returns &amp; Contact
            </h2>
          </div>
          <p className="text-sm text-[#575652] dark:text-[#A8A7A1] max-w-sm leading-relaxed">
            Fast dispatch, 14-day unworn size exchanges, and direct studio assistance.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
          {/* Shipping & Return Policies */}
          <div className="lg:col-span-7 rounded-3xl bg-white/55 dark:bg-white/[0.04] backdrop-blur-xl border border-black/[0.06] dark:border-white/[0.08] px-6 sm:px-8 divide-y divide-black/[0.06] dark:divide-white/[0.08] shadow-[0_18px_40px_-24px_rgba(0,0,0,0.2)]">
            <div className="py-7 flex flex-col sm:flex-row gap-5 items-start">
              <Truck className="w-5 h-5 text-[#FF4D00] shrink-0 mt-1" aria-hidden="true" />
              <div>
                <h3 className="text-lg font-semibold text-[#0E0E10] dark:text-[#F6F5F0] mb-1.5">
                  24-Hour Express Dispatch
                </h3>
                <p className="text-sm text-[#575652] dark:text-[#A8A7A1] leading-relaxed mb-2">
                  In-stock Drop 04 orders placed before 15:00 IST ship the same business day. Pan-India &amp;
                  international tracked delivery arrives in 2–5 business days.
                </p>
                <p className="text-xs uppercase tracking-[0.12em] font-semibold text-[#0E0E10] dark:text-[#F6F5F0]">
                  Free Shipping Over {formatINR(FREE_SHIPPING_THRESHOLD_INR)} · Flat{' '}
                  {formatINR(STANDARD_SHIPPING_INR)} Under {formatINR(FREE_SHIPPING_THRESHOLD_INR)}
                </p>
              </div>
            </div>

            <div className="py-7 flex flex-col sm:flex-row gap-5 items-start">
              <RotateCcw className="w-5 h-5 text-[#FF4D00] shrink-0 mt-1" aria-hidden="true" />
              <div>
                <h3 className="text-lg font-semibold text-[#0E0E10] dark:text-[#F6F5F0] mb-1.5">
                  14-Day Size Exchange &amp; Return
                </h3>
                <p className="text-sm text-[#575652] dark:text-[#A8A7A1] leading-relaxed mb-2">
                  Wrong fit? Unworn garments with woven tags intact qualify for instant size exchanges or full
                  refunds within 14 days of delivery with zero restocking fees.
                </p>
                <p className="text-xs uppercase tracking-[0.12em] font-semibold text-[#0E0E10] dark:text-[#F6F5F0]">
                  Complimentary Reverse Pickup Available
                </p>
              </div>
            </div>

            <div className="py-7 flex flex-col sm:flex-row gap-5 items-start">
              <PackageCheck className="w-5 h-5 text-[#FF4D00] shrink-0 mt-1" aria-hidden="true" />
              <div>
                <h3 className="text-lg font-semibold text-[#0E0E10] dark:text-[#F6F5F0] mb-1.5">
                  UPI, Cards &amp; Cash on Delivery
                </h3>
                <p className="text-sm text-[#575652] dark:text-[#A8A7A1] leading-relaxed mb-2">
                  All domestic prices include GST. Pay seamlessly via UPI, cards, or Cash on Delivery (COD) across
                  19,000+ pin codes.
                </p>
                <p className="text-xs uppercase tracking-[0.12em] font-semibold text-[#0E0E10] dark:text-[#F6F5F0]">
                  100% Insured Transit Protection
                </p>
              </div>
            </div>
          </div>

          {/* Direct Studio Support */}
          <div className="lg:col-span-5 rounded-3xl bg-white/55 dark:bg-white/[0.04] backdrop-blur-xl border border-black/[0.06] dark:border-white/[0.08] p-6 sm:p-8 shadow-[0_18px_40px_-24px_rgba(0,0,0,0.2)]">
            <h3 className="text-lg font-semibold text-[#0E0E10] dark:text-[#F6F5F0] mb-1">
              Direct Studio Support
            </h3>
            <p className="text-xs text-[#575652] dark:text-[#A8A7A1] mb-6">
              Response within 4 business hours · support@offcrest.shop
            </p>

            {supportMessageSent ? (
              <div className="p-6 rounded-2xl bg-[#F6F5F0] dark:bg-[#1C1C20] border border-black/[0.06] dark:border-white/[0.06] space-y-2">
                <div className="flex items-center gap-2 text-[#0E0E10] dark:text-[#F6F5F0] font-medium text-sm">
                  <CheckCircle2 className="w-4 h-4 text-[#FF4D00]" aria-hidden="true" />
                  <span>Support Request Logged</span>
                </div>
                <p className="text-xs text-[#575652] dark:text-[#A8A7A1]">
                  Received your {supportTopic.toLowerCase()} message for{' '}
                  <span className="text-[#0E0E10] dark:text-[#F6F5F0] font-medium">{supportEmail}</span>.
                </p>
                <button
                  type="button"
                  onClick={() => {
                    setSupportMessageSent(false);
                    setSupportBody('');
                  }}
                  className="btn-interactive coloros-btn-surface px-4 py-2 rounded-full text-xs font-semibold text-[#D93800] dark:text-[#FF4D00] mt-2 cursor-pointer"
                >
                  Send another message
                </button>
              </div>
            ) : (
              <form onSubmit={handleSupportSubmit} className="space-y-4">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <input
                    type="email"
                    required
                    value={supportEmail}
                    onChange={(e) => setSupportEmail(e.target.value)}
                    placeholder="Your email"
                    aria-label="Support email"
                    className="px-4 py-2.5 rounded-[16px] bg-[#F6F5F0]/80 dark:bg-[#1C1C20]/80 backdrop-blur-md border border-black/[0.08] dark:border-white/[0.1] text-sm text-[#0E0E10] dark:text-[#F6F5F0] placeholder:text-[#575652] dark:placeholder:text-[#A8A7A1] focus:outline-none focus:border-[#FF4D00] transition-colors"
                  />
                  <ColorOSDropdown
                    ariaLabel="Support topic"
                    options={SUPPORT_TOPICS}
                    value={supportTopic}
                    onChange={setSupportTopic}
                    align="left"
                    variant="squircle"
                  />
                </div>
                <textarea
                  rows={4}
                  required
                  value={supportBody}
                  onChange={(e) => setSupportBody(e.target.value)}
                  placeholder="How can our studio help you today?"
                  aria-label="Support message"
                  className="w-full px-4 py-3 rounded-[18px] bg-[#F6F5F0]/80 dark:bg-[#1C1C20]/80 backdrop-blur-md border border-black/[0.08] dark:border-white/[0.1] text-sm text-[#0E0E10] dark:text-[#F6F5F0] placeholder:text-[#575652] dark:placeholder:text-[#A8A7A1] focus:outline-none focus:border-[#FF4D00] transition-colors"
                />
                <button
                  type="submit"
                  className="btn-interactive coloros-btn-primary inline-flex items-center gap-2 px-7 py-3.5 rounded-full text-xs uppercase tracking-[0.14em] font-bold cursor-pointer"
                >
                  <Send className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>Send Message</span>
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
};
