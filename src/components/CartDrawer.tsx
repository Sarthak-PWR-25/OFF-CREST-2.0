import React, { useState, useEffect } from 'react';
import { X, Minus, Plus, Trash2, CheckCircle2, ArrowRight, ShieldCheck } from 'lucide-react';
import {
  FREE_SHIPPING_THRESHOLD_INR,
  GarmentSize,
  OrderRecord,
  Product,
  STANDARD_SHIPPING_INR,
  formatINR,
} from '../data/catalog';
import { TechnicalGarmentPlate } from './TechnicalGarmentPlate';
import { LazyImage } from './LazyImage';

export interface CartItem {
  product: Product;
  size: GarmentSize;
  quantity: number;
}

interface CartDrawerProps {
  isOpen: boolean;
  items: CartItem[];
  onClose: () => void;
  onUpdateQty: (productId: string, size: GarmentSize, delta: number) => void;
  onRemoveItem: (productId: string, size: GarmentSize) => void;
  onOrderComplete: (order: OrderRecord) => void;
}

export const CartDrawer: React.FC<CartDrawerProps> = ({
  isOpen,
  items,
  onClose,
  onUpdateQty,
  onRemoveItem,
  onOrderComplete,
}) => {
  const [step, setStep] = useState<'cart' | 'checkout' | 'confirmed'>('cart');
  const [fullName, setFullName] = useState('');
  const [phone, setPhone] = useState('');
  const [address, setAddress] = useState('');
  const [postalCode, setPostalCode] = useState('');
  const [paymentMethod, setPaymentMethod] = useState<'UPI / Card' | 'Cash on Delivery'>('UPI / Card');
  const [confirmedOrder, setConfirmedOrder] = useState<OrderRecord | null>(null);

  useEffect(() => {
    if (!isOpen) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const subtotal = items.reduce((acc, item) => acc + item.product.price * item.quantity, 0);
  const shippingCost =
    subtotal === 0 || subtotal >= FREE_SHIPPING_THRESHOLD_INR ? 0 : STANDARD_SHIPPING_INR;
  const total = subtotal + shippingCost;
  const remainingForFreeShipping = Math.max(0, FREE_SHIPPING_THRESHOLD_INR - subtotal);
  const progressPct = Math.min(100, Math.round((subtotal / FREE_SHIPPING_THRESHOLD_INR) * 100));

  const handleCheckoutSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!fullName.trim() || !phone.trim() || !address.trim() || !postalCode.trim()) return;

    const orderNum = `OC-${Math.floor(4200 + Math.random() * 5700)}`;
    const summary = items
      .map((i) => `${i.quantity}x ${i.product.name} (${i.size})`)
      .join(', ');

    const newOrder: OrderRecord = {
      orderNumber: orderNum,
      status: 'Order Confirmed',
      date: 'Dec 07, 2026',
      customerName: fullName.trim(),
      itemsSummary: summary,
      total,
      carrier: paymentMethod === 'Cash on Delivery' ? 'Express COD Courier' : 'BlueDart Air Express',
      estimatedDelivery: 'Dec 10, 2026',
    };

    setConfirmedOrder(newOrder);
    onOrderComplete(newOrder);
    setStep('confirmed');
  };

  const resetAndClose = () => {
    if (step === 'confirmed') setStep('cart');
    onClose();
  };

  return (
    <div
      className="fixed inset-0 z-50 bg-black/70 backdrop-blur-md flex justify-end"
      role="dialog"
      aria-modal="true"
      aria-label="Shopping Bag"
      onClick={resetAndClose}
    >
      <div
        className="w-full max-w-md bg-[#F6F5F0]/90 dark:bg-[#0E0E10]/88 backdrop-blur-2xl text-[#0E0E10] dark:text-[#F6F5F0] sm:rounded-l-3xl border-l border-black/[0.08] dark:border-white/[0.12] h-full flex flex-col justify-between overflow-hidden shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="px-6 py-5 bg-[#ECEAE2]/75 dark:bg-[#17171A]/70 backdrop-blur-xl border-b border-black/[0.06] dark:border-white/[0.08] flex items-center justify-between">
          <div>
            <h2 className="font-display font-extrabold text-2xl tracking-tight uppercase text-[#0E0E10] dark:text-[#F6F5F0] leading-none">
              {step === 'cart' ? 'Your Bag' : step === 'checkout' ? 'Express Checkout' : 'Order Confirmed'}
            </h2>
            {step === 'cart' && (
              <p className="font-mono text-xs uppercase tracking-[0.14em] text-[#575652] dark:text-[#A8A7A1] mt-1 tabular-nums">
                {items.reduce((sum, i) => sum + i.quantity, 0)} Items
              </p>
            )}
          </div>
          <button
            type="button"
            onClick={resetAndClose}
            aria-label="Close shopping bag"
            className="btn-interactive coloros-btn-surface p-2 rounded-full text-[#575652] dark:text-[#A8A7A1] hover:text-[#0E0E10] dark:hover:text-[#F6F5F0] cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {step === 'cart' && items.length > 0 && (
          <div className="px-6 py-3 bg-[#ECEAE2] dark:bg-[#131316] border-b border-black/[0.06] dark:border-white/[0.08]">
            <p className="text-xs text-[#575652] dark:text-[#A8A7A1] mb-2">
              {remainingForFreeShipping === 0 ? (
                <span className="text-[#0E0E10] dark:text-[#F6F5F0] font-semibold">
                  Unlocked: Complimentary Express Shipping
                </span>
              ) : (
                <>
                  Add{' '}
                  <span className="text-[#0E0E10] dark:text-[#F6F5F0] font-semibold tabular-nums">
                    {formatINR(remainingForFreeShipping)}
                  </span>{' '}
                  more for free express shipping
                </>
              )}
            </p>
            <div className="w-full h-1.5 rounded-full bg-black/10 dark:bg-white/10 overflow-hidden">
              <div
                className="h-full rounded-full bg-[#FF4D00] transition-all duration-300"
                style={{ width: `${progressPct}%` }}
              />
            </div>
          </div>
        )}

        <div className="flex-1 overflow-y-auto px-6 py-6">
          {step === 'cart' && (
            <>
              {items.length === 0 ? (
                <div className="h-full flex flex-col items-center justify-center text-center py-16">
                  <p className="font-display font-bold text-3xl uppercase text-[#0E0E10] dark:text-[#F6F5F0] mb-2">
                    Your Bag is Empty
                  </p>
                  <p className="text-sm text-[#575652] dark:text-[#A8A7A1] mb-6 max-w-xs">
                    Explore Drop 04 heavyweight tees, French terry hoodies, and pit outerwear.
                  </p>
                  <button
                    type="button"
                    onClick={resetAndClose}
                    className="btn-interactive coloros-btn-primary px-7 py-3 rounded-full text-xs uppercase tracking-[0.14em] font-bold cursor-pointer"
                  >
                    Browse Collection
                  </button>
                </div>
              ) : (
                <ul className="divide-y divide-black/[0.06] dark:divide-white/[0.08]">
                  {items.map((item) => (
                    <li key={`${item.product.id}-${item.size}`} className="py-5 first:pt-0 flex gap-4">
                      <div className="w-20 h-24 bg-[#17171A] rounded-xl overflow-hidden shrink-0">
                        {item.product.image ? (
                          <LazyImage
                            src={item.product.image}
                            alt={item.product.name}
                          />
                        ) : (
                          <TechnicalGarmentPlate
                            type={item.product.plateType ?? 'cargo'}
                            sku={item.product.sku}
                            specLabel={item.size}
                            compact
                          />
                        )}
                      </div>

                      <div className="flex-1 min-w-0 flex flex-col justify-between">
                        <div className="flex items-start justify-between gap-2">
                          <div>
                            <h3 className="text-sm font-semibold text-[#0E0E10] dark:text-[#F6F5F0] leading-snug">
                              {item.product.name}
                            </h3>
                            <p className="text-xs text-[#575652] dark:text-[#A8A7A1] mt-0.5 tabular-nums">
                              Size {item.size} · {formatINR(item.product.price)}
                            </p>
                          </div>
                          <button
                            type="button"
                            onClick={() => onRemoveItem(item.product.id, item.size)}
                            aria-label={`Remove ${item.product.name}`}
                            className="p-1 text-[#575652] dark:text-[#A8A7A1] hover:text-[#FF4D00] transition-colors cursor-pointer"
                          >
                            <Trash2 className="w-4 h-4" />
                          </button>
                        </div>

                        <div className="flex items-center justify-between mt-3">
                          <div className="inline-flex items-center rounded-full border border-black/15 dark:border-white/15 bg-[#FFFFFF] dark:bg-[#17171A] px-1">
                            <button
                              type="button"
                              onClick={() => onUpdateQty(item.product.id, item.size, -1)}
                              aria-label="Decrease quantity"
                              className="p-1.5 text-[#575652] dark:text-[#A8A7A1] hover:text-[#0E0E10] dark:hover:text-[#F6F5F0] cursor-pointer"
                            >
                              <Minus className="w-3.5 h-3.5" />
                            </button>
                            <span className="px-3 text-xs font-medium text-[#0E0E10] dark:text-[#F6F5F0] tabular-nums">
                              {item.quantity}
                            </span>
                            <button
                              type="button"
                              onClick={() => onUpdateQty(item.product.id, item.size, 1)}
                              aria-label="Increase quantity"
                              className="p-1.5 text-[#575652] dark:text-[#A8A7A1] hover:text-[#0E0E10] dark:hover:text-[#F6F5F0] cursor-pointer"
                            >
                              <Plus className="w-3.5 h-3.5" />
                            </button>
                          </div>

                          <span className="text-sm font-semibold text-[#0E0E10] dark:text-[#F6F5F0] tabular-nums">
                            {formatINR(item.product.price * item.quantity)}
                          </span>
                        </div>
                      </div>
                    </li>
                  ))}
                </ul>
              )}
            </>
          )}

          {step === 'checkout' && (
            <form id="checkout-form" onSubmit={handleCheckoutSubmit} className="space-y-4">
              <div>
                <label
                  htmlFor="chk-name"
                  className="block text-xs uppercase tracking-[0.12em] text-[#575652] dark:text-[#A8A7A1] mb-1.5"
                >
                  Full Name
                </label>
                <input
                  id="chk-name"
                  type="text"
                  required
                  value={fullName}
                  onChange={(e) => setFullName(e.target.value)}
                  placeholder="Aarav Mehta"
                  className="w-full px-4 py-2.5 rounded-xl bg-black/[0.03] dark:bg-white/[0.04] border border-black/[0.08] dark:border-white/[0.08] text-sm text-[#0E0E10] dark:text-[#F6F5F0] focus:outline-none focus:border-[#FF4D00] transition-colors"
                />
              </div>

              <div>
                <label
                  htmlFor="chk-phone"
                  className="block text-xs uppercase tracking-[0.12em] text-[#575652] dark:text-[#A8A7A1] mb-1.5"
                >
                  Phone Number
                </label>
                <input
                  id="chk-phone"
                  type="tel"
                  required
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  placeholder="+91 98201 44510"
                  className="w-full px-4 py-2.5 rounded-xl bg-black/[0.03] dark:bg-white/[0.04] border border-black/[0.08] dark:border-white/[0.08] text-sm text-[#0E0E10] dark:text-[#F6F5F0] focus:outline-none focus:border-[#FF4D00] transition-colors"
                />
              </div>

              <div>
                <label
                  htmlFor="chk-address"
                  className="block text-xs uppercase tracking-[0.12em] text-[#575652] dark:text-[#A8A7A1] mb-1.5"
                >
                  Delivery Address
                </label>
                <input
                  id="chk-address"
                  type="text"
                  required
                  value={address}
                  onChange={(e) => setAddress(e.target.value)}
                  placeholder="14 Pali Hill, Bandra West, Mumbai"
                  className="w-full px-4 py-2.5 rounded-xl bg-black/[0.03] dark:bg-white/[0.04] border border-black/[0.08] dark:border-white/[0.08] text-sm text-[#0E0E10] dark:text-[#F6F5F0] focus:outline-none focus:border-[#FF4D00] transition-colors"
                />
              </div>

              <div>
                <label
                  htmlFor="chk-zip"
                  className="block text-xs uppercase tracking-[0.12em] text-[#575652] dark:text-[#A8A7A1] mb-1.5"
                >
                  PIN / Postal Code
                </label>
                <input
                  id="chk-zip"
                  type="text"
                  required
                  value={postalCode}
                  onChange={(e) => setPostalCode(e.target.value)}
                  placeholder="400050"
                  className="w-full px-4 py-2.5 rounded-xl bg-black/[0.03] dark:bg-white/[0.04] border border-black/[0.08] dark:border-white/[0.08] text-sm text-[#0E0E10] dark:text-[#F6F5F0] focus:outline-none focus:border-[#FF4D00] transition-colors"
                />
              </div>

              <div>
                <span className="block text-xs uppercase tracking-[0.12em] text-[#575652] dark:text-[#A8A7A1] mb-2">
                  Payment Method
                </span>
                <div className="grid grid-cols-2 gap-2">
                  {(['UPI / Card', 'Cash on Delivery'] as const).map((method) => (
                    <button
                      key={method}
                      type="button"
                      onClick={() => setPaymentMethod(method)}
                      className={`btn-interactive py-2.5 px-3 rounded-[16px] text-xs uppercase tracking-wider font-semibold cursor-pointer ${
                        paymentMethod === method
                          ? 'coloros-btn-primary'
                          : 'coloros-btn-surface text-[#575652] dark:text-[#A8A7A1] hover:text-[#0E0E10] dark:hover:text-[#F6F5F0]'
                      }`}
                    >
                      {method}
                    </button>
                  ))}
                </div>
              </div>

              <div className="p-4 rounded-2xl bg-[#ECEAE2] dark:bg-[#17171A] text-xs space-y-1.5">
                <div className="flex justify-between text-[#575652] dark:text-[#A8A7A1]">
                  <span>Subtotal</span>
                  <span className="tabular-nums">{formatINR(subtotal)}</span>
                </div>
                <div className="flex justify-between text-[#575652] dark:text-[#A8A7A1]">
                  <span>Shipping ({paymentMethod === 'Cash on Delivery' ? 'COD Verified' : 'Express'})</span>
                  <span className="tabular-nums">{shippingCost === 0 ? 'Free' : formatINR(shippingCost)}</span>
                </div>
                <div className="flex justify-between text-[#0E0E10] dark:text-[#F6F5F0] font-semibold pt-2 border-t border-black/[0.06] dark:border-white/[0.08]">
                  <span>Total Payable</span>
                  <span className="tabular-nums">{formatINR(total)}</span>
                </div>
              </div>
            </form>
          )}

          {step === 'confirmed' && confirmedOrder && (
            <div className="space-y-6 py-4">
              <div className="flex items-center gap-3 text-[#0E0E10] dark:text-[#F6F5F0]">
                <CheckCircle2 className="w-7 h-7 text-[#FF4D00] shrink-0" aria-hidden="true" />
                <div>
                  <p className="font-mono text-xs uppercase tracking-wider text-[#575652] dark:text-[#A8A7A1]">
                    Order #{confirmedOrder.orderNumber}
                  </p>
                  <h3 className="text-lg font-semibold">Order Confirmed — Preparing Shipment</h3>
                </div>
              </div>

              <div className="p-5 rounded-2xl bg-[#ECEAE2] dark:bg-[#17171A] space-y-3 text-xs">
                <div>
                  <span className="text-[#575652] dark:text-[#A8A7A1] block">Recipient</span>
                  <span className="text-[#0E0E10] dark:text-[#F6F5F0] font-medium">{confirmedOrder.customerName}</span>
                </div>
                <div>
                  <span className="text-[#575652] dark:text-[#A8A7A1] block">Items</span>
                  <span className="text-[#0E0E10] dark:text-[#F6F5F0]">{confirmedOrder.itemsSummary}</span>
                </div>
                <div className="flex justify-between pt-2 border-t border-black/[0.06] dark:border-white/[0.08]">
                  <span className="text-[#575652] dark:text-[#A8A7A1]">{confirmedOrder.carrier}</span>
                  <span className="text-[#0E0E10] dark:text-[#F6F5F0] font-semibold tabular-nums">
                    {formatINR(confirmedOrder.total)}
                  </span>
                </div>
              </div>

              <button
                type="button"
                onClick={resetAndClose}
                className="btn-interactive coloros-btn-surface w-full py-3 rounded-full text-xs uppercase tracking-[0.14em] font-semibold text-[#0E0E10] dark:text-[#F6F5F0] cursor-pointer"
              >
                Continue Shopping
              </button>
            </div>
          )}
        </div>

        {step === 'cart' && items.length > 0 && (
          <div className="px-6 py-5 bg-[#ECEAE2]/75 dark:bg-[#17171A]/75 backdrop-blur-xl border-t border-black/[0.06] dark:border-white/[0.08] space-y-4">
            <div className="space-y-1.5 text-sm">
              <div className="flex justify-between text-[#575652] dark:text-[#A8A7A1]">
                <span>Subtotal</span>
                <span className="tabular-nums">{formatINR(subtotal)}</span>
              </div>
              <div className="flex justify-between text-[#575652] dark:text-[#A8A7A1]">
                <span>Express Shipping</span>
                <span className="tabular-nums">{shippingCost === 0 ? 'Free' : formatINR(shippingCost)}</span>
              </div>
              <div className="flex justify-between text-[#0E0E10] dark:text-[#F6F5F0] font-semibold pt-2 border-t border-black/[0.06] dark:border-white/[0.08]">
                <span>Estimated Total</span>
                <span className="tabular-nums">{formatINR(total)}</span>
              </div>
            </div>

            <div className="space-y-2.5">
              <button
                type="button"
                onClick={() => setStep('checkout')}
                className="btn-interactive coloros-btn-primary w-full py-3.5 rounded-full font-bold text-xs uppercase tracking-[0.16em] flex items-center justify-center gap-2 cursor-pointer"
              >
                <span>Proceed to Checkout</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </button>
              <button
                type="button"
                onClick={resetAndClose}
                className="btn-interactive coloros-btn-surface w-full py-2.5 rounded-full text-xs uppercase tracking-[0.14em] font-medium text-[#0E0E10] dark:text-[#F6F5F0] cursor-pointer"
              >
                Continue Shopping
              </button>
            </div>
          </div>
        )}

        {step === 'checkout' && (
          <div className="px-6 py-5 bg-[#ECEAE2]/75 dark:bg-[#17171A]/75 backdrop-blur-xl border-t border-black/[0.06] dark:border-white/[0.08] space-y-3">
            <button
              type="submit"
              form="checkout-form"
              className="btn-interactive coloros-btn-primary w-full py-3.5 rounded-full font-bold text-xs uppercase tracking-[0.16em] cursor-pointer"
            >
              Place Order — {formatINR(total)}
            </button>
            <button
              type="button"
              onClick={() => setStep('cart')}
              className="btn-interactive w-full py-2 rounded-full text-xs uppercase tracking-wider text-[#575652] dark:text-[#A8A7A1] hover:text-[#0E0E10] dark:hover:text-[#F6F5F0] cursor-pointer"
            >
              Back to Bag
            </button>
            <p className="flex items-center justify-center gap-1.5 text-[11px] text-[#575652] dark:text-[#A8A7A1]">
              <ShieldCheck className="w-3.5 h-3.5 text-[#FF4D00]" aria-hidden="true" />
              14-Day Unworn Exchange Guarantee
            </p>
          </div>
        )}
      </div>
    </div>
  );
};
