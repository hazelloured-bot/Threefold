import { useState, type ReactNode } from "react";
import { useCart, formatPrice } from "@/lib/cart";

const BAKERY_PHONE = "+19704236446";

type Step = "cart" | "details" | "confirmed";

export function CartDrawer() {
  const { items, isOpen, closeCart, setQuantity, remove, subtotalCents, clear } = useCart();
  const [step, setStep] = useState<Step>("cart");
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [pickupTime, setPickupTime] = useState("");
  const [notes, setNotes] = useState("");
  const [orderNumber, setOrderNumber] = useState("");

  const close = () => {
    closeCart();
    // small delay so panel slide-out finishes before resetting
    setTimeout(() => setStep("cart"), 300);
  };

  const placeOrder = (e: React.FormEvent) => {
    e.preventDefault();
    const num = `TF-${Math.floor(1000 + Math.random() * 9000)}`;
    setOrderNumber(num);
    setStep("confirmed");
    clear();
  };

  return (
    <>
      {/* Backdrop */}
      <div
        onClick={close}
        className={`fixed inset-0 z-[60] bg-charcoal/40 backdrop-blur-sm transition-opacity duration-300 ${
          isOpen ? "opacity-100 pointer-events-auto" : "opacity-0 pointer-events-none"
        }`}
        aria-hidden="true"
      />

      {/* Panel */}
      <aside
        role="dialog"
        aria-label="Your order"
        aria-modal="true"
        className={`fixed top-0 right-0 z-[70] h-full w-full sm:w-[440px] bg-flour shadow-2xl flex flex-col transition-transform duration-300 ${
          isOpen ? "translate-x-0" : "translate-x-full"
        }`}
      >
        <header className="flex items-center justify-between px-6 py-5 border-b border-charcoal/10">
          <div>
            <p className="text-[10px] uppercase tracking-[0.3em] text-crust font-semibold">
              {step === "confirmed" ? "Order Confirmed" : step === "details" ? "Pickup Details" : "Your Order"}
            </p>
            <h2 className="font-serif text-2xl mt-1">
              {step === "confirmed" ? "See you soon" : "Threefold Bakery"}
            </h2>
          </div>
          <button
            onClick={close}
            aria-label="Close cart"
            className="size-9 rounded-full hover:bg-charcoal/5 grid place-items-center text-xl"
          >
            ×
          </button>
        </header>

        {/* CART STEP */}
        {step === "cart" && (
          <>
            <div className="flex-1 overflow-y-auto px-6 py-4">
              {items.length === 0 ? (
                <div className="h-full grid place-items-center text-center">
                  <div className="py-16">
                    <p className="font-serif italic text-2xl text-stone mb-3">Your bag is empty</p>
                    <p className="text-sm text-stone max-w-[28ch] mx-auto">
                      Add pastries, breads or coffee from the menu to start a pickup order.
                    </p>
                  </div>
                </div>
              ) : (
                <ul className="divide-y divide-charcoal/5">
                  {items.map((item) => (
                    <li key={item.id} className="py-4 flex gap-4">
                      <div className="flex-1 min-w-0">
                        <p className="font-serif text-lg leading-tight mb-1 truncate">{item.name}</p>
                        <p className="text-sm text-crust font-medium">{formatPrice(item.price)}</p>
                        <div className="mt-3 inline-flex items-center border border-charcoal/15 rounded-full">
                          <button
                            onClick={() => setQuantity(item.id, item.quantity - 1)}
                            aria-label={`Decrease ${item.name}`}
                            className="size-8 grid place-items-center text-lg hover:text-crust"
                          >
                            −
                          </button>
                          <span className="w-8 text-center text-sm font-medium tabular-nums">
                            {item.quantity}
                          </span>
                          <button
                            onClick={() => setQuantity(item.id, item.quantity + 1)}
                            aria-label={`Increase ${item.name}`}
                            className="size-8 grid place-items-center text-lg hover:text-crust"
                          >
                            +
                          </button>
                        </div>
                      </div>
                      <div className="text-right shrink-0">
                        <p className="font-medium tabular-nums">
                          {formatPrice(item.price * item.quantity)}
                        </p>
                        <button
                          onClick={() => remove(item.id)}
                          className="text-[10px] uppercase tracking-wider text-stone hover:text-crust mt-2"
                        >
                          Remove
                        </button>
                      </div>
                    </li>
                  ))}
                </ul>
              )}
            </div>
            {items.length > 0 && (
              <footer className="border-t border-charcoal/10 px-6 py-5 space-y-4 bg-card">
                <div className="flex justify-between items-baseline">
                  <span className="text-[10px] uppercase tracking-[0.2em] text-stone font-bold">
                    Subtotal
                  </span>
                  <span className="font-serif text-2xl tabular-nums">
                    {formatPrice(subtotalCents)}
                  </span>
                </div>
                <p className="text-xs text-stone leading-relaxed">
                  Pickup orders are paid in store. Tax calculated at the counter.
                </p>
                <button
                  onClick={() => setStep("details")}
                  className="w-full bg-charcoal text-flour py-4 text-xs uppercase tracking-widest font-semibold hover:bg-crust transition-colors rounded-sm"
                >
                  Continue to Pickup Details
                </button>
              </footer>
            )}
          </>
        )}

        {/* DETAILS STEP */}
        {step === "details" && (
          <form onSubmit={placeOrder} className="flex-1 flex flex-col">
            <div className="flex-1 overflow-y-auto px-6 py-6 space-y-5">
              <Field label="Your name" required>
                <input
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className="w-full px-4 py-3 bg-card border border-charcoal/10 rounded-sm focus:outline-none focus:border-crust"
                />
              </Field>
              <Field label="Phone number" required>
                <input
                  required
                  type="tel"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  placeholder="(970) 555-0100"
                  className="w-full px-4 py-3 bg-card border border-charcoal/10 rounded-sm focus:outline-none focus:border-crust"
                />
              </Field>
              <Field label="Pickup time" required>
                <select
                  required
                  value={pickupTime}
                  onChange={(e) => setPickupTime(e.target.value)}
                  className="w-full px-4 py-3 bg-card border border-charcoal/10 rounded-sm focus:outline-none focus:border-crust"
                >
                  <option value="">Select a time…</option>
                  <option>As soon as ready (15–20 min)</option>
                  <option>In 30 minutes</option>
                  <option>In 1 hour</option>
                  <option>Tomorrow morning</option>
                </select>
              </Field>
              <Field label="Notes (optional)">
                <textarea
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                  rows={3}
                  placeholder="Allergies, requests, etc."
                  className="w-full px-4 py-3 bg-card border border-charcoal/10 rounded-sm focus:outline-none focus:border-crust resize-none"
                />
              </Field>

              <div className="bg-stone/5 rounded-lg p-4 mt-4">
                <p className="text-[10px] uppercase tracking-[0.2em] text-stone font-bold mb-3">
                  Order summary
                </p>
                <ul className="space-y-1.5 text-sm">
                  {items.map((i) => (
                    <li key={i.id} className="flex justify-between">
                      <span>
                        {i.quantity}× {i.name}
                      </span>
                      <span className="tabular-nums">{formatPrice(i.price * i.quantity)}</span>
                    </li>
                  ))}
                </ul>
                <div className="flex justify-between pt-3 mt-3 border-t border-charcoal/10 font-semibold">
                  <span>Subtotal</span>
                  <span className="tabular-nums">{formatPrice(subtotalCents)}</span>
                </div>
              </div>
            </div>
            <footer className="border-t border-charcoal/10 px-6 py-5 space-y-3 bg-card">
              <button
                type="submit"
                className="w-full bg-charcoal text-flour py-4 text-xs uppercase tracking-widest font-semibold hover:bg-crust transition-colors rounded-sm"
              >
                Place Pickup Order
              </button>
              <button
                type="button"
                onClick={() => setStep("cart")}
                className="w-full text-xs uppercase tracking-widest text-stone hover:text-crust"
              >
                ← Back to order
              </button>
            </footer>
          </form>
        )}

        {/* CONFIRMED STEP */}
        {step === "confirmed" && (
          <div className="flex-1 overflow-y-auto px-6 py-12 text-center">
            <div className="size-16 rounded-full bg-crust/10 grid place-items-center mx-auto mb-6">
              <span className="text-3xl text-crust">✓</span>
            </div>
            <p className="text-[10px] uppercase tracking-[0.3em] text-crust font-semibold mb-3">
              Order #{orderNumber}
            </p>
            <h3 className="font-serif text-3xl mb-4 leading-tight">
              Thanks, {name || "friend"}.
            </h3>
            <p className="text-stone max-w-[32ch] mx-auto mb-8 leading-relaxed">
              We've got your order. Please come to the counter at{" "}
              <span className="text-charcoal font-medium">{pickupTime || "your selected time"}</span>{" "}
              — we'll have it ready and pay in store.
            </p>
            <div className="bg-stone/5 rounded-lg p-5 text-left mb-8">
              <p className="text-[10px] uppercase tracking-[0.2em] text-stone font-bold mb-2">
                Pickup at
              </p>
              <p className="font-medium leading-relaxed">
                Threefold Bakery<br />
                100 N Main St #214<br />
                Breckenridge, CO 80424
              </p>
            </div>
            <div className="space-y-3">
              <a
                href={`tel:${BAKERY_PHONE}`}
                className="block w-full bg-charcoal text-flour py-4 text-xs uppercase tracking-widest font-semibold hover:bg-crust transition-colors rounded-sm"
              >
                Call the Bakery
              </a>
              <button
                onClick={close}
                className="w-full border border-charcoal/15 py-4 text-xs uppercase tracking-widest font-semibold hover:bg-charcoal hover:text-flour transition-colors rounded-sm"
              >
                Keep Browsing
              </button>
            </div>
            {notes && (
              <p className="text-xs text-stone italic mt-6">Note sent: "{notes}"</p>
            )}
          </div>
        )}
      </aside>
    </>
  );
}

function Field({
  label,
  required,
  children,
}: {
  label: string;
  required?: boolean;
  children: ReactNode;
}) {
  return (
    <label className="block">
      <span className="text-[10px] uppercase tracking-[0.2em] text-stone font-bold block mb-2">
        {label}
        {required && <span className="text-crust ml-1">*</span>}
      </span>
      {children}
    </label>
  );
}


