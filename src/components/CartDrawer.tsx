import React, { useState, useEffect } from 'react';
import { X, Minus, Plus, Trash2, CheckCircle2, ArrowRight, ShieldCheck } from 'lucide-react';
import { GarmentSize, OrderRecord, Product } from '../data/catalog';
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

const FREE_SHIPPING_THRESHOLD = 150;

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
  const [paymentMethod, setPaymentMethod] = useState<'Card' | 'Cash on Delivery'>('Card');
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
  const shippingCost = subtotal === 0 || subtotal >= FREE_SHIPPING_THRESHOLD ? 0 : 12;
  const total = subtotal + shippingCost;
  const remainingForFreeShipping = Math.max(0, FREE_SHIPPING_THRESHOLD - subtotal);
  const progressPct = Math.min(100, Math.round((subtotal / FREE_SHIPPING_THRESHOLD) * 100));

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
      date: 'Dec 01, 2026',
      customerName: fullName.trim(),
      itemsSummary: summary,
      total,
      carrier: paymentMethod === 'Cash on Delivery' ? 'Express COD Courier' : 'DHL Express Worldwide',
      estimatedDelivery: 'Dec 04, 2026',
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
      className="fixed inset-0 z-50 bg-black/75 flex justify-end"
      role="dialog"
      aria-modal="true"
      aria-label="Shopping Cart"
      onClick={resetAndClose}
    >
      <div
        className="w-full max-w-md bg-[#F5F5F5] dark:bg-[#0A0A0A] text-[#080808] dark:text-[#F5F5F5] border-l border-black/12 dark:border-white/12 h-full flex flex-col justify-between"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="px-6 py-5 bg-[#EAEAEA] dark:bg-[#111111] border-b border-black/10 dark:border-white/10 flex items-center justify-between">
          <div>
            <h2 className="font-display text-2xl tracking-wide text-[#080808] dark:text-[#F5F5F5] leading-none">
              {step === 'cart' ? 'Your Cart' : step === 'checkout' ? 'Express Checkout' : 'Order Confirmed'}
            </h2>
            {step === 'cart' && (
              <p className="text-xs font-mono text-[#525252] dark:text-[#A1A1A1] mt-1 tabular-nums">
                {items.reduce((sum, i) => sum + i.quantity, 0)} ITEMS
              </p>
            )}
          </div>
          <button
            type="button"
            onClick={resetAndClose}
            aria-label="Close cart drawer"
            className="p-2 text-[#525252] dark:text-[#A1A1A1] hover:text-[#080808] dark:hover:text-[#F5F5F5] transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {step === 'cart' && items.length > 0 && (
          <div className="px-6 py-3 bg-[#EFEFEF] dark:bg-[#0E0E0E] border-b border-black/10 dark:border-white/10">
            <p className="text-xs text-[#525252] dark:text-[#A1A1A1] mb-2">
              {remainingForFreeShipping === 0 ? (
                <span className="text-[#080808] dark:text-[#F5F5F5] font-medium">
                  Unlocked: Complimentary Express Worldwide Shipping
                </span>
              ) : (
                <>
                  Add{' '}
                  <span className="text-[#080808] dark:text-[#F5F5F5] font-mono tabular-nums">
                    ${remainingForFreeShipping}.00
                  </span>{' '}
                  more for free worldwide express shipping
                </>
              )}
            </p>
            <div className="w-full h-1 bg-black/10 dark:bg-[#1D1D1D] overflow-hidden">
              <div
                className="h-full bg-[#FF2323] transition-all duration-300"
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
                  <p className="font-display text-3xl text-[#080808] dark:text-[#F5F5F5] mb-2">Your Cart is Empty</p>
                  <p className="text-sm text-[#525252] dark:text-[#A1A1A1] mb-6 max-w-xs">
                    Explore Drop 04 heavyweight tees, French terry hoodies, and pit jackets.
                  </p>
                  <button
                    type="button"
                    onClick={resetAndClose}
                    className="px-6 py-3 bg-[#FF2323] hover:bg-[#E01B1B] text-xs font-mono uppercase tracking-wider font-semibold text-[#F5F5F5] transition-colors cursor-pointer"
                  >
                    Browse Collection
                  </button>
                </div>
              ) : (
                <ul className="divide-y divide-black/10 dark:divide-white/10">
                  {items.map((item) => (
                    <li key={`${item.product.id}-${item.size}`} className="py-5 first:pt-0 flex gap-4">
                      <div className="w-20 h-20 bg-[#141414] overflow-hidden shrink-0">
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
                            <h3 className="text-sm font-semibold text-[#080808] dark:text-[#F5F5F5] leading-snug">
                              {item.product.name}
                            </h3>
                            <p className="text-xs font-mono text-[#525252] dark:text-[#A1A1A1] mt-0.5">
                              Size {item.size} · ${item.product.price}.00
                            </p>
                          </div>
                          <button
                            type="button"
                            onClick={() => onRemoveItem(item.product.id, item.size)}
                            aria-label={`Remove ${item.product.name}`}
                            className="p-1 text-[#525252] dark:text-[#A1A1A1] hover:text-[#FF2323] transition-colors cursor-pointer"
                          >
                            <Trash2 className="w-4 h-4" />
                          </button>
                        </div>

                        <div className="flex items-center justify-between mt-3">
                          <div className="inline-flex items-center border border-black/15 dark:border-white/15 bg-[#FFFFFF] dark:bg-[#141414]">
                            <button
                              type="button"
                              onClick={() => onUpdateQty(item.product.id, item.size, -1)}
                              aria-label="Decrease quantity"
                              className="p-1.5 text-[#525252] dark:text-[#A1A1A1] hover:text-[#080808] dark:hover:text-[#F5F5F5] cursor-pointer"
                            >
                              <Minus className="w-3.5 h-3.5" />
                            </button>
                            <span className="px-3 text-xs font-mono text-[#080808] dark:text-[#F5F5F5] tabular-nums">
                              {item.quantity}
                            </span>
                            <button
                              type="button"
                              onClick={() => onUpdateQty(item.product.id, item.size, 1)}
                              aria-label="Increase quantity"
                              className="p-1.5 text-[#525252] dark:text-[#A1A1A1] hover:text-[#080808] dark:hover:text-[#F5F5F5] cursor-pointer"
                            >
                              <Plus className="w-3.5 h-3.5" />
                            </button>
                          </div>

                          <span className="font-mono text-sm font-semibold text-[#080808] dark:text-[#F5F5F5] tabular-nums">
                            ${item.product.price * item.quantity}.00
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
            <form id="checkout-form" onSubmit={handleCheckoutSubmit} className="space-y-5">
              <div>
                <label htmlFor="chk-name" className="block text-xs font-mono text-[#525252] dark:text-[#A1A1A1] mb-1">
                  FULL NAME
                </label>
                <input
                  id="chk-name"
                  type="text"
                  required
                  value={fullName}
                  onChange={(e) => setFullName(e.target.value)}
                  placeholder="Alex Mercer"
                  className="w-full px-0 py-2.5 bg-transparent border-b border-black/25 dark:border-white/25 text-sm text-[#080808] dark:text-[#F5F5F5] focus:outline-none focus:border-[#FF2323]"
                />
              </div>

              <div>
                <label htmlFor="chk-phone" className="block text-xs font-mono text-[#525252] dark:text-[#A1A1A1] mb-1">
                  PHONE NUMBER
                </label>
                <input
                  id="chk-phone"
                  type="tel"
                  required
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  placeholder="+1 555 234 5678"
                  className="w-full px-0 py-2.5 bg-transparent border-b border-black/25 dark:border-white/25 text-sm text-[#080808] dark:text-[#F5F5F5] focus:outline-none focus:border-[#FF2323]"
                />
              </div>

              <div>
                <label
                  htmlFor="chk-address"
                  className="block text-xs font-mono text-[#525252] dark:text-[#A1A1A1] mb-1"
                >
                  DELIVERY ADDRESS
                </label>
                <input
                  id="chk-address"
                  type="text"
                  required
                  value={address}
                  onChange={(e) => setAddress(e.target.value)}
                  placeholder="742 Evergreen Terrace, Apt 4B"
                  className="w-full px-0 py-2.5 bg-transparent border-b border-black/25 dark:border-white/25 text-sm text-[#080808] dark:text-[#F5F5F5] focus:outline-none focus:border-[#FF2323]"
                />
              </div>

              <div>
                <label htmlFor="chk-zip" className="block text-xs font-mono text-[#525252] dark:text-[#A1A1A1] mb-1">
                  POSTAL / ZIP CODE
                </label>
                <input
                  id="chk-zip"
                  type="text"
                  required
                  value={postalCode}
                  onChange={(e) => setPostalCode(e.target.value)}
                  placeholder="90012"
                  className="w-full px-0 py-2.5 bg-transparent border-b border-black/25 dark:border-white/25 text-sm text-[#080808] dark:text-[#F5F5F5] focus:outline-none focus:border-[#FF2323]"
                />
              </div>

              <div>
                <span className="block text-xs font-mono text-[#525252] dark:text-[#A1A1A1] mb-2">PAYMENT METHOD</span>
                <div className="grid grid-cols-2 gap-2">
                  {(['Card', 'Cash on Delivery'] as const).map((method) => (
                    <button
                      key={method}
                      type="button"
                      onClick={() => setPaymentMethod(method)}
                      className={`py-2.5 px-3 text-xs font-mono uppercase tracking-wider border transition-colors cursor-pointer ${
                        paymentMethod === method
                          ? 'bg-[#080808] text-[#F5F5F5] border-[#080808] dark:bg-[#F5F5F5] dark:text-[#080808] dark:border-[#F5F5F5]'
                          : 'bg-transparent text-[#525252] dark:text-[#A1A1A1] border-black/15 dark:border-white/15 hover:text-[#080808] dark:hover:text-[#F5F5F5]'
                      }`}
                    >
                      {method}
                    </button>
                  ))}
                </div>
              </div>

              <div className="p-4 bg-[#EAEAEA] dark:bg-[#111111] text-xs space-y-1.5">
                <div className="flex justify-between text-[#525252] dark:text-[#A1A1A1]">
                  <span>Subtotal</span>
                  <span className="font-mono tabular-nums">${subtotal}.00</span>
                </div>
                <div className="flex justify-between text-[#525252] dark:text-[#A1A1A1]">
                  <span>Shipping ({paymentMethod === 'Cash on Delivery' ? 'COD Verified' : 'Express'})</span>
                  <span className="font-mono tabular-nums">{shippingCost === 0 ? 'Free' : `$${shippingCost}.00`}</span>
                </div>
                <div className="flex justify-between text-[#080808] dark:text-[#F5F5F5] font-semibold pt-2 border-t border-black/10 dark:border-white/10">
                  <span>Total Payable</span>
                  <span className="font-mono tabular-nums">${total}.00</span>
                </div>
              </div>
            </form>
          )}

          {step === 'confirmed' && confirmedOrder && (
            <div className="space-y-6 py-4">
              <div className="flex items-center gap-3 text-[#080808] dark:text-[#F5F5F5]">
                <CheckCircle2 className="w-7 h-7 text-[#FF2323] shrink-0" aria-hidden="true" />
                <div>
                  <p className="font-mono text-xs text-[#525252] dark:text-[#A1A1A1]">
                    ORDER #{confirmedOrder.orderNumber}
                  </p>
                  <h3 className="text-lg font-semibold">Order Confirmed — Preparing Shipment</h3>
                </div>
              </div>

              <div className="p-5 bg-[#EAEAEA] dark:bg-[#111111] space-y-3 text-xs">
                <div>
                  <span className="text-[#525252] dark:text-[#A1A1A1] block">Recipient</span>
                  <span className="text-[#080808] dark:text-[#F5F5F5] font-medium">{confirmedOrder.customerName}</span>
                </div>
                <div>
                  <span className="text-[#525252] dark:text-[#A1A1A1] block">Items</span>
                  <span className="text-[#080808] dark:text-[#F5F5F5]">{confirmedOrder.itemsSummary}</span>
                </div>
                <div className="flex justify-between pt-2 border-t border-black/10 dark:border-white/10">
                  <span className="text-[#525252] dark:text-[#A1A1A1]">{confirmedOrder.carrier}</span>
                  <span className="font-mono text-[#080808] dark:text-[#F5F5F5] font-semibold tabular-nums">
                    ${confirmedOrder.total}.00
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
                className="w-full py-3 bg-[#FFFFFF] hover:bg-[#E5E5E5] dark:bg-[#141414] dark:hover:bg-[#1E1E1E] border border-black/15 dark:border-white/15 text-xs font-mono uppercase tracking-wider text-[#080808] dark:text-[#F5F5F5] transition-colors cursor-pointer"
              >
                View in Order Tracker
              </button>
            </div>
          )}
        </div>

        {step === 'cart' && items.length > 0 && (
          <div className="px-6 py-5 bg-[#EAEAEA] dark:bg-[#111111] border-t border-black/10 dark:border-white/10 space-y-4">
            <div className="space-y-1.5 text-sm">
              <div className="flex justify-between text-[#525252] dark:text-[#A1A1A1]">
                <span>Subtotal</span>
                <span className="font-mono tabular-nums">${subtotal}.00</span>
              </div>
              <div className="flex justify-between text-[#525252] dark:text-[#A1A1A1]">
                <span>Express Shipping</span>
                <span className="font-mono tabular-nums">{shippingCost === 0 ? 'Free' : `$${shippingCost}.00`}</span>
              </div>
              <div className="flex justify-between text-[#080808] dark:text-[#F5F5F5] font-semibold pt-2 border-t border-black/10 dark:border-white/10">
                <span>Estimated Total</span>
                <span className="font-mono tabular-nums">${total}.00</span>
              </div>
            </div>

            <button
              type="button"
              onClick={() => setStep('checkout')}
              className="w-full py-3.5 bg-[#FF2323] hover:bg-[#E01B1B] text-[#F5F5F5] font-semibold text-xs font-mono uppercase tracking-wider transition-colors flex items-center justify-center gap-2 cursor-pointer"
            >
              <span>Proceed to Checkout</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </button>
          </div>
        )}

        {step === 'checkout' && (
          <div className="px-6 py-5 bg-[#EAEAEA] dark:bg-[#111111] border-t border-black/10 dark:border-white/10 space-y-3">
            <button
              type="submit"
              form="checkout-form"
              className="w-full py-3.5 bg-[#FF2323] hover:bg-[#E01B1B] text-[#F5F5F5] font-semibold text-xs font-mono uppercase tracking-wider transition-colors cursor-pointer"
            >
              Place Order — ${total}.00
            </button>
            <button
              type="button"
              onClick={() => setStep('cart')}
              className="w-full py-2 text-xs font-mono text-[#525252] dark:text-[#A1A1A1] hover:text-[#080808] dark:hover:text-[#F5F5F5] transition-colors cursor-pointer"
            >
              Back to Cart
            </button>
            <p className="flex items-center justify-center gap-1.5 text-[11px] text-[#525252] dark:text-[#A1A1A1]">
              <ShieldCheck className="w-3.5 h-3.5 text-[#FF2323]" aria-hidden="true" />
              14-Day Unworn Exchange Guarantee
            </p>
          </div>
        )}
      </div>
    </div>
  );
};
