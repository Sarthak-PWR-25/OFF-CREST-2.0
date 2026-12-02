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
  onTrackNewOrder: (orderNumber: string) => void;
}

export const CartDrawer: React.FC<CartDrawerProps> = ({
  isOpen,
  items,
  onClose,
  onUpdateQty,
  onRemoveItem,
  onOrderComplete,
  onTrackNewOrder,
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
      date: 'Dec 02, 2026',
      customerName: fullName.trim(),
      itemsSummary: summary,
      total,
      carrier: paymentMethod === 'Cash on Delivery' ? 'Express COD Courier' : 'BlueDart Air Express',
      estimatedDelivery: 'Dec 05, 2026',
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
      className="fixed inset-0 z-50 bg-black/80 flex justify-end"
      role="dialog"
      aria-modal="true"
      aria-label="Shopping Bag"
      onClick={resetAndClose}
    >
      <div
        className="w-full max-w-md bg-[#FFFFFF] dark:bg-[#141416] text-[#0b0b0c] dark:text-white border-l border-black/15 dark:border-white/15 h-full flex flex-col justify-between"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="px-6 py-4 bg-[#F4F5F6] dark:bg-[#0b0b0c] border-b border-black/10 dark:border-white/10 flex items-center justify-between">
          <div>
            <h2 className="font-display font-extrabold text-xl uppercase tracking-[-0.03em] text-[#0b0b0c] dark:text-white leading-none">
              {step === 'cart' ? 'Your Bag' : step === 'checkout' ? 'Checkout' : 'Order Confirmed'}
            </h2>
            {step === 'cart' && (
              <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-[#008F39] dark:text-[#00ff66] mt-1 tabular-nums">
                {items.reduce((sum, i) => sum + i.quantity, 0)} Items
              </p>
            )}
          </div>
          <button
            type="button"
            onClick={resetAndClose}
            aria-label="Close shopping bag"
            className="p-2 text-[#6B7280] dark:text-white/55 hover:text-[#0b0b0c] dark:hover:text-white transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {step === 'cart' && items.length > 0 && (
          <div className="px-6 py-3 bg-[#F4F5F6] dark:bg-[#0b0b0c] border-b border-black/10 dark:border-white/10">
            <p className="font-mono text-[11px] text-[#6B7280] dark:text-white/55 mb-2">
              {remainingForFreeShipping === 0 ? (
                <span className="text-[#008F39] dark:text-[#00ff66] font-medium">
                  Unlocked: Free Express Shipping
                </span>
              ) : (
                <>
                  Add{' '}
                  <span className="text-[#0b0b0c] dark:text-white font-semibold tabular-nums">
                    {formatINR(remainingForFreeShipping)}
                  </span>{' '}
                  more for free shipping
                </>
              )}
            </p>
            <div className="w-full h-1 bg-black/10 dark:bg-white/10 overflow-hidden">
              <div
                className="h-full bg-[#008F39] dark:bg-[#00ff66] transition-all duration-300"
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
                  <p className="font-display font-extrabold text-2xl uppercase text-[#0b0b0c] dark:text-white mb-2">
                    Your Bag is Empty
                  </p>
                  <p className="text-xs text-[#6B7280] dark:text-white/50 mb-6 max-w-xs">
                    Explore Drop 04 heavyweight tees, French terry hoodies, and pit outerwear.
                  </p>
                  <button
                    type="button"
                    onClick={resetAndClose}
                    className="px-6 py-3 bg-[#00ff66] text-[#0b0b0c] font-mono text-[11px] uppercase tracking-[0.14em] font-bold transition-colors cursor-pointer"
                  >
                    Browse Collection
                  </button>
                </div>
              ) : (
                <ul className="divide-y divide-black/10 dark:divide-white/10">
                  {items.map((item) => (
                    <li key={`${item.product.id}-${item.size}`} className="py-5 first:pt-0 flex gap-4">
                      <div className="w-20 h-24 bg-[#0b0b0c] overflow-hidden shrink-0">
                        {item.product.image ? (
                          <img
                            src={item.product.image}
                            alt={item.product.name}
                            referrerPolicy="no-referrer"
                            className="w-full h-full object-cover"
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
                            <h3 className="text-sm font-medium text-[#0b0b0c] dark:text-white leading-snug">
                              {item.product.name}
                            </h3>
                            <p className="font-mono text-[11px] text-[#6B7280] dark:text-white/50 mt-0.5 tabular-nums">
                              Size {item.size} · {formatINR(item.product.price)}
                            </p>
                          </div>
                          <button
                            type="button"
                            onClick={() => onRemoveItem(item.product.id, item.size)}
                            aria-label={`Remove ${item.product.name}`}
                            className="p-1 text-[#6B7280] dark:text-white/45 hover:text-red-500 transition-colors cursor-pointer"
                          >
                            <Trash2 className="w-4 h-4" />
                          </button>
                        </div>

                        <div className="flex items-center justify-between mt-3">
                          <div className="inline-flex items-center border border-black/15 dark:border-white/15 bg-[#F4F5F6] dark:bg-[#0b0b0c]">
                            <button
                              type="button"
                              onClick={() => onUpdateQty(item.product.id, item.size, -1)}
                              aria-label="Decrease quantity"
                              className="p-1.5 text-[#6B7280] dark:text-white/55 hover:text-[#0b0b0c] dark:hover:text-white cursor-pointer"
                            >
                              <Minus className="w-3.5 h-3.5" />
                            </button>
                            <span className="px-3 font-mono text-xs font-medium text-[#0b0b0c] dark:text-white tabular-nums">
                              {item.quantity}
                            </span>
                            <button
                              type="button"
                              onClick={() => onUpdateQty(item.product.id, item.size, 1)}
                              aria-label="Increase quantity"
                              className="p-1.5 text-[#6B7280] dark:text-white/55 hover:text-[#0b0b0c] dark:hover:text-white cursor-pointer"
                            >
                              <Plus className="w-3.5 h-3.5" />
                            </button>
                          </div>

                          <span className="font-mono text-xs font-semibold text-[#008F39] dark:text-[#00ff66] tabular-nums">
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
                  className="block font-mono text-[10px] uppercase tracking-[0.14em] text-[#6B7280] dark:text-white/50 mb-1"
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
                  className="w-full px-3 py-2 bg-[#F4F5F6] dark:bg-black border border-black/15 dark:border-white/15 font-mono text-xs text-[#0b0b0c] dark:text-white focus:outline-none focus:border-[#00ff66]"
                />
              </div>

              <div>
                <label
                  htmlFor="chk-phone"
                  className="block font-mono text-[10px] uppercase tracking-[0.14em] text-[#6B7280] dark:text-white/50 mb-1"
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
                  className="w-full px-3 py-2 bg-[#F4F5F6] dark:bg-black border border-black/15 dark:border-white/15 font-mono text-xs text-[#0b0b0c] dark:text-white focus:outline-none focus:border-[#00ff66]"
                />
              </div>

              <div>
                <label
                  htmlFor="chk-address"
                  className="block font-mono text-[10px] uppercase tracking-[0.14em] text-[#6B7280] dark:text-white/50 mb-1"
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
                  className="w-full px-3 py-2 bg-[#F4F5F6] dark:bg-black border border-black/15 dark:border-white/15 font-mono text-xs text-[#0b0b0c] dark:text-white focus:outline-none focus:border-[#00ff66]"
                />
              </div>

              <div>
                <label
                  htmlFor="chk-zip"
                  className="block font-mono text-[10px] uppercase tracking-[0.14em] text-[#6B7280] dark:text-white/50 mb-1"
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
                  className="w-full px-3 py-2 bg-[#F4F5F6] dark:bg-black border border-black/15 dark:border-white/15 font-mono text-xs text-[#0b0b0c] dark:text-white focus:outline-none focus:border-[#00ff66]"
                />
              </div>

              <div>
                <span className="block font-mono text-[10px] uppercase tracking-[0.14em] text-[#6B7280] dark:text-white/50 mb-2">
                  Payment Method
                </span>
                <div className="grid grid-cols-2 gap-2">
                  {(['UPI / Card', 'Cash on Delivery'] as const).map((method) => (
                    <button
                      key={method}
                      type="button"
                      onClick={() => setPaymentMethod(method)}
                      className={`py-2 px-3 font-mono text-[10px] uppercase tracking-wider font-medium border transition-colors cursor-pointer ${
                        paymentMethod === method
                          ? 'bg-[#00ff66] text-[#0b0b0c] border-[#00ff66] font-semibold'
                          : 'bg-transparent text-[#6B7280] dark:text-white/55 border-black/15 dark:border-white/15 hover:text-[#0b0b0c] dark:hover:text-white'
                      }`}
                    >
                      {method}
                    </button>
                  ))}
                </div>
              </div>

              <div className="p-4 bg-[#F4F5F6] dark:bg-black border border-black/10 dark:border-white/10 font-mono text-xs space-y-1.5">
                <div className="flex justify-between text-[#6B7280] dark:text-white/50">
                  <span>Subtotal</span>
                  <span className="tabular-nums">{formatINR(subtotal)}</span>
                </div>
                <div className="flex justify-between text-[#6B7280] dark:text-white/50">
                  <span>Shipping</span>
                  <span className="tabular-nums">{shippingCost === 0 ? 'Free' : formatINR(shippingCost)}</span>
                </div>
                <div className="flex justify-between text-[#0b0b0c] dark:text-white font-semibold pt-2 border-t border-black/10 dark:border-white/10">
                  <span>Total</span>
                  <span className="text-[#008F39] dark:text-[#00ff66] tabular-nums">{formatINR(total)}</span>
                </div>
              </div>
            </form>
          )}

          {step === 'confirmed' && confirmedOrder && (
            <div className="space-y-6 py-4">
              <div className="flex items-center gap-3 text-[#0b0b0c] dark:text-white">
                <CheckCircle2 className="w-6 h-6 text-[#008F39] dark:text-[#00ff66] shrink-0" aria-hidden="true" />
                <div>
                  <p className="font-mono text-[10px] uppercase tracking-wider text-[#008F39] dark:text-[#00ff66]">
                    Order #{confirmedOrder.orderNumber}
                  </p>
                  <h3 className="text-base font-semibold">Order Confirmed — Preparing Shipment</h3>
                </div>
              </div>

              <div className="p-4 bg-[#F4F5F6] dark:bg-black border border-black/10 dark:border-white/10 space-y-3 text-xs">
                <div>
                  <span className="font-mono text-[10px] text-[#6B7280] dark:text-white/45 block">Recipient</span>
                  <span className="text-[#0b0b0c] dark:text-white font-medium">{confirmedOrder.customerName}</span>
                </div>
                <div>
                  <span className="font-mono text-[10px] text-[#6B7280] dark:text-white/45 block">Items</span>
                  <span className="text-[#0b0b0c] dark:text-white">{confirmedOrder.itemsSummary}</span>
                </div>
                <div className="flex justify-between pt-2 border-t border-black/10 dark:border-white/10">
                  <span className="text-[#6B7280] dark:text-white/45">{confirmedOrder.carrier}</span>
                  <span className="font-mono text-[#008F39] dark:text-[#00ff66] font-semibold tabular-nums">
                    {formatINR(confirmedOrder.total)}
                  </span>
                </div>
              </div>

              <button
                type="button"
                onClick={() => {
                  onTrackNewOrder(confirmedOrder.orderNumber);
                  setStep('cart');
                  onClose();
                }}
                className="w-full py-3 bg-[#0b0b0c] dark:bg-[#00ff66] text-white dark:text-[#0b0b0c] font-mono text-[11px] uppercase tracking-[0.14em] font-semibold transition-colors cursor-pointer"
              >
                View in Order Tracker
              </button>
            </div>
          )}
        </div>

        {step === 'cart' && items.length > 0 && (
          <div className="px-6 py-5 bg-[#F4F5F6] dark:bg-[#0b0b0c] border-t border-black/10 dark:border-white/10 space-y-4">
            <div className="space-y-1.5 font-mono text-xs">
              <div className="flex justify-between text-[#6B7280] dark:text-white/50">
                <span>Subtotal</span>
                <span className="tabular-nums">{formatINR(subtotal)}</span>
              </div>
              <div className="flex justify-between text-[#6B7280] dark:text-white/50">
                <span>Express Shipping</span>
                <span className="tabular-nums">{shippingCost === 0 ? 'Free' : formatINR(shippingCost)}</span>
              </div>
              <div className="flex justify-between text-[#0b0b0c] dark:text-white font-semibold pt-2 border-t border-black/10 dark:border-white/10">
                <span>Total</span>
                <span className="text-[#008F39] dark:text-[#00ff66] tabular-nums">{formatINR(total)}</span>
              </div>
            </div>

            <div className="space-y-2">
              <button
                type="button"
                onClick={() => setStep('checkout')}
                className="w-full py-3.5 bg-[#0b0b0c] hover:bg-[#00ff66] text-white hover:text-[#0b0b0c] dark:bg-[#00ff66] dark:hover:bg-white dark:text-[#0b0b0c] font-mono font-bold text-xs uppercase tracking-[0.14em] transition-colors flex items-center justify-center gap-2 cursor-pointer"
              >
                <span>Proceed to Checkout</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </button>
              <button
                type="button"
                onClick={resetAndClose}
                className="w-full py-2.5 bg-transparent hover:bg-black/5 dark:hover:bg-white/5 border border-black/15 dark:border-white/15 font-mono text-[10px] uppercase tracking-[0.14em] font-medium text-[#0b0b0c] dark:text-white transition-colors cursor-pointer"
              >
                Continue Shopping
              </button>
            </div>
          </div>
        )}

        {step === 'checkout' && (
          <div className="px-6 py-5 bg-[#F4F5F6] dark:bg-[#0b0b0c] border-t border-black/10 dark:border-white/10 space-y-3">
            <button
              type="submit"
              form="checkout-form"
              className="w-full py-3.5 bg-[#00ff66] hover:bg-white text-[#0b0b0c] font-mono font-bold text-xs uppercase tracking-[0.14em] transition-colors cursor-pointer"
            >
              Place Order · {formatINR(total)}
            </button>
            <button
              type="button"
              onClick={() => setStep('cart')}
              className="w-full py-2 font-mono text-[10px] uppercase tracking-wider text-[#6B7280] dark:text-white/50 hover:text-[#0b0b0c] dark:hover:text-white transition-colors cursor-pointer"
            >
              Back to Bag
            </button>
            <p className="flex items-center justify-center gap-1.5 font-mono text-[10px] text-[#6B7280] dark:text-white/45">
              <ShieldCheck className="w-3.5 h-3.5 text-[#008F39] dark:text-[#00ff66]" aria-hidden="true" />
              14-Day Unworn Exchange Guarantee
            </p>
          </div>
        )}
      </div>
    </div>
  );
};
