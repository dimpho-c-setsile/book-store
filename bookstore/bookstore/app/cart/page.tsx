"use client";
import { useCart } from "@/lib/store";
import Link from "next/link";
import { Minus, Plus, Trash2, ArrowLeft, ShoppingBag, Tag } from "lucide-react";
import { useState } from "react";

export default function CartPage() {
  const { cart, remove, update, total, count } = useCart();
  const [promo, setPromo] = useState("");
  const [promoApplied, setPromoApplied] = useState(false);
  const [ordered, setOrdered] = useState(false);

  const delivery = total > 40 ? 0 : 5;
  const discount = promoApplied ? total * 0.1 : 0;
  const finalTotal = total + delivery - discount;

  const applyPromo = () => {
    if (promo.toUpperCase() === "FOLIO10") {
      setPromoApplied(true);
    }
  };

  if (ordered) return (
    <div style={{ maxWidth: 600, margin: "0 auto", padding: "100px 32px", textAlign: "center" }}>
      <div style={{ fontSize: 64, marginBottom: 20 }}>📚</div>
      <h1 style={{ fontFamily: "'Playfair Display', serif", fontSize: 40, fontWeight: 700, marginBottom: 12 }}>Order Confirmed!</h1>
      <p style={{ color: "var(--slate)", marginBottom: 32, lineHeight: 1.7 }}>Your books are on their way. Thank you for reading with Folio.</p>
      <Link href="/" style={{ display: "inline-flex", alignItems: "center", gap: 8, padding: "14px 28px", background: "var(--ink)", color: "var(--cream)", borderRadius: 100, textDecoration: "none", fontWeight: 600 }}>
        Continue Shopping
      </Link>
    </div>
  );

  if (cart.length === 0) return (
    <div style={{ maxWidth: 600, margin: "0 auto", padding: "100px 32px", textAlign: "center" }}>
      <ShoppingBag size={48} color="var(--slate)" style={{ marginBottom: 16 }} />
      <h1 style={{ fontFamily: "'Playfair Display', serif", fontSize: 36, fontWeight: 700, marginBottom: 12 }}>Your cart is empty</h1>
      <p style={{ color: "var(--slate)", marginBottom: 28 }}>Find your next great read in our catalog.</p>
      <Link href="/store" style={{ display: "inline-flex", alignItems: "center", gap: 8, padding: "14px 28px", background: "var(--ink)", color: "var(--cream)", borderRadius: 100, textDecoration: "none", fontWeight: 600 }}>
        Browse Books
      </Link>
    </div>
  );

  return (
    <div style={{ maxWidth: 1280, margin: "0 auto", padding: "40px 32px" }}>
      <Link href="/store" style={{ display: "inline-flex", alignItems: "center", gap: 6, color: "var(--slate)", textDecoration: "none", fontSize: 13, marginBottom: 40 }}>
        <ArrowLeft size={14} /> Continue shopping
      </Link>

      <div style={{ display: "flex", alignItems: "baseline", justifyContent: "space-between", marginBottom: 40 }}>
        <h1 style={{ fontFamily: "'Playfair Display', serif", fontSize: 48, fontWeight: 900 }}>Your Cart</h1>
        <span style={{ fontFamily: "'DM Mono', monospace", fontSize: 13, color: "var(--slate)" }}>{count} ITEM{count !== 1 ? "S" : ""}</span>
      </div>

      <div style={{ display: "grid", gridTemplateColumns: "1fr 360px", gap: 48, alignItems: "start" }}>
        {/* Items */}
        <div>
          {/* Header */}
          <div style={{ display: "grid", gridTemplateColumns: "1fr 120px 120px 40px", gap: 16, padding: "0 0 12px", borderBottom: "1px solid var(--border)", fontFamily: "'DM Mono', monospace", fontSize: 10, letterSpacing: "0.12em", color: "var(--slate)" }}>
            <span>ITEM</span><span style={{ textAlign: "center" }}>QUANTITY</span><span style={{ textAlign: "right" }}>PRICE</span><span />
          </div>

          {cart.map(item => (
            <div key={item.id} style={{ display: "grid", gridTemplateColumns: "1fr 120px 120px 40px", gap: 16, padding: "24px 0", borderBottom: "1px solid var(--border)", alignItems: "center" }}>
              {/* Book info */}
              <div style={{ display: "flex", gap: 16, alignItems: "center" }}>
                <div style={{ background: item.cover, borderRadius: 8, width: 56, height: 72, flexShrink: 0, display: "flex", alignItems: "flex-end", padding: 8 }}>
                  <div style={{ fontFamily: "'Playfair Display', serif", color: "rgba(255,255,255,0.85)", fontSize: 8, lineHeight: 1.3, fontWeight: 700 }}>{item.title}</div>
                </div>
                <div>
                  <div style={{ fontWeight: 600, fontSize: 15, marginBottom: 2, fontFamily: "'Playfair Display', serif" }}>{item.title}</div>
                  <div style={{ fontSize: 12, color: "var(--slate)" }}>{item.author}</div>
                  <div style={{ fontSize: 10, color: "var(--slate)", fontFamily: "'DM Mono', monospace", marginTop: 4 }}>{item.category}</div>
                </div>
              </div>

              {/* Qty */}
              <div style={{ display: "flex", alignItems: "center", justifyContent: "center", gap: 8 }}>
                <button onClick={() => update(item.id, item.quantity - 1)} style={{ width: 28, height: 28, border: "1px solid var(--border)", borderRadius: "50%", background: "white", cursor: "pointer", display: "flex", alignItems: "center", justifyContent: "center" }}>
                  <Minus size={12} />
                </button>
                <span style={{ fontWeight: 700, fontSize: 15, minWidth: 20, textAlign: "center", fontFamily: "'DM Mono', monospace" }}>{String(item.quantity).padStart(2, "0")}</span>
                <button onClick={() => update(item.id, item.quantity + 1)} style={{ width: 28, height: 28, border: "1px solid var(--border)", borderRadius: "50%", background: "white", cursor: "pointer", display: "flex", alignItems: "center", justifyContent: "center" }}>
                  <Plus size={12} />
                </button>
              </div>

              {/* Price */}
              <div style={{ textAlign: "right", fontWeight: 700, fontSize: 16, fontFamily: "'Playfair Display', serif" }}>
                ${(item.price * item.quantity).toFixed(2)}
              </div>

              {/* Remove */}
              <button onClick={() => remove(item.id)} style={{ display: "flex", alignItems: "center", justifyContent: "center", width: 32, height: 32, border: "none", background: "none", cursor: "pointer", color: "var(--slate)", borderRadius: "50%", transition: "color 0.2s, background 0.2s" }}
                onMouseEnter={e => { (e.currentTarget as HTMLElement).style.color = "var(--rust)"; (e.currentTarget as HTMLElement).style.background = "#fee2e2"; }}
                onMouseLeave={e => { (e.currentTarget as HTMLElement).style.color = "var(--slate)"; (e.currentTarget as HTMLElement).style.background = "none"; }}
              >
                <Trash2 size={15} />
              </button>
            </div>
          ))}
        </div>

        {/* Summary */}
        <div style={{ background: "white", borderRadius: 16, padding: 28, border: "1px solid var(--border)", position: "sticky", top: 100 }}>
          <h2 style={{ fontFamily: "'Playfair Display', serif", fontSize: 24, fontWeight: 700, marginBottom: 24 }}>Summary</h2>

          {[
            { label: "Subtotal", value: `$${total.toFixed(2)}` },
            { label: "Est. Delivery", value: delivery === 0 ? "Free" : `$${delivery.toFixed(2)}`, color: delivery === 0 ? "var(--moss)" : undefined },
            ...(discount > 0 ? [{ label: "Discount (FOLIO10)", value: `-$${discount.toFixed(2)}`, color: "var(--moss)" }] : []),
          ].map(row => (
            <div key={row.label} style={{ display: "flex", justifyContent: "space-between", marginBottom: 12, fontSize: 14 }}>
              <span style={{ color: "var(--slate)" }}>{row.label}</span>
              <span style={{ fontWeight: 600, color: row.color || "var(--ink)" }}>{row.value}</span>
            </div>
          ))}

          <div style={{ borderTop: "1px solid var(--border)", paddingTop: 16, marginTop: 16, display: "flex", justifyContent: "space-between" }}>
            <span style={{ fontWeight: 700, fontSize: 16 }}>Total</span>
            <span style={{ fontFamily: "'Playfair Display', serif", fontSize: 24, fontWeight: 700 }}>${finalTotal.toFixed(2)}</span>
          </div>

          {/* Promo */}
          <div style={{ margin: "20px 0", display: "flex", gap: 0 }}>
            <input value={promo} onChange={e => setPromo(e.target.value)} placeholder="Promo code" style={{ flex: 1, padding: "10px 14px", border: "1px solid var(--border)", borderRight: "none", borderRadius: "8px 0 0 8px", fontSize: 13, outline: "none" }} />
            <button onClick={applyPromo} style={{ padding: "10px 16px", background: "var(--ink)", color: "var(--cream)", border: "none", borderRadius: "0 8px 8px 0", fontSize: 12, fontWeight: 700, cursor: "pointer", fontFamily: "'DM Mono', monospace", letterSpacing: "0.05em" }}>
              APPLY
            </button>
          </div>
          {promoApplied && <div style={{ fontSize: 12, color: "var(--moss)", marginBottom: 16, display: "flex", alignItems: "center", gap: 4 }}><Tag size={12} /> 10% discount applied!</div>}
          {total < 40 && <div style={{ fontSize: 12, color: "var(--slate)", marginBottom: 16 }}>Add ${(40 - total).toFixed(2)} more for free shipping</div>}

          <button onClick={() => setOrdered(true)} style={{ width: "100%", padding: "16px", background: "var(--ink)", color: "var(--cream)", border: "none", borderRadius: 100, fontWeight: 700, fontSize: 15, cursor: "pointer", transition: "opacity 0.2s" }}
            onMouseEnter={e => (e.currentTarget.style.opacity = "0.85")}
            onMouseLeave={e => (e.currentTarget.style.opacity = "1")}
          >
            Checkout
          </button>
        </div>
      </div>
    </div>
  );
}
