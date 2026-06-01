import { useCart } from "@/lib/cart";

export function CartButton({ className = "" }: { className?: string }) {
  const { count, openCart } = useCart();
  return (
    <button
      onClick={openCart}
      aria-label={`Open cart (${count} items)`}
      className={`relative inline-flex items-center gap-2 bg-charcoal text-flour px-5 md:px-6 py-2.5 text-xs uppercase tracking-widest font-semibold hover:bg-crust transition-colors rounded-sm ${className}`}
    >
      <BagIcon />
      <span className="hidden sm:inline">Order · {count}</span>
      <span className="sm:hidden">{count}</span>
    </button>
  );
}

function BagIcon() {
  return (
    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
      <path d="M6 7h12l-1 13H7L6 7Z" />
      <path d="M9 7a3 3 0 0 1 6 0" />
    </svg>
  );
}
