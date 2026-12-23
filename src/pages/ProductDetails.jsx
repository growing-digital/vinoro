
import React, { useState, useEffect } from "react";

import {
  ArrowLeft,
  ArrowRight,
  ShoppingBag,
  Plus,
  Minus,
  Check,
  Leaf,
  Gift,
  Heart,
  Package,
  Sparkles,
  MessageCircle
} from "lucide-react";

import { useNavigate, useParams } from "react-router-dom";
import { useCart } from "../context/CartContext";

import "../App.css";

const customizationNote =
  "This hamper can be fully customised. Products, packaging, and branding can be adjusted to suit your occasion and recipient.";

const products = [
  {
    id: 1,
    name: "The Little Joy Box",
    price: 599,
    category: "Gifting Collection",
    tagline: "Small gift. Big feeling.",
    image: "/images/hamper-01.jpg",
    contents: [
      "Millet Laddoo",
      "Seed Pen",
      "Scented Candle",
      "Personalised Handwritten Card"
    ],
    packaging: [
      "Small Bamboo Basket",
      "Net Covering",
      "Ribbon",
      "Personalised Name Card"
    ],
    occasions: [
      "Festive Tokens",
      "Thank-you Gifts",
      "Patient Gifts",
      "Individual Gifting"
    ]
  },
  {
    id: 2,
    name: "The Wellness Whisper",
    price: 799,
    category: "Gifting Collection",
    tagline: "Because wellbeing is the greatest gift.",
    image: "/images/hamper-02.jpg",
    contents: [
      "Nutri 70 Protein Mix",
      "Pearl Base Whitening Face Wash",
      "Beetroot Lip Balm",
      "Neem Comb",
      "Personalised Handwritten Card"
    ],
    packaging: [
      "Basket",
      "Net Covering",
      "Ribbon",
      "Personalised Name Tag"
    ],
    occasions: [
      "Patient Gifting",
      "Gyms",
      "Wellness Coaches",
      "Nutritionists",
      "Self-care Gifting"
    ]
  },
  {
    id: 3,
    name: "The Sweet Soul",
    price: 999,
    category: "Gifting Collection",
    tagline: "Tamil Nadu's sweetest stories — gifted.",
    image: "/images/hamper-03.jpg",
    contents: [
      "Millet Laddoo",
      "Dates Chocolate / Brownie",
      "Nutri 70 Protein Mix",
      "Pure Honey",
      "Personalised Handwritten Card"
    ],
    packaging: [
      "Basket",
      "Net Covering",
      "Ribbon",
      "Personalised Name Tag"
    ],
    occasions: [
      "Festive Gifting",
      "Client Appreciation",
      "Wedding Return Gifts",
      "Diwali Gifting"
    ]
  },
  {
    id: 4,
    name: "The Desk Darling",
    price: 1499,
    category: "Gifting Collection",
    tagline: "For the one who builds empires from their desk.",
    image: "/images/hamper-04.jpg",
    contents: [
      "Bamboo Diary",
      "Bamboo Pen",
      "Calendar Pen Stand",
      "Bamboo Key Chain",
      "Scented Candle",
      "Personalised Handwritten Card"
    ],
    packaging: [
      "Kraft Box",
      "Jute Ribbon",
      "Personalised Name Tag"
    ],
    occasions: [
      "Corporate Gifting",
      "Work Anniversaries",
      "Employee Onboarding",
      "Teachers' Day"
    ]
  },
  {
    id: 5,
    name: "The Glow Ritual",
    price: 1999,
    category: "Gifting Collection",
    tagline: "Her everyday ritual, beautifully elevated.",
    image: "/images/hamper-05.jpg",
    contents: [
      "Pearl Base Whitening Face Wash",
      "Face Mist",
      "Kumkumadi Cream",
      "Beetroot Lip Balm",
      "Bamboo Comb",
      "Bamboo Hand Towel",
      "Terracotta Foot Scrubber",
      "Pure Honey",
      "Personalised Handwritten Card"
    ],
    packaging: [
      "Basket",
      "Net Covering",
      "Ribbon",
      "Personalised Name Tag"
    ],
    occasions: [
      "Women's Day",
      "Bridal Gifting",
      "Women Entrepreneur Appreciation",
      "Spa Clients"
    ]
  },
  {
    id: 6,
    name: "The Nature Lover",
    price: 2499,
    category: "Gifting Collection",
    tagline: "For the one who chooses to live intentionally.",
    image: "/images/hamper-06.jpg",
    contents: [
      "Bamboo Water Bottle / Bamboo Coffee Mug",
      "Bamboo Hand Towel",
      "Scented Candle",
      "Pure Honey",
      "Nutri 70 Protein Mix",
      "Seed Pen",
      "Plantable Planner",
      "Terracotta Foot Scrubber",
      "Personalised Handwritten Card"
    ],
    packaging: [
      "Basket",
      "Jute Ribbon",
      "Personalised Name Tag"
    ],
    occasions: [
      "Corporate Gifting",
      "Hotel VIP Gifting",
      "Event Return Gifts",
      "Eco-conscious Clients"
    ]
  },
  {
    id: 7,
    name: "The Royal Tamil",
    price: 2999,
    category: "Gifting Collection",
    tagline: "Tamil Nadu's soul — curated for the ones who matter most.",
    image: "/images/hamper-07.jpg",
    contents: [
      "Millet Laddoo",
      "Nutri 70 Protein Mix",
      "Dates Chocolate",
      "Pure Honey",
      "Premium Cashews",
      "Bamboo Water Bottle / Bamboo Coffee Mug",
      "Bamboo Hand Towel",
      "Terracotta Foot Scrubber",
      "Scented Candle",
      "Personalised Handwritten Card"
    ],
    packaging: [
      "Basket",
      "Jute Ribbon",
      "Personalised Name Tag"
    ],
    occasions: [
      "Conference Delegates",
      "Premium Corporate Gifting",
      "VIP Clients",
      "NRI Gifting"
    ]
  },
  {
    id: 8,
    name: "The Vinoro Signature",
    price: 3999,
    category: "Gifting Collection",
    tagline: "When ordinary is simply not an option.",
    series: "ELITE LUXURY",
    image: "/images/hamper-08.jpg",
    contents: [
      "Premium Cashews",
      "Premium Almonds",
      "Premium Pistachios",
      "Raisins",
      "Millet Laddoo",
      "Nutri 70 Protein Mix",
      "Kumkumadi Cream",
      "Face Mist (Ready to Go Kit)",
      "Pearl Base Whitening Face Wash",
      "Beetroot Lip Balm",
      "Bamboo Water Bottle / Bamboo Coffee Mug",
      "Bamboo Hand Towel",
      "Scented Candle",
      "Terracotta Foot Scrubber",
      "Cork Diary",
      "Seed Pen",
      "Personalised Handwritten Card"
    ],
    packaging: [
      "Premium Basket",
      "Jute Ribbon",
      "Personalised Name Tag"
    ],
    occasions: [
      "Bespoke VIP Gifting",
      "Luxury Corporate Gifting",
      "Top Client Appreciation",
      "Wedding VIP Gifts"
    ]
  },
  {
    id: 9,
    name: "The Nourish Box",
    price: 2199,
    category: "Mumma Collection",
    series: "MUMMA COLLECTION",
    tagline: "For the mother who gives everything — this is for her.",
    image: "/images/hamper-09.jpg",
    contents: [
      "3-in-1 Nursing Cover",
      "Nutri 70 Protein Mix",
      "Pure Honey",
      "Millet Laddoo",
      "Bamboo Hand Towel",
      "Scented Candle",
      "Terracotta Foot Scrubber",
      "Personalised Handwritten Card"
    ],
    packaging: [
      "Basket",
      "Net Covering",
      "Ribbon",
      "Personalised Name Tag"
    ],
    occasions: [
      "Baby Shower",
      "Women's Wellness",
      "New Mother Gifting"
    ]
  },
  {
    id: 10,
    name: "Mom's Edition",
    price: 3999,
    category: "Mumma Collection",
    series: "MUMMA COLLECTION",
    tagline: "The most complete gift a new mother could ever receive.",
    image: "/images/hamper-10.jpg",
    contents: [
      "3-in-1 Nursing Cover",
      "Nutri 70 Protein Mix",
      "Pure Honey",
      "Millet Laddoo",
      "Premium Cashews",
      "Premium Almonds",
      "Premium Pistachios",
      "Raisins",
      "Bamboo Hand Towel",
      "Scented Candle",
      "Cork Diary",
      "Seed Pen",
      "Terracotta Foot Scrubber",
      "Massage Comb",
      "Personalised Handwritten Card"
    ],
    packaging: [
      "Premium Basket",
      "Jute Ribbon",
      "Personalised Name Tag"
    ],
    occasions: [
      "Baby Shower",
      "New Mother Premium Gifting"
    ]
  },
  {
    id: 11,
    name: "The Gentleman's Wellness Kit",
    price: 1999,
    category: "Mumma Collection",
    series: "MUMMA COLLECTION",
    tagline: "Crafted for the man who takes care of himself.",
    image: "/images/hamper-11.jpg",
    contents: [
      "Aloe with Vitamin E Bead Shower Gel",
      "Bamboo Beard Comb",
      "Bamboo Pocket Comb",
      "Bamboo Razor",
      "Bamboo Cotton Buds",
      "Bamboo Toothbrush",
      "Bamboo Hand Towel",
      "Massage Comb",
      "Terracotta Foot Scrubber",
      "Personalised Handwritten Card"
    ],
    packaging: [
      "Cotton Canvas Pouch with Zipper",
      "Personalised Name Tag"
    ],
    occasions: [
      "Men's Gifting",
      "Father's Day",
      "Corporate Male Employee Gifting",
      "Groomsmen Gifts",
      "Birthdays"
    ]
  },
  {
    id: 12,
    name: "The Her Wellness Kit",
    price: 1999,
    category: "Mumma Collection",
    series: "MUMMA COLLECTION",
    tagline: "Everything she needs, beautifully packaged.",
    image: "/images/hamper-12.jpg",
    contents: [
      "Pearl Base Whitening Face Wash",
      "Face Mist",
      "Kumkumadi Cream",
      "Beetroot Lip Balm",
      "Bamboo Comb",
      "Bamboo Cotton Buds",
      "Bamboo Toothbrush",
      "Bamboo Hand Towel",
      "Massage Comb",
      "Terracotta Foot Scrubber",
      "Personalised Handwritten Card"
    ],
    packaging: [
      "Cotton Canvas Pouch with Zipper",
      "Personalised Name Tag"
    ],
    occasions: [
      "Women's Day",
      "Self-care Gifting",
      "Bridesmaid Gifts",
      "Corporate Women Employee Gifting",
      "Birthdays"
    ]
  }
];

