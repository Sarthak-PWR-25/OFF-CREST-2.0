import React, { useMemo, useState } from 'react';
import { Ruler, Truck, RotateCcw, PackageCheck, Send, CheckCircle2 } from 'lucide-react';
import { GarmentSize, OrderRecord, Product } from '../data/catalog';

export type SupportTab = 'fit' | 'matrix' | 'policies' | 'tracker';

interface SizingAndSupportSectionProps {
  activeTab: SupportTab;
  onTabChange: (tab: SupportTab) => void;
  products: Product[];
  orders: OrderRecord[];
  onSelectProduct: (product: Product) => void;
  highlightedOrderNumber?: string | null;
}

type FitPreference = 'True Boxy' | 'Relaxed' | 'Oversized';

export const SizingAndSupportSection: React.FC<SizingAndSupportSectionProps> = ({
  activeTab,
  onTabChange,
  products,
  orders,
  onSelectProduct,
  highlightedOrderNumber,
}) => {
  const [heightCm, setHeightCm] = useState(178);
  const [weightKg, setWeightKg] = useState(74);
  const [fitPref, setFitPref] = useState<FitPreference>('True Boxy');
  const [selectedGarmentId, setSelectedGarmentId] = useState(products[0].id);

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

  const fitProduct = products.find((p) => p.id === selectedGarmentId) ?? products[0];
  const matrixProduct = products.find((p) => p.id === matrixProductId) ?? products[0];

  const recommendedSize = useMemo((): {
    size: GarmentSize;
    note: string;
  } => {
    if (fitProduct.measurements.length === 1) {
      return {
        size: fitProduct.measurements[0].size,
        note: 'One-size low-crown silhouette with adjustable strap (54 cm – 62 cm).',
      };
    }

    let score = (heightCm - 165) * 0.45 + (weightKg - 58) * 0.65;
    if (fitPref === 'Relaxed') score += 6;
    if (fitPref === 'Oversized') score += 13;

    let size: GarmentSize = 'M';
    if (score < 8) size = 'S';
    else if (score < 18) size = 'M';
    else if (score < 28) size = 'L';
    else if (score < 38) size = 'XL';
    else size = 'XXL';

    const m = fitProduct.measurements.find((item) => item.size === size) ?? fitProduct.measurements[0];
    return {
      size,
      note: `Drafted for ${heightCm} cm / ${weightKg} kg seeking a ${fitPref.toLowerCase()} drape. Garment chest measures ${m.chestCm} cm with ${m.lengthCm} cm body length.`,
    };
  }, [heightCm, weightKg, fitPref, fitProduct]);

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
    <section id="sizing" className="py-20 lg:py-28 border-b border-white/10 bg-[#080808]">
      <div id="support" className="max-w-[1440px] mx-auto px-6 lg:px-12">
        {/* Asymmetrical Split Architecture: 4-Col Vertical Nav + 8-Col Open Workspace */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          {/* Left Sticky Editorial Rail */}
          <div className="lg:col-span-4 lg:sticky lg:top-28">
            <p className="text-xs font-mono tracking-[0.14em] text-[#FF2323] mb-3">
              PRECISION FIT &amp; CLIENT CARE
            </p>
            <h2
              className="font-display text-5xl sm:text-6xl tracking-wide text-[#F5F5F5] leading-[0.9] mb-6"
              style={{ textWrap: 'balance' }}
            >
              Sizing, Shipping &amp; Support
            </h2>
            <p className="text-sm text-[#A1A1A1] leading-relaxed mb-8">
              Transparent garment specs, instant size recommendations, and direct order assistance with zero buried
              menus.
            </p>

            <div
              role="tablist"
              aria-label="Sizing and Customer Support Sections"
              className="flex flex-col border-t border-white/12 divide-y divide-white/12"
            >
              {[
                { id: 'fit' as SupportTab, num: '01', label: 'Interactive Fit Calculator' },
                { id: 'matrix' as SupportTab, num: '02', label: 'Garment Size Matrix' },
                { id: 'policies' as SupportTab, num: '03', label: 'Shipping & 14-Day Returns' },
                { id: 'tracker' as SupportTab, num: '04', label: 'Track Order & Direct Help' },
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
                      active ? 'text-[#F5F5F5]' : 'text-[#A1A1A1] hover:text-[#F5F5F5]'
                    }`}
                  >
                    <span className="flex items-center gap-3 text-sm font-medium">
                      <span className={`font-mono text-xs ${active ? 'text-[#FF2323]' : 'text-[#A1A1A1]'}`}>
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
            {/* Panel 1: Interactive Fit Calculator */}
            {activeTab === 'fit' && (
              <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-stretch border-t border-white/12 pt-8">
                <div className="md:col-span-7 space-y-7">
                  <div>
                    <label htmlFor="fit-garment" className="block text-xs font-mono text-[#A1A1A1] mb-2">
                      TARGET GARMENT
                    </label>
                    <select
                      id="fit-garment"
                      value={selectedGarmentId}
                      onChange={(e) => setSelectedGarmentId(e.target.value)}
                      className="w-full px-0 py-3 bg-transparent border-b border-white/25 text-sm text-[#F5F5F5] focus:outline-none focus:border-[#FF2323] cursor-pointer"
                    >
                      {products.map((p) => (
                        <option key={p.id} value={p.id} className="bg-[#141414]">
                          {p.name} ({p.fitProfile})
                        </option>
                      ))}
                    </select>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-8">
                    <div>
                      <div className="flex justify-between text-xs font-mono mb-3">
                        <span className="text-[#A1A1A1]">HEIGHT</span>
                        <span className="text-[#F5F5F5] tabular-nums">{heightCm} cm</span>
                      </div>
                      <input
                        type="range"
                        min={155}
                        max={200}
                        value={heightCm}
                        onChange={(e) => setHeightCm(Number(e.target.value))}
                        aria-label="Height in centimeters"
                        className="w-full accent-[#FF2323] cursor-pointer"
                      />
                    </div>

                    <div>
                      <div className="flex justify-between text-xs font-mono mb-3">
                        <span className="text-[#A1A1A1]">WEIGHT</span>
                        <span className="text-[#F5F5F5] tabular-nums">{weightKg} kg</span>
                      </div>
                      <input
                        type="range"
                        min={48}
                        max={115}
                        value={weightKg}
                        onChange={(e) => setWeightKg(Number(e.target.value))}
                        aria-label="Weight in kilograms"
                        className="w-full accent-[#FF2323] cursor-pointer"
                      />
                    </div>
                  </div>

                  <div>
                    <span className="block text-xs font-mono text-[#A1A1A1] mb-3">PREFERRED SILHOUETTE</span>
                    <div className="grid grid-cols-3 gap-2">
                      {(['True Boxy', 'Relaxed', 'Oversized'] as FitPreference[]).map((pref) => (
                        <button
                          key={pref}
                          type="button"
                          onClick={() => setFitPref(pref)}
                          className={`py-3 px-3 text-xs font-mono uppercase tracking-wider border transition-colors cursor-pointer ${
                            fitPref === pref
                              ? 'bg-[#F5F5F5] text-[#080808] border-[#F5F5F5] font-semibold'
                              : 'bg-transparent text-[#A1A1A1] border-white/15 hover:text-[#F5F5F5]'
                          }`}
                        >
                          {pref}
                        </button>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Result Column */}
                <div className="md:col-span-5 bg-[#111111] p-7 flex flex-col justify-between gap-6">
                  <div>
                    <div className="flex items-center gap-2 text-xs font-mono text-[#FF2323] mb-3">
                      <Ruler className="w-4 h-4" aria-hidden="true" />
                      <span>RECOMMENDED SIZE</span>
                    </div>
                    <div className="font-display text-8xl text-[#F5F5F5] leading-none mb-4 tabular-nums">
                      {recommendedSize.size}
                    </div>
                    <p className="text-sm text-[#A1A1A1] leading-relaxed">{recommendedSize.note}</p>
                  </div>

                  <button
                    type="button"
                    onClick={() => onSelectProduct(fitProduct)}
                    className="w-full py-3.5 bg-[#FF2323] hover:bg-[#E01B1B] text-xs font-mono uppercase tracking-wider font-semibold text-[#F5F5F5] transition-colors cursor-pointer"
                  >
                    Inspect {fitProduct.name}
                  </button>
                </div>
              </div>
            )}

            {/* Panel 2: Full Garment Measurement Matrix */}
            {activeTab === 'matrix' && (
              <div className="border-t border-white/12 pt-8">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-8">
                  <div className="flex flex-wrap items-center gap-2">
                    {products.map((p) => (
                      <button
                        key={p.id}
                        type="button"
                        onClick={() => setMatrixProductId(p.id)}
                        className={`px-3 py-1.5 text-xs font-medium border transition-colors cursor-pointer ${
                          matrixProductId === p.id
                            ? 'bg-[#F5F5F5] text-[#080808] border-[#F5F5F5]'
                            : 'bg-transparent text-[#A1A1A1] border-white/12 hover:text-[#F5F5F5]'
                        }`}
                      >
                        {p.name}
                      </button>
                    ))}
                  </div>

                  <div className="flex items-center gap-1 self-start sm:self-auto border border-white/15 font-mono text-xs">
                    <button
                      type="button"
                      onClick={() => setUnit('cm')}
                      className={`px-3 py-1.5 cursor-pointer ${
                        unit === 'cm' ? 'bg-[#FF2323] text-[#F5F5F5]' : 'text-[#A1A1A1]'
                      }`}
                    >
                      CM
                    </button>
                    <button
                      type="button"
                      onClick={() => setUnit('in')}
                      className={`px-3 py-1.5 cursor-pointer ${
                        unit === 'in' ? 'bg-[#FF2323] text-[#F5F5F5]' : 'text-[#A1A1A1]'
                      }`}
                    >
                      IN
                    </button>
                  </div>
                </div>

                <div className="overflow-x-auto">
                  <table className="w-full text-left border-collapse text-sm">
                    <thead>
                      <tr className="border-b border-white/20 text-xs font-mono text-[#A1A1A1]">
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
                    <tbody className="divide-y divide-white/10 font-mono tabular-nums">
                      {matrixProduct.measurements.map((row) => (
                        <tr key={row.size} className="hover:bg-white/[0.02]">
                          <td className="py-4 pr-4 font-semibold text-[#FF2323]">{row.size}</td>
                          <td className="py-4 px-4 text-[#F5F5F5]">{formatMetric(row.chestCm)}</td>
                          <td className="py-4 px-4 text-[#F5F5F5]">{formatMetric(row.lengthCm)}</td>
                          <td className="py-4 px-4 text-[#F5F5F5]">{formatMetric(row.shoulderCm)}</td>
                          <td className="py-4 pl-4 text-[#F5F5F5]">{formatMetric(row.sleeveOrInseamCm)}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            )}

            {/* Panel 3: Shipping, Duties & 14-Day Returns Policy */}
            {activeTab === 'policies' && (
              <div className="border-t border-white/12 divide-y divide-white/12">
                <div className="py-8 flex flex-col sm:flex-row gap-6 items-start">
                  <Truck className="w-5 h-5 text-[#FF2323] shrink-0 mt-1" aria-hidden="true" />
                  <div>
                    <h3 className="text-lg font-semibold text-[#F5F5F5] mb-1.5">24-Hour Express Dispatch</h3>
                    <p className="text-sm text-[#A1A1A1] leading-relaxed mb-2">
                      In-stock Drop 04 orders placed before 15:00 local time ship the same business day. Worldwide
                      tracked delivery arrives in 2–5 business days.
                    </p>
                    <p className="text-xs font-mono text-[#F5F5F5]">
                      COMPLIMENTARY OVER $150 · FLAT $12 UNDER $150
                    </p>
                  </div>
                </div>

                <div className="py-8 flex flex-col sm:flex-row gap-6 items-start">
                  <RotateCcw className="w-5 h-5 text-[#FF2323] shrink-0 mt-1" aria-hidden="true" />
                  <div>
                    <h3 className="text-lg font-semibold text-[#F5F5F5] mb-1.5">14-Day Size Exchange &amp; Return</h3>
                    <p className="text-sm text-[#A1A1A1] leading-relaxed mb-2">
                      Wrong fit? Unworn garments with woven tags intact qualify for instant size exchanges or full
                      refunds within 14 days of delivery with zero restocking fees.
                    </p>
                    <p className="text-xs font-mono text-[#F5F5F5]">INSTANT PREPAID RETURN LABEL VIA ORDER HUB</p>
                  </div>
                </div>

                <div className="py-8 flex flex-col sm:flex-row gap-6 items-start">
                  <PackageCheck className="w-5 h-5 text-[#FF2323] shrink-0 mt-1" aria-hidden="true" />
                  <div>
                    <h3 className="text-lg font-semibold text-[#F5F5F5] mb-1.5">Duties &amp; Cash on Delivery</h3>
                    <p className="text-sm text-[#A1A1A1] leading-relaxed mb-2">
                      Zero surprise customs fees for US, EU, UK, UAE, and India shipments. Cash on Delivery (COD) is
                      supported on eligible domestic routes at checkout.
                    </p>
                    <p className="text-xs font-mono text-[#F5F5F5]">100% INSURED TRANSIT PROTECTION</p>
                  </div>
                </div>
              </div>
            )}

            {/* Panel 4: Live Order Tracker & Direct Support Desk */}
            {activeTab === 'tracker' && (
              <div className="border-t border-white/12 pt-8 grid grid-cols-1 md:grid-cols-2 gap-10">
                {/* Order Status Lookup */}
                <div>
                  <h3 className="text-lg font-semibold text-[#F5F5F5] mb-1">Track Your Order</h3>
                  <p className="text-xs text-[#A1A1A1] mb-5">
                    Try <span className="font-mono text-[#F5F5F5]">OC-4088</span>,{' '}
                    <span className="font-mono text-[#F5F5F5]">OC-4102</span>, or any order placed in this session.
                  </p>

                  <form onSubmit={handleOrderSearch} className="flex gap-2 mb-6">
                    <input
                      type="text"
                      value={orderLookupInput}
                      onChange={(e) => setOrderLookupInput(e.target.value)}
                      placeholder="OC-4088"
                      aria-label="Order number"
                      className="flex-1 px-0 py-2.5 bg-transparent border-b border-white/25 text-sm font-mono text-[#F5F5F5] focus:outline-none focus:border-[#FF2323]"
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
                    <div className="p-5 bg-[#111111] space-y-3 text-sm">
                      <div className="flex items-center justify-between border-b border-white/10 pb-3">
                        <span className="font-mono font-semibold text-[#F5F5F5]">#{trackedOrder.orderNumber}</span>
                        <span className="font-mono text-xs text-[#FF2323]">{trackedOrder.status}</span>
                      </div>
                      <div className="grid grid-cols-2 gap-3 text-xs">
                        <div>
                          <span className="text-[#A1A1A1] block">Recipient</span>
                          <span className="text-[#F5F5F5]">{trackedOrder.customerName}</span>
                        </div>
                        <div>
                          <span className="text-[#A1A1A1] block">Estimated Arrival</span>
                          <span className="text-[#F5F5F5] font-mono">{trackedOrder.estimatedDelivery}</span>
                        </div>
                      </div>
                      <div className="text-xs">
                        <span className="text-[#A1A1A1] block">Items</span>
                        <span className="text-[#F5F5F5]">{trackedOrder.itemsSummary}</span>
                      </div>
                      <div className="flex items-center justify-between pt-2 border-t border-white/10 text-xs">
                        <span className="text-[#A1A1A1]">{trackedOrder.carrier}</span>
                        <span className="font-mono font-semibold text-[#F5F5F5] tabular-nums">
                          ${trackedOrder.total}.00
                        </span>
                      </div>
                    </div>
                  )}
                </div>

                {/* Direct Concierge / Support Form */}
                <div>
                  <h3 className="text-lg font-semibold text-[#F5F5F5] mb-1">Direct Studio Support</h3>
                  <p className="text-xs text-[#A1A1A1] mb-5">
                    Response within 4 business hours · support@offcrest.shop
                  </p>

                  {supportMessageSent ? (
                    <div className="p-6 bg-[#111111] space-y-2">
                      <div className="flex items-center gap-2 text-[#F5F5F5] font-medium text-sm">
                        <CheckCircle2 className="w-4 h-4 text-[#FF2323]" aria-hidden="true" />
                        <span>Support Request Logged</span>
                      </div>
                      <p className="text-xs text-[#A1A1A1]">
                        Received your {supportTopic.toLowerCase()} message for{' '}
                        <span className="text-[#F5F5F5] font-mono">{supportEmail}</span>.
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
                          className="px-0 py-2.5 bg-transparent border-b border-white/25 text-sm text-[#F5F5F5] placeholder:text-[#A1A1A1] focus:outline-none focus:border-[#FF2323]"
                        />
                        <select
                          value={supportTopic}
                          onChange={(e) => setSupportTopic(e.target.value)}
                          aria-label="Support topic"
                          className="px-2 py-2.5 bg-[#111111] border-b border-white/25 text-sm text-[#F5F5F5] focus:outline-none focus:border-[#FF2323]"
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
                        className="w-full px-0 py-2.5 bg-transparent border-b border-white/25 text-sm text-[#F5F5F5] placeholder:text-[#A1A1A1] focus:outline-none focus:border-[#FF2323]"
                      />
                      <button
                        type="submit"
                        className="inline-flex items-center gap-2 px-6 py-3 bg-[#F5F5F5] hover:bg-[#E0E0E0] text-[#080808] text-xs font-mono uppercase tracking-wider font-semibold transition-colors cursor-pointer"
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
