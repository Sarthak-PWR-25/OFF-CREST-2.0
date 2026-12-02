import React, { useState } from 'react';
import { Truck, RotateCcw, PackageCheck, Send, CheckCircle2 } from 'lucide-react';
import {
  FREE_SHIPPING_THRESHOLD_INR,
  OrderRecord,
  Product,
  STANDARD_SHIPPING_INR,
  formatINR,
} from '../data/catalog';

export type SupportTab = 'matrix' | 'policies' | 'tracker';

interface SizingAndSupportSectionProps {
  activeTab: SupportTab;
  onTabChange: (tab: SupportTab) => void;
  products: Product[];
  orders: OrderRecord[];
  highlightedOrderNumber?: string | null;
}

export const SizingAndSupportSection: React.FC<SizingAndSupportSectionProps> = ({
  activeTab,
  onTabChange,
  products,
  orders,
  highlightedOrderNumber,
}) => {
  const [matrixProductId, setMatrixProductId] = useState(products[0].id);
  const [unit, setUnit] = useState<'cm' | 'in'>('cm');

  const [orderLookupInput, setOrderLookupInput] = useState('OC-4088');
  const [trackedOrder, setTrackedOrder] = useState<OrderRecord | null>(orders[0] ?? null);
  const [orderLookupError, setOrderLookupError] = useState('');

  React.useEffect(() => {
    if (!highlightedOrderNumber) return;
    const found = orders.find((o) => o.orderNumber === highlightedOrderNumber);
    if (found) {
      setOrderLookupInput(found.orderNumber);
      setTrackedOrder(found);
      setOrderLookupError('');
    }
  }, [highlightedOrderNumber, orders]);

  const [supportMessageSent, setSupportMessageSent] = useState(false);
  const [supportEmail, setSupportEmail] = useState('');
  const [supportTopic, setSupportTopic] = useState('Size Exchange');
  const [supportBody, setSupportBody] = useState('');

  const matrixProduct = products.find((p) => p.id === matrixProductId) ?? products[0];

  const formatMetric = (cm: number) => (unit === 'cm' ? `${cm} cm` : `${(cm / 2.54).toFixed(1)} in`);

  const handleOrderSearch = (e: React.FormEvent) => {
    e.preventDefault();
    const cleaned = orderLookupInput.trim().toUpperCase().replace(/^#/, '');
    const match = orders.find((o) => o.orderNumber.toUpperCase() === cleaned);
    if (!match) {
      setTrackedOrder(null);
      setOrderLookupError(`No order found for "${cleaned}". Try OC-4088 or OC-4102.`);
      return;
    }
    setOrderLookupError('');
    setTrackedOrder(match);
  };

  const handleSupportSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!supportEmail.trim() || !supportBody.trim()) return;
    setSupportMessageSent(true);
  };

  return (
    <section
      id="sizing"
      className="bg-[#FFFFFF] dark:bg-[#141416] border-b border-black/10 dark:border-white/10 transition-colors duration-200"
    >
      <div id="support" className="px-5 sm:px-8 py-6 border-b border-black/10 dark:border-white/10 flex flex-col lg:flex-row lg:items-end justify-between gap-4">
        <div>
          <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-[#008F39] dark:text-[#00ff66] block mb-1.5">
            Precision Fit &amp; Client Care
          </span>
          <h2 className="font-display font-extrabold text-3xl sm:text-4xl tracking-[-0.04em] uppercase text-[#0b0b0c] dark:text-white leading-none">
            Sizing, Shipping &amp; Tracking
          </h2>
        </div>

        {/* Systematic Tab Switcher */}
        <div
          role="tablist"
          aria-label="Sizing and Customer Support Sections"
          className="flex flex-wrap items-center gap-2"
        >
          {[
            { id: 'matrix' as SupportTab, num: '01', label: 'Size Matrix' },
            { id: 'policies' as SupportTab, num: '02', label: 'Shipping & Returns' },
            { id: 'tracker' as SupportTab, num: '03', label: 'Order Tracker' },
          ].map((tab) => {
            const active = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => onTabChange(tab.id)}
                className={`px-3.5 py-2 font-mono text-[10px] uppercase tracking-[0.14em] border transition-colors cursor-pointer ${
                  active
                    ? 'bg-[#00ff66] text-[#0b0b0c] border-[#00ff66] font-semibold'
                    : 'bg-transparent text-[#4B5563] dark:text-white/55 border-black/15 dark:border-white/15 hover:text-[#0b0b0c] dark:hover:text-white'
                }`}
              >
                {tab.num} · {tab.label}
              </button>
            );
          })}
        </div>
      </div>

      <div className="p-5 sm:p-8">
        {/* Panel 1: Full Garment Measurement Matrix */}
        {activeTab === 'matrix' && (
          <div>
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
              <div className="flex flex-wrap items-center gap-1.5">
                {products.map((p) => (
                  <button
                    key={p.id}
                    type="button"
                    onClick={() => setMatrixProductId(p.id)}
                    className={`px-3 py-1.5 font-mono text-[10px] uppercase tracking-wider border transition-colors cursor-pointer ${
                      matrixProductId === p.id
                        ? 'bg-[#0b0b0c] text-white border-[#0b0b0c] dark:bg-[#00ff66] dark:text-[#0b0b0c] dark:border-[#00ff66] font-semibold'
                        : 'bg-transparent text-[#6B7280] dark:text-white/50 border-black/15 dark:border-white/15 hover:text-[#0b0b0c] dark:hover:text-white'
                    }`}
                  >
                    {p.name}
                  </button>
                ))}
              </div>

              <div className="flex items-center border border-black/15 dark:border-white/15 self-start sm:self-auto font-mono text-[10px]">
                <button
                  type="button"
                  onClick={() => setUnit('cm')}
                  className={`px-3 py-1.5 cursor-pointer ${
                    unit === 'cm' ? 'bg-[#00ff66] text-[#0b0b0c] font-semibold' : 'text-[#6B7280] dark:text-white/55'
                  }`}
                >
                  CM
                </button>
                <button
                  type="button"
                  onClick={() => setUnit('in')}
                  className={`px-3 py-1.5 cursor-pointer ${
                    unit === 'in' ? 'bg-[#00ff66] text-[#0b0b0c] font-semibold' : 'text-[#6B7280] dark:text-white/55'
                  }`}
                >
                  IN
                </button>
              </div>
            </div>

            <div className="overflow-x-auto border border-black/10 dark:border-white/10">
              <table className="w-full text-left border-collapse font-mono text-xs">
                <thead>
                  <tr className="bg-[#F4F5F6] dark:bg-black border-b border-black/10 dark:border-white/10 text-[10px] uppercase tracking-[0.14em] text-[#6B7280] dark:text-white/50">
                    <th className="py-3 px-4 font-semibold">Size</th>
                    <th className="py-3 px-4 font-semibold">
                      {matrixProduct.plateType === 'cargo'
                        ? 'Waist'
                        : matrixProduct.plateType === 'cap'
                          ? 'Circumference'
                          : 'Chest'}
                    </th>
                    <th className="py-3 px-4 font-semibold">
                      {matrixProduct.plateType === 'cap' ? 'Crown Height' : 'Length'}
                    </th>
                    <th className="py-3 px-4 font-semibold">
                      {matrixProduct.plateType === 'cargo'
                        ? 'Thigh'
                        : matrixProduct.plateType === 'cap'
                          ? 'Brim'
                          : 'Shoulder'}
                    </th>
                    <th className="py-3 px-4 font-semibold">
                      {matrixProduct.plateType === 'cargo'
                        ? 'Inseam'
                        : matrixProduct.plateType === 'cap'
                          ? 'Max Strap'
                          : 'Sleeve'}
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-black/10 dark:divide-white/10 tabular-nums">
                  {matrixProduct.measurements.map((row) => (
                    <tr key={row.size} className="hover:bg-black/[0.02] dark:hover:bg-white/[0.03]">
                      <td className="py-3 px-4 font-semibold text-[#008F39] dark:text-[#00ff66]">{row.size}</td>
                      <td className="py-3 px-4 text-[#0b0b0c] dark:text-white">{formatMetric(row.chestCm)}</td>
                      <td className="py-3 px-4 text-[#0b0b0c] dark:text-white">{formatMetric(row.lengthCm)}</td>
                      <td className="py-3 px-4 text-[#0b0b0c] dark:text-white">{formatMetric(row.shoulderCm)}</td>
                      <td className="py-3 px-4 text-[#0b0b0c] dark:text-white">
                        {formatMetric(row.sleeveOrInseamCm)}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* Panel 2: Shipping & 14-Day Returns Policy */}
        {activeTab === 'policies' && (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-px bg-black/10 dark:bg-white/10 border border-black/10 dark:border-white/10">
            <div className="p-6 bg-[#F4F5F6] dark:bg-black space-y-2.5">
              <Truck className="w-4 h-4 text-[#008F39] dark:text-[#00ff66]" aria-hidden="true" />
              <h3 className="text-sm font-semibold text-[#0b0b0c] dark:text-white">24-Hour Express Dispatch</h3>
              <p className="text-xs text-[#6B7280] dark:text-white/50 leading-relaxed">
                In-stock Drop 04 orders before 15:00 IST ship same business day with tracked air delivery in 2–5 days.
              </p>
              <p className="font-mono text-[10px] uppercase tracking-[0.12em] text-[#008F39] dark:text-[#00ff66]">
                Free Over {formatINR(FREE_SHIPPING_THRESHOLD_INR)} · {formatINR(STANDARD_SHIPPING_INR)} Standard
              </p>
            </div>

            <div className="p-6 bg-[#F4F5F6] dark:bg-black space-y-2.5">
              <RotateCcw className="w-4 h-4 text-[#008F39] dark:text-[#00ff66]" aria-hidden="true" />
              <h3 className="text-sm font-semibold text-[#0b0b0c] dark:text-white">14-Day Size Exchange</h3>
              <p className="text-xs text-[#6B7280] dark:text-white/50 leading-relaxed">
                Unworn garments with woven tags intact qualify for instant size exchanges or full refunds with zero
                restocking fees.
              </p>
              <p className="font-mono text-[10px] uppercase tracking-[0.12em] text-[#008F39] dark:text-[#00ff66]">
                Instant Prepaid Pickup
              </p>
            </div>

            <div className="p-6 bg-[#F4F5F6] dark:bg-black space-y-2.5">
              <PackageCheck className="w-4 h-4 text-[#008F39] dark:text-[#00ff66]" aria-hidden="true" />
              <h3 className="text-sm font-semibold text-[#0b0b0c] dark:text-white">UPI, Cards &amp; COD</h3>
              <p className="text-xs text-[#6B7280] dark:text-white/50 leading-relaxed">
                All domestic prices include GST. Pay via UPI, cards, or Cash on Delivery across 19,000+ pin codes.
              </p>
              <p className="font-mono text-[10px] uppercase tracking-[0.12em] text-[#008F39] dark:text-[#00ff66]">
                100% Insured Transit
              </p>
            </div>
          </div>
        )}

        {/* Panel 3: Live Order Tracker & Direct Studio Support */}
        {activeTab === 'tracker' && (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div>
              <h3 className="text-base font-semibold text-[#0b0b0c] dark:text-white mb-1">Track Your Order</h3>
              <p className="font-mono text-[11px] text-[#6B7280] dark:text-white/45 mb-4">
                Try <span className="text-[#0b0b0c] dark:text-white font-semibold">OC-4088</span> or{' '}
                <span className="text-[#0b0b0c] dark:text-white font-semibold">OC-4102</span>.
              </p>

              <form onSubmit={handleOrderSearch} className="flex gap-2 mb-5">
                <input
                  type="text"
                  value={orderLookupInput}
                  onChange={(e) => setOrderLookupInput(e.target.value)}
                  placeholder="OC-4088"
                  aria-label="Order number"
                  className="flex-1 px-3 py-2 bg-[#F4F5F6] dark:bg-black border border-black/15 dark:border-white/15 font-mono text-xs text-[#0b0b0c] dark:text-white focus:outline-none focus:border-[#00ff66]"
                />
                <button
                  type="submit"
                  className="px-5 py-2 bg-[#0b0b0c] dark:bg-[#00ff66] text-white dark:text-[#0b0b0c] font-mono text-[10px] uppercase tracking-[0.14em] font-semibold cursor-pointer"
                >
                  Track
                </button>
              </form>

              {orderLookupError && <p className="font-mono text-xs text-red-500 mb-3">{orderLookupError}</p>}

              {trackedOrder && (
                <div className="p-4 bg-[#F4F5F6] dark:bg-black border border-black/10 dark:border-white/10 space-y-2.5 text-xs">
                  <div className="flex items-center justify-between border-b border-black/10 dark:border-white/10 pb-2.5">
                    <span className="font-mono font-semibold text-[#0b0b0c] dark:text-white tabular-nums">
                      #{trackedOrder.orderNumber}
                    </span>
                    <span className="font-mono text-[10px] uppercase tracking-wider text-[#008F39] dark:text-[#00ff66] font-semibold">
                      {trackedOrder.status}
                    </span>
                  </div>
                  <div className="grid grid-cols-2 gap-3">
                    <div>
                      <span className="font-mono text-[10px] text-[#6B7280] dark:text-white/40 block">Recipient</span>
                      <span className="text-[#0b0b0c] dark:text-white">{trackedOrder.customerName}</span>
                    </div>
                    <div>
                      <span className="font-mono text-[10px] text-[#6B7280] dark:text-white/40 block">Arrival</span>
                      <span className="text-[#0b0b0c] dark:text-white tabular-nums">
                        {trackedOrder.estimatedDelivery}
                      </span>
                    </div>
                  </div>
                  <div>
                    <span className="font-mono text-[10px] text-[#6B7280] dark:text-white/40 block">Items</span>
                    <span className="text-[#0b0b0c] dark:text-white">{trackedOrder.itemsSummary}</span>
                  </div>
                  <div className="flex items-center justify-between pt-2 border-t border-black/10 dark:border-white/10">
                    <span className="text-[#6B7280] dark:text-white/45">{trackedOrder.carrier}</span>
                    <span className="font-mono font-semibold text-[#008F39] dark:text-[#00ff66] tabular-nums">
                      {formatINR(trackedOrder.total)}
                    </span>
                  </div>
                </div>
              )}
            </div>

            <div>
              <h3 className="text-base font-semibold text-[#0b0b0c] dark:text-white mb-1">Direct Studio Support</h3>
              <p className="font-mono text-[11px] text-[#6B7280] dark:text-white/45 mb-4">
                Response within 4 business hours · support@offcrest.shop
              </p>

              {supportMessageSent ? (
                <div className="p-5 bg-[#F4F5F6] dark:bg-black border border-black/10 dark:border-white/10 space-y-2">
                  <div className="flex items-center gap-2 text-[#0b0b0c] dark:text-white font-medium text-xs">
                    <CheckCircle2 className="w-4 h-4 text-[#008F39] dark:text-[#00ff66]" aria-hidden="true" />
                    <span>Support Request Logged</span>
                  </div>
                  <p className="text-xs text-[#6B7280] dark:text-white/50">
                    Received your {supportTopic.toLowerCase()} inquiry for{' '}
                    <span className="text-[#0b0b0c] dark:text-white font-mono">{supportEmail}</span>.
                  </p>
                  <button
                    type="button"
                    onClick={() => {
                      setSupportMessageSent(false);
                      setSupportBody('');
                    }}
                    className="font-mono text-[11px] text-[#008F39] dark:text-[#00ff66] hover:underline pt-1 cursor-pointer"
                  >
                    Send another message
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSupportSubmit} className="space-y-3">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <input
                      type="email"
                      required
                      value={supportEmail}
                      onChange={(e) => setSupportEmail(e.target.value)}
                      placeholder="Your email"
                      aria-label="Support email"
                      className="px-3 py-2 bg-[#F4F5F6] dark:bg-black border border-black/15 dark:border-white/15 font-mono text-xs text-[#0b0b0c] dark:text-white focus:outline-none focus:border-[#00ff66]"
                    />
                    <select
                      value={supportTopic}
                      onChange={(e) => setSupportTopic(e.target.value)}
                      aria-label="Support topic"
                      className="px-3 py-2 bg-[#F4F5F6] dark:bg-black border border-black/15 dark:border-white/15 font-mono text-xs text-[#0b0b0c] dark:text-white focus:outline-none focus:border-[#00ff66]"
                    >
                      <option>Size Exchange</option>
                      <option>Order Status</option>
                      <option>Bulk / Stockist Inquiry</option>
                      <option>Garment Care</option>
                    </select>
                  </div>
                  <textarea
                    rows={3}
                    required
                    value={supportBody}
                    onChange={(e) => setSupportBody(e.target.value)}
                    placeholder="Include order # or sizing question..."
                    aria-label="Support message"
                    className="w-full px-3 py-2 bg-[#F4F5F6] dark:bg-black border border-black/15 dark:border-white/15 font-mono text-xs text-[#0b0b0c] dark:text-white focus:outline-none focus:border-[#00ff66]"
                  />
                  <button
                    type="submit"
                    className="inline-flex items-center gap-2 px-5 py-2.5 bg-[#0b0b0c] hover:bg-[#00ff66] text-white hover:text-[#0b0b0c] dark:bg-[#00ff66] dark:hover:bg-white dark:text-[#0b0b0c] font-mono text-[10px] uppercase tracking-[0.14em] font-semibold transition-colors cursor-pointer"
                  >
                    <Send className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>Send Message</span>
                  </button>
                </form>
              )}
            </div>
          </div>
        )}
      </div>
    </section>
  );
};