const formatPrice = (price) =>
  `₹${price.toLocaleString("en-IN")}`;

function ProductDetails() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { addToCart } = useCart();
  useEffect(() => {
  window.scrollTo({
    top: 0,
    left: 0,
    behavior: "instant"
  });
}, [id]);

  const [quantity, setQuantity] = useState(1);
  const [added, setAdded] = useState(false);

  const product = products.find(
    (item) => String(item.id) === id
  );

  if (!product) {
    return (
      <main className="product-not-found">
        <Gift size={42} strokeWidth={1.2} />

        <h1>Hamper not found</h1>

        <p>
          We couldn't find the hamper you're looking for.
        </p>

        <button
          className="product-back-button"
          onClick={() => navigate("/")}
        >
          <ArrowLeft size={17} />
          Back to Collection
        </button>
      </main>
    );
  }

  const handleAddToBag = () => {
    const cartProduct = {
      id: product.id,
      name: product.name,
      price: product.price,
      image: product.image,
      category: product.category,
      tagline: product.tagline
    };

    for (let i = 0; i < quantity; i++) {
      addToCart(cartProduct);
    }

    setAdded(true);

    setTimeout(() => {
      setAdded(false);
    }, 2500);
  };

  
const handleWhatsApp = () => {
  const message = `
Hello Vinoro Hampers! 🌿

I would like to customise this hamper.

🎁 *Hamper Details*
Name: ${product.name}
Price: ₹${product.price.toLocaleString("en-IN")}
Quantity: ${quantity}

✨ *Current Products Included*
${product.contents.map((item, index) => `${index + 1}. ${item}`).join("\n")}

📦 *Current Packaging*
${product.packaging.map((item) => `• ${item}`).join("\n")}

🎉 *Ideal For*
${product.occasions.map((item) => `• ${item}`).join("\n")}

I would like to discuss customisation options.

Please share the available choices and pricing.

Thank you!
  `.trim();

  const whatsappURL = `https://wa.me/919790578153?text=${encodeURIComponent(message)}`;

  window.open(
    whatsappURL,
    "_blank",
    "noopener,noreferrer"
  );
};

  const currentIndex = products.findIndex(
    (item) => item.id === product.id
  );

  const previousProduct =
    products[(currentIndex - 1 + products.length) % products.length];

  const nextProduct =
    products[(currentIndex + 1) % products.length];

  return (
    <main className="product-details-page">

      {/* NAVIGATION */}

      <nav className="product-details-nav">
        <button
          className="product-back-link"
          onClick={() => navigate(-1)}
        >
          <ArrowLeft size={17} />
          <span>Back</span>
        </button>

        <button
          className="product-details-brand"
          onClick={() => navigate("/")}
        >
          VINORO
          <span>HAMPERS</span>
        </button>

        <button
          className="product-bag-link"
          onClick={() => navigate("/bag")}
        >
          <ShoppingBag size={19} />
          <span>My Bag</span>
        </button>
      </nav>

      {/* BREADCRUMB */}

      <div className="product-breadcrumb">
        <button onClick={() => navigate("/")}>
          Home
        </button>

        <span>/</span>

        <span>{product.category}</span>

        <span>/</span>

        <strong>{product.name}</strong>
      </div>

      {/* MUMMA COLLECTION INTRO */}

      {product.category === "Mumma Collection" && (
        <section className="mumma-detail-intro">
          <span>GENTLE CARE, THOUGHTFULLY CURATED</span>

          <h2>The Mumma Collection</h2>

          <h3>
            Everyone gifts the baby. Vinoro gifts the mother.
          </h3>

          <p>
            The Mumma Collection is curated for the woman who
            just did the most extraordinary thing a human
            being can do — bring a life into the world.
            Every item is chosen for her nourishment, her
            comfort, and her healing. Because she deserves
            to know she is seen.
          </p>
        </section>
      )}

      {/* PRODUCT MAIN */}

      <section className="product-details-main">

        <div className="product-details-image-wrap">

          <div className="product-details-image">
            <img
              src={product.image}
              alt={product.name}
              onError={(event) => {
                event.currentTarget.style.opacity = "0";
              }}
            />
          </div>

          <div className="product-image-caption">
            <Leaf size={15} />
            Thoughtfully curated. Beautifully gifted.
          </div>

        </div>

        <div className="product-details-info">

          <div className="product-details-eyebrow">
            <span>{product.series || "THE VINORO COLLECTION"}</span>
          </div>

          <h1>{product.name}</h1>

          <p className="product-details-tagline">
            {product.tagline}
          </p>

          <div className="product-details-price">
            {formatPrice(product.price)}
          </div>

          <p className="product-details-description">
            A thoughtfully curated gift, bringing together
            meaningful products and beautiful presentation
            to make every occasion special.
          </p>

          <div className="product-details-divider" />

          <p className="product-details-description">
  {product.description}
</p>
<div className="minimum-order-notice">
  <strong>Minimum 10 hampers</strong>
</div>

          {/* QUANTITY */}

          <div className="product-quantity-area">

            <span>Quantity</span>

            <div className="product-quantity-control">

              <button
                onClick={() =>
                  setQuantity((current) =>
                    Math.max(1, current - 1)
                  )
                }
                disabled={quantity <= 1}
                aria-label="Decrease quantity"
              >
                <Minus size={15} />
              </button>

              <span>{quantity}</span>

              <button
                onClick={() =>
                  setQuantity((current) =>
                    Math.min(99, current + 1)
                  )
                }
                disabled={quantity >= 99}
                aria-label="Increase quantity"
              >
                <Plus size={15} />
              </button>

            </div>

          </div>

          {/* ACTIONS */}

          <div className="product-details-actions">

            <button
              className="product-add-button"
              onClick={handleAddToBag}
            >
              {added ? (
                <>
                  <Check size={18} />
                  Added to Bag
                </>
              ) : (
                <>
                  <ShoppingBag size={18} />
                  Add to Bag
                  <span>
                    · {formatPrice(product.price * quantity)}
                  </span>
                </>
              )}
            </button>

            <button
              className="product-whatsapp-button"
              onClick={handleWhatsApp}
            >
              <MessageCircle size={18} />
              Enquire on WhatsApp
            </button>

          </div>

          {added && (
            <p className="product-added-message">
              <Check size={15} />
              {quantity} {quantity === 1 ? "item" : "items"} added
              successfully to your bag.
              <button onClick={() => navigate("/bag")}>
                View Bag
              </button>
            </p>
          )}

          <div className="product-details-benefits">

            <div>
              <Leaf size={19} />
              <span>Thoughtfully Sourced</span>
            </div>

            <div>
              <Gift size={19} />
              <span>Personalised Gifting</span>
            </div>

            <div>
              <Heart size={19} />
              <span>Made with Care</span>
            </div>

          </div>

          <div className="product-details-note">
            <Sparkles size={18} />

            <p>
              Every hamper is curated with care and can be
              personalised to suit your occasion.
            </p>
          </div>

        </div>

      </section>

      {/* PRODUCT INFORMATION */}

      <section className="product-information">

        <div className="product-information-heading">
          <span>THE DETAILS</span>

          <h2>Inside the Hamper</h2>

          <p>
            Every little detail is thoughtfully selected
            to make this gift memorable.
          </p>
        </div>

        <div className="product-information-grid">

          {/* WHAT'S INSIDE */}

          <div className="product-information-card">

            <div className="product-info-icon">
              <Gift size={21} />
            </div>

            <span className="product-info-label">
              01 — WHAT'S INSIDE
            </span>

            <h3>Curated With Care</h3>

            <ul>
              {product.contents.map((item, index) => (
                <li key={index}>
                  <Check size={15} />
                  {item}
                </li>
              ))}
            </ul>

            <div className="product-info-count">
              {product.contents.length} thoughtfully selected items
            </div>

          </div>

          {/* PACKAGING */}

          <div className="product-information-card">

            <div className="product-info-icon">
              <Package size={21} />
            </div>

            <span className="product-info-label">
              02 — PRESENTATION
            </span>

            <h3>Beautifully Packaged</h3>

            <ul>
              {product.packaging.map((item, index) => (
                <li key={index}>
                  <Check size={15} />
                  {item}
                </li>
              ))}
            </ul>

          </div>

          {/* IDEAL FOR */}

          <div className="product-information-card">

            <div className="product-info-icon">
              <Heart size={21} />
            </div>

            <span className="product-info-label">
              03 — PERFECT FOR
            </span>

            <h3>Made for Meaningful Moments</h3>

            <ul>
              {product.occasions.map((item, index) => (
                <li key={index}>
                  <Check size={15} />
                  {item}
                </li>
              ))}
            </ul>

          </div>

        </div>

      </section>

      {/* CUSTOMISATION */}

      <section className="product-customisation">

        <div className="product-customisation-icon">
          <Sparkles size={25} />
        </div>

        <div className="product-customisation-content">

          <span>MAKE IT PERSONAL</span>

          <h2>Your Gift, Your Way.</h2>

          <p>{customizationNote}</p>

          <button onClick={handleWhatsApp}>
            Customise This Hamper
            <ArrowRight size={17} />
          </button>

          <small>
            Orders of 10 hampers and above qualify for
            product customisation, logo branding, and
            volume pricing.
          </small>

        </div>

      </section>

      {/* OTHER PRODUCTS */}

      <section className="product-navigation-section">

        <div className="product-navigation-heading">
          <span>EXPLORE MORE</span>
          <h2>More to Make Them Smile</h2>
        </div>

        <div className="product-navigation-cards">

          <button
            className="product-navigation-card"
            onClick={() => {
              setQuantity(1);
              navigate(`/product/${previousProduct.id}`);
              window.scrollTo({ top: 0, behavior: "smooth" });
            }}
          >
            <ArrowLeft size={17} />

            <span>PREVIOUS HAMPER</span>

            <strong>{previousProduct.name}</strong>
          </button>

          <button
            className="product-navigation-card next"
            onClick={() => {
              setQuantity(1);
              navigate(`/product/${nextProduct.id}`);
              window.scrollTo({ top: 0, behavior: "smooth" });
            }}
          >
            <span>NEXT HAMPER</span>

            <strong>{nextProduct.name}</strong>

            <ArrowRight size={17} />
          </button>

        </div>

      </section>

      {/* FOOTER */}

      <footer className="product-details-footer">

        <button
          className="product-footer-logo"
          onClick={() => navigate("/")}
        >
          VINORO
          <span>HAMPERS</span>
        </button>

        <p>
          Thoughtful gifts. Meaningful moments.
        </p>

        <span>
          © {new Date().getFullYear()} Vinoro Hampers.
          All rights reserved.
        </span>

      </footer>

    </main>
  );
}

export default ProductDetails;
