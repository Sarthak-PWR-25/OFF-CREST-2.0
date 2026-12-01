import React, { useState } from 'react';
import { Truck, RotateCcw, PackageCheck, Send, CheckCircle2 } from 'lucide-react';
import { OrderRecord, Product } from '../data/catalog';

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
      className="py-20 lg:py-28 border-b border-black/10 dark:border-white/10 bg-[#F5F5F5] dark:bg-[#080808] transition-colors duration-200"
    >
      <div id="support" className="max-w-[1440px] mx-auto px-6 lg:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          {/* Left Sticky Editorial Rail */}
          <div className="lg:col-span-4 lg:sticky lg:top-28">
            <p className="text-xs font-mono tracking-[0.14em] text-[#525252] dark:text-[#A1A1A1] mb-3">
              PRECISION FIT &amp; CLIENT CARE
            </p>
            <h2
              className="font-display text-5xl sm:text-6xl tracking-wide text-[#080808] dark:text-[#F5F5F5] leading-[0.9] mb-6"
              style={{ textWrap: 'balance' }}
            >
              Sizing, Shipping &amp; Support
            </h2>
            <p className="text-sm text-[#525252] dark:text-[#A1A1A1] leading-relaxed mb-8">
              Transparent garment specs, shipping guarantees, and direct order assistance with zero buried menus.
            </p>

            <div
              role="tablist"
              aria-label="Sizing and Customer Support Sections"
              className="flex flex-col border-t border-black/12 dark:border-white/12 divide-y divide-black/12 dark:divide-white/12"
            >
              {[
                { id: 'matrix' as SupportTab, num: '01', label: 'Garment Size Matrix' },
                { id: 'policies' as SupportTab, num: '02', label: 'Shipping & 14-Day Returns' },
                { id: 'tracker' as SupportTab, num: '03', label: 'Track Order & Direct Help' },
              ].map((tab) => {
                const active = activeTab === tab.id;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    onClick={() => onTabChange(tab.id)}
                    className={`py-4 flex items-center justify-between text-left transition-colors cursor-pointer ${
                      active
                        ? 'text-[#080808] dark:text-[#F5F5F5] font-semibold'
                        : 'text-[#525252] dark:text-[#A1A1A1] hover:text-[#080808] dark:hover:text-[#F5F5F5]'
                    }`}
                  >
                    <span className="flex items-center gap-3 text-sm font-medium">
                      <span
                        className={`font-mono text-xs ${
                          active ? 'text-[#FF2323]' : 'text-[#525252] dark:text-[#A1A1A1]'
                        }`}
                      >
                        {tab.num}
                      </span>
                      <span>{tab.label}</span>
                    </span>
                    <span
                      className={`w-2 h-2 transition-colors ${active ? 'bg-[#FF2323]' : 'bg-transparent'}`}
                      aria-hidden="true"
                    />
                  </button>
                );
              })}
            </div>
          </div>

          {/* Right 8-Column Open Workspace */}
          <div className="lg:col-span-8">
            {/* Panel 1: Full Garment Measurement Matrix */}
            {activeTab === 'matrix' && (
              <div className="border-t border-black/12 dark:border-white/12 pt-8">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-8">
                  <div className="flex flex-wrap items-center gap-2">
                    {products.map((p) => (
                      <button
                        key={p.id}
                        type="button"
                        onClick={() => setMatrixProductId(p.id)}
                        className={`px-3 py-1.5 text-xs font-medium border transition-colors cursor-pointer ${
                          matrixProductId === p.id
                            ? 'bg-[#080808] text-[#F5F5F5] border-[#080808] dark:bg-[#F5F5F5] dark:text-[#080808] dark:border-[#F5F5F5]'
                            : 'bg-transparent text-[#525252] dark:text-[#A1A1A1] border-black/15 dark:border-white/12 hover:text-[#080808] dark:hover:text-[#F5F5F5]'
                        }`}
                      >
                        {p.name}
                      </button>
                    ))}
                  </div>

                  <div className="flex items-center gap-1 self-start sm:self-auto border border-black/15 dark:border-white/15 font-mono text-xs">
                    <button
                      type="button"
                      onClick={() => setUnit('cm')}
                      className={`px-3 py-1.5 cursor-pointer ${
                        unit === 'cm' ? 'bg-[#FF2323] text-[#F5F5F5]' : 'text-[#525252] dark:text-[#A1A1A1]'
                      }`}
                    >
                      CM
                    </button>
                    <button
                      type="button"
                      onClick={() => setUnit('in')}
                      className={`px-3 py-1.5 cursor-pointer ${
                        unit === 'in' ? 'bg-[#FF2323] text-[#F5F5F5]' : 'text-[#525252] dark:text-[#A1A1A1]'
                      }`}
                    >
                      IN
                    </button>
                  </div>
                </div>

                <div className="overflow-x-auto">
                  <table className="w-full text-left border-collapse text-sm">
                    <thead>
                      <tr className="border-b border-black/20 dark:border-white/20 text-xs font-mono text-[#525252] dark:text-[#A1A1A1]">
                        <th className="py-3 pr-4">SIZE</th>
                        <th className="py-3 px-4">
                          {matrixProduct.plateType === 'cargo'
                            ? 'WAIST'
                            : matrixProduct.plateType === 'cap'
                              ? 'CIRCUMFERENCE'
                              : 'CHEST (FULL)'}
                        </th>
                        <th className="py-3 px-4">
                          {matrixProduct.plateType === 'cap' ? 'CROWN HEIGHT' : 'BODY LENGTH'}
                        </th>
                        <th className="py-3 px-4">
                          {matrixProduct.plateType === 'cargo'
                            ? 'THIGH WIDTH'
                            : matrixProduct.plateType === 'cap'
                              ? 'BRIM DEPTH'
                              : 'SHOULDER DROP'}
                        </th>
                        <th className="py-3 pl-4">
                          {matrixProduct.plateType === 'cargo'
                            ? 'INSEAM'
                            : matrixProduct.plateType === 'cap'
                              ? 'MAX STRAP'
                              : 'SLEEVE LENGTH'}
                        </th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-black/10 dark:divide-white/10 font-mono tabular-nums">
                      {matrixProduct.measurements.map((row) => (
                        <tr key={row.size} className="hover:bg-black/[0.02] dark:hover:bg-white/[0.02]">
                          <td className="py-4 pr-4 font-semibold text-[#FF2323]">{row.size}</td>
                          <td className="py-4 px-4 text-[#080808] dark:text-[#F5F5F5]">{formatMetric(row.chestCm)}</td>
                          <td className="py-4 px-4 text-[#080808] dark:text-[#F5F5F5]">{formatMetric(row.lengthCm)}</td>
                          <td className="py-4 px-4 text-[#080808] dark:text-[#F5F5F5]">{formatMetric(row.shoulderCm)}</td>
                          <td className="py-4 pl-4 text-[#080808] dark:text-[#F5F5F5]">
                            {formatMetric(row.sleeveOrInseamCm)}
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            )}

            {/* Panel 2: Shipping, Duties & 14-Day Returns Policy */}
            {activeTab === 'policies' && (
              <div className="border-t border-black/12 dark:border-white/12 divide-y divide-black/12 dark:divide-white/12">
                <div className="py-8 flex flex-col sm:flex-row gap-6 items-start">
                  <Truck className="w-5 h-5 text-[#FF2323] shrink-0 mt-1" aria-hidden="true" />
                  <div>
                    <h3 className="text-lg font-semibold text-[#080808] dark:text-[#F5F5F5] mb-1.5">
                      24-Hour Express Dispatch
                    </h3>
                    <p className="text-sm text-[#525252] dark:text-[#A1A1A1] leading-relaxed mb-2">
                      In-stock Drop 04 orders placed before 15:00 local time ship the same business day. Worldwide
                      tracked delivery arrives in 2–5 business days.
                    </p>
                    <p className="text-xs font-mono text-[#080808] dark:text-[#F5F5F5]">
                      COMPLIMENTARY OVER $150 · FLAT $12 UNDER $150
                    </p>
                  </div>
                </div>

                <div className="py-8 flex flex-col sm:flex-row gap-6 items-start">
                  <RotateCcw className="w-5 h-5 text-[#FF2323] shrink-0 mt-1" aria-hidden="true" />
                  <div>
                    <h3 className="text-lg font-semibold text-[#080808] dark:text-[#F5F5F5] mb-1.5">
                      14-Day Size Exchange &amp; Return
                    </h3>
                    <p className="text-sm text-[#525252] dark:text-[#A1A1A1] leading-relaxed mb-2">
                      Wrong fit? Unworn garments with woven tags intact qualify for instant size exchanges or full
                      refunds within 14 days of delivery with zero restocking fees.
                    </p>
                    <p className="text-xs font-mono text-[#080808] dark:text-[#F5F5F5]">
                      INSTANT PREPAID RETURN LABEL VIA ORDER HUB
                    </p>
                  </div>
                </div>

                <div className="py-8 flex flex-col sm:flex-row gap-6 items-start">
                  <PackageCheck className="w-5 h-5 text-[#FF2323] shrink-0 mt-1" aria-hidden="true" />
                  <div>
                    <h3 className="text-lg font-semibold text-[#080808] dark:text-[#F5F5F5] mb-1.5">
                      Duties &amp; Cash on Delivery
                    </h3>
                    <p className="text-sm text-[#525252] dark:text-[#A1A1A1] leading-relaxed mb-2">
                      Zero surprise customs fees for US, EU, UK, UAE, and India shipments. Cash on Delivery (COD) is
                      supported on eligible domestic routes at checkout.
                    </p>
                    <p className="text-xs font-mono text-[#080808] dark:text-[#F5F5F5]">
                      100% INSURED TRANSIT PROTECTION
                    </p>
                  </div>
                </div>
              </div>
            )}

            {/* Panel 3: Live Order Tracker & Direct Support Desk */}
            {activeTab === 'tracker' && (
              <div className="border-t border-black/12 dark:border-white/12 pt-8 grid grid-cols-1 md:grid-cols-2 gap-10">
                <div>
                  <h3 className="text-lg font-semibold text-[#080808] dark:text-[#F5F5F5] mb-1">Track Your Order</h3>
                  <p className="text-xs text-[#525252] dark:text-[#A1A1A1] mb-5">
                    Try <span className="font-mono text-[#080808] dark:text-[#F5F5F5]">OC-4088</span>,{' '}
                    <span className="font-mono text-[#080808] dark:text-[#F5F5F5]">OC-4102</span>, or any order placed
                    in this session.
                  </p>

                  <form onSubmit={handleOrderSearch} className="flex gap-2 mb-6">
                    <input
                      type="text"
                      value={orderLookupInput}
                      onChange={(e) => setOrderLookupInput(e.target.value)}
                      placeholder="OC-4088"
                      aria-label="Order number"
                      className="flex-1 px-0 py-2.5 bg-transparent border-b border-black/25 dark:border-white/25 text-sm font-mono text-[#080808] dark:text-[#F5F5F5] focus:outline-none focus:border-[#FF2323]"
                    />
                    <button
                      type="submit"
                      className="px-5 py-2.5 bg-[#FF2323] hover:bg-[#E01B1B] text-xs font-mono uppercase tracking-wider font-semibold text-[#F5F5F5] transition-colors cursor-pointer"
                    >
                      Track
                    </button>
                  </form>

                  {orderLookupError && <p className="text-xs text-[#FF2323] mb-4">{orderLookupError}</p>}

                  {trackedOrder && (
                    <div className="p-5 bg-[#EAEAEA] dark:bg-[#111111] space-y-3 text-sm">
                      <div className="flex items-center justify-between border-b border-black/10 dark:border-white/10 pb-3">
                        <span className="font-mono font-semibold text-[#080808] dark:text-[#F5F5F5]">
                          #{trackedOrder.orderNumber}
                        </span>
                        <span className="font-mono text-xs text-[#FF2323] font-semibold">{trackedOrder.status}</span>
                      </div>
                      <div className="grid grid-cols-2 gap-3 text-xs">
                        <div>
                          <span className="text-[#525252] dark:text-[#A1A1A1] block">Recipient</span>
                          <span className="text-[#080808] dark:text-[#F5F5F5]">{trackedOrder.customerName}</span>
                        </div>
                        <div>
                          <span className="text-[#525252] dark:text-[#A1A1A1] block">Estimated Arrival</span>
                          <span className="text-[#080808] dark:text-[#F5F5F5] font-mono">
                            {trackedOrder.estimatedDelivery}
                          </span>
                        </div>
                      </div>
                      <div className="text-xs">
                        <span className="text-[#525252] dark:text-[#A1A1A1] block">Items</span>
                        <span className="text-[#080808] dark:text-[#F5F5F5]">{trackedOrder.itemsSummary}</span>
                      </div>
                      <div className="flex items-center justify-between pt-2 border-t border-black/10 dark:border-white/10 text-xs">
                        <span className="text-[#525252] dark:text-[#A1A1A1]">{trackedOrder.carrier}</span>
                        <span className="font-mono font-semibold text-[#080808] dark:text-[#F5F5F5] tabular-nums">
                          ${trackedOrder.total}.00
                        </span>
                      </div>
                    </div>
                  )}
                </div>

                <div>
                  <h3 className="text-lg font-semibold text-[#080808] dark:text-[#F5F5F5] mb-1">
                    Direct Studio Support
                  </h3>
                  <p className="text-xs text-[#525252] dark:text-[#A1A1A1] mb-5">
                    Response within 4 business hours · support@offcrest.shop
                  </p>

                  {supportMessageSent ? (
                    <div className="p-6 bg-[#EAEAEA] dark:bg-[#111111] space-y-2">
                      <div className="flex items-center gap-2 text-[#080808] dark:text-[#F5F5F5] font-medium text-sm">
                        <CheckCircle2 className="w-4 h-4 text-[#FF2323]" aria-hidden="true" />
                        <span>Support Request Logged</span>
                      </div>
                      <p className="text-xs text-[#525252] dark:text-[#A1A1A1]">
                        Received your {supportTopic.toLowerCase()} message for{' '}
                        <span className="text-[#080808] dark:text-[#F5F5F5] font-mono">{supportEmail}</span>.
                      </p>
                      <button
                        type="button"
                        onClick={() => {
                          setSupportMessageSent(false);
                          setSupportBody('');
                        }}
                        className="text-xs text-[#FF2323] hover:underline pt-2 cursor-pointer"
                      >
                        Send another message
                      </button>
                    </div>
                  ) : (
                    <form onSubmit={handleSupportSubmit} className="space-y-4">
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        <input
                          type="email"
                          required
                          value={supportEmail}
                          onChange={(e) => setSupportEmail(e.target.value)}
                          placeholder="Your email"
                          aria-label="Support email"
                          className="px-0 py-2.5 bg-transparent border-b border-black/25 dark:border-white/25 text-sm text-[#080808] dark:text-[#F5F5F5] placeholder:text-[#525252] dark:placeholder:text-[#A1A1A1] focus:outline-none focus:border-[#FF2323]"
                        />
                        <select
                          value={supportTopic}
                          onChange={(e) => setSupportTopic(e.target.value)}
                          aria-label="Support topic"
                          className="px-2 py-2.5 bg-[#FFFFFF] dark:bg-[#111111] border-b border-black/25 dark:border-white/25 text-sm text-[#080808] dark:text-[#F5F5F5] focus:outline-none focus:border-[#FF2323]"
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
                        placeholder="Include your order # or garment sizing question..."
                        aria-label="Support message"
                        className="w-full px-0 py-2.5 bg-transparent border-b border-black/25 dark:border-white/25 text-sm text-[#080808] dark:text-[#F5F5F5] placeholder:text-[#525252] dark:placeholder:text-[#A1A1A1] focus:outline-none focus:border-[#FF2323]"
                      />
                      <button
                        type="submit"
                        className="inline-flex items-center gap-2 px-6 py-3 bg-[#080808] hover:bg-[#FF2323] text-[#F5F5F5] dark:bg-[#F5F5F5] dark:hover:bg-[#E0E0E0] dark:text-[#080808] text-xs font-mono uppercase tracking-wider font-semibold transition-colors cursor-pointer"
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
        </div>
      </div>
    </section>
  );
};
