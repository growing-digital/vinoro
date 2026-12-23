
import React from "react";
import { Link } from "react-router-dom";
import {
  ArrowLeft,
  ArrowRight,
  Minus,
  Plus,
  Trash2,
  ShoppingBag,
  Gift,
  MessageCircle
} from "lucide-react";

import { useCart } from "../context/CartContext";

const formatPrice = (price) =>
  "₹" + price.toLocaleString("en-IN");

export default function Bag() {
  const {
    cart,
    updateQuantity,
    removeFromCart,
    subtotal,
    cartCount
  } = useCart();

  const delivery = subtotal >= 2999 || subtotal === 0 ? 0 : 99;
  const total = subtotal + delivery;

  // SEND ORDER DETAILS TO WHATSAPP
  const handleCheckout = () => {
    if (!cart.length) {
      alert("Your bag is empty. Please add a hamper first.");
      return;
    }

    const productDetails = cart.map((item, index) => `
${index + 1}. ${item.name}
   Price: ${formatPrice(item.price)}
   Quantity: ${item.quantity}
   Total: ${formatPrice(item.price * item.quantity)}
`).join("\n");

    const whatsappMessage = `
Hello Vinoro Hampers! 🌿

I would like to place an order.

🎁 *MY ORDER DETAILS*

${productDetails}

━━━━━━━━━━━━━━━━━━

📦 *ORDER SUMMARY*

Total Items: ${cartCount}
Subtotal: ${formatPrice(subtotal)}
Delivery: ${delivery === 0 ? "FREE" : formatPrice(delivery)}

*FINAL TOTAL: ${formatPrice(total)}*

━━━━━━━━━━━━━━━━━━

Please confirm the availability of these hampers and share the next steps to complete my order.

Thank you!
    `.trim();

    const whatsappNumber = "919790578153";

    const whatsappURL =
      `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(whatsappMessage)}`;

    window.open(
      whatsappURL,
      "_blank",
      "noopener,noreferrer"
    );
  };

  return (
    <div className="bag-page">

      <div className="bag-topbar">
        ✳ THOUGHTFUL GIFTING, BEAUTIFULLY CURATED
      </div>

      <header className="bag-navbar">

        <Link to="/" className="logo">
          <img
            src={`${import.meta.env.BASE_URL}images/vinoro-logo.webp`}
            alt="Vinoro Hampers"
            className="vinoro-logo"
          />
        </Link>

        <Link to="/" className="bag-back">
          <ArrowLeft size={15} />
          Continue shopping
        </Link>

      </header>

      <main className="bag-main">

       <div className="bag-heading">
  <p className="eyebrow">YOUR VINORO SELECTION</p>
  <h1>Your gifting <em>bag.</em></h1>
  <p>Every thoughtful pick, gathered in one place.</p>
</div>

<div className="minimum-order-notice bag-minimum-notice">
  <strong>Minimum 10 hampers</strong>
</div>
        {cart.length === 0 ? (

          <div className="empty-bag">

            <div className="empty-bag-icon">
              <ShoppingBag size={35} />
            </div>

            <h2>
              Your bag is waiting for something lovely.
            </h2>

            <p>
              It looks like you haven't added any thoughtful
              gifts yet. Let's find something special.
            </p>

            <Link to="/" className="btn btn-dark">
              Explore hampers
              <ArrowRight size={15} />
            </Link>

          </div>

        ) : (

          <div className="bag-layout">

            {/* CART PRODUCTS */}

            <section className="bag-items">

              <div className="bag-items-heading">
                <h2>Your selections</h2>
                <span>{cartCount} items</span>
              </div>

              {cart.map(item => (

                <article className="bag-item" key={item.id}>

                  <div className="bag-item-image">
                    {item.image ? (
                      <img
                        src={item.image}
                        alt={item.name}
                      />
                    ) : (
                      <Gift size={30} />
                    )}
                  </div>

                  <div className="bag-item-details">

                    <span className="eyebrow">
                      {item.category || "CUSTOM HAMPER"}
                    </span>

                    <h3>{item.name}</h3>

                    <p>
                      Thoughtfully curated, beautifully presented.
                    </p>

                    <div className="bag-quantity">

                      <button
                        onClick={() =>
                          updateQuantity(item.id, item.quantity - 1)
                        }
                        disabled={item.quantity <= 1}
                        aria-label="Decrease quantity"
                      >
                        <Minus size={14} />
                      </button>

                      <span>{item.quantity}</span>

                      <button
                        onClick={() =>
                          updateQuantity(item.id, item.quantity + 1)
                        }
                        aria-label="Increase quantity"
                      >
                        <Plus size={14} />
                      </button>

                    </div>

                  </div>

                  <div className="bag-item-price">

                    <b>
                      {formatPrice(item.price * item.quantity)}
                    </b>

                    <button
                      className="bag-remove"
                      onClick={() => removeFromCart(item.id)}
                      aria-label={`Remove ${item.name}`}
                    >
                      <Trash2 size={15} />
                      Remove
                    </button>

                  </div>

                </article>

              ))}

              <Link to="/" className="bag-continue">
                <ArrowLeft size={15} />
                Continue exploring hampers
              </Link>

            </section>

            {/* ORDER SUMMARY */}

            <aside className="bag-summary">

              <span className="eyebrow">
                YOUR ORDER SUMMARY
              </span>

              <h2>
                A little joy,<br />
                <em>on its way.</em>
              </h2>

              <div className="bag-summary-row">
                <span>Subtotal ({cartCount} items)</span>
                <b>{formatPrice(subtotal)}</b>
              </div>

              <div className="bag-summary-row">
                <span>Delivery</span>
                <b>
                  {delivery === 0
                    ? "FREE"
                    : formatPrice(delivery)}
                </b>
              </div>

              <p className="bag-delivery-note">
                {subtotal >= 2999
                  ? "Your order qualifies for free delivery."
                  : `Add ${formatPrice(2999 - subtotal)} more for free delivery.`}
              </p>

              <div className="bag-total">
                <span>Total</span>
                <b>{formatPrice(total)}</b>
              </div>

              {/* WHATSAPP CHECKOUT */}

              <button
                className="btn btn-dark bag-checkout"
                onClick={handleCheckout}
              >
                <MessageCircle size={18} />
                Proceed to WhatsApp
                <ArrowRight size={15} />
              </button>

              <div className="bag-trust">
                <Gift size={17} />
                <span>
                  Every gift packed with thought and care.
                </span>
              </div>

            </aside>

          </div>

        )}

      </main>

      <footer className="bag-footer">
        <span>© 2026 Vinoro Hampers.</span>
        <span>MADE WITH INTENTION · MADE WITH LOVE</span>
      </footer>

    </div>
  );
}
