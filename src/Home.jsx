
import React, { useState } from "react";
import {
  Menu,
  X,
  Gift,
  ShoppingBag,
  ArrowRight,
  ArrowUpRight,
  MessageCircle,
  Plus,
  Check,
  Heart,
  Leaf,
  Sparkles,
  Instagram,
  Mail,
  Phone
} from "lucide-react";
import { FaWhatsapp } from "react-icons/fa";
import { useNavigate } from "react-router-dom";
import { useCart } from "./context/CartContext";
import emailjs from "@emailjs/browser";
import "./App.css";

const images = [
  "/images/hamper-01.jpg",
  "/images/hamper-02.jpg",
  "/images/hamper-03.jpg",
  "/images/hamper-04.jpg",
  "/images/hamper-05.jpg",
  "/images/hamper-06.jpg",
  "/images/hamper-07.jpg",
  "/images/hamper-08.jpg",
  "/images/hamper-09.jpg",
  "/images/hamper-10.jpg",
  "/images/hamper-11.jpg",
  "/images/hamper-12.jpg"
];

// ACTUAL VINORO BROCHURE PRODUCTS
const productData = [
  {
    name: "The Little Joy Box",
    category: "Gifting Collection",
    price: 599,
    tagline: "Small gift. Big feeling."
  },
  {
    name: "The Wellness Whisper",
    category: "Gifting Collection",
    price: 799,
    tagline: "Because wellbeing is the greatest gift."
  },
  {
    name: "The Sweet Soul",
    category: "Gifting Collection",
    price: 999,
    tagline: "Tamil Nadu's sweetest stories — gifted."
  },
  {
    name: "The Desk Darling",
    category: "Gifting Collection",
    price: 1499,
    tagline: "For the one who builds empires from their desk."
  },
  {
    name: "The Glow Ritual",
    category: "Gifting Collection",
    price: 1999,
    tagline: "Her everyday ritual, beautifully elevated."
  },
  {
    name: "The Nature Lover",
    category: "Gifting Collection",
    price: 2499,
    tagline: "For the one who chooses to live intentionally."
  },
  {
    name: "The Royal Tamil",
    category: "Gifting Collection",
    price: 2999,
    tagline: "Tamil Nadu's soul — curated for the ones who matter most."
  },
  {
    name: "The Vinoro Signature",
    category: "Gifting Collection",
    price: 3999,
    tagline: "When ordinary is simply not an option.",
    tag: "ELITE LUXURY"
  },
  {
    name: "The Nourish Box",
    category: "Mumma Collection",
    price: 2199,
    tagline: "For the mother who gives everything — this is for her.",
    tag: "MUMMA COLLECTION"
  },
  {
    name: "Mom's Edition",
    category: "Mumma Collection",
    price: 3999,
    tagline: "The most complete gift a new mother could ever receive.",
    tag: "MUMMA COLLECTION"
  },
  {
    name: "The Gentleman's Wellness Kit",
    category: "Mumma Collection",
    price: 1999,
    tagline: "Crafted for the man who takes care of himself.",
    tag: "WELLNESS COLLECTION"
  },
  {
    name: "The Her Wellness Kit",
    category: "Mumma Collection",
    price: 1999,
    tagline: "Everything she needs, beautifully packaged.",
    tag: "WELLNESS COLLECTION"
  }
];

const products = productData.map((product, index) => ({
  id: index + 1,
  ...product,
  image: images[index],
  tag: product.tag || "THOUGHTFULLY CURATED"
}));

const categories = [
  "All Hampers",
  "Gifting Collection",
  "Mumma Collection"
];

const formatPrice = (price) =>
  "₹" + Number(price).toLocaleString("en-IN");

function Home() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [category, setCategory] = useState("All Hampers");
  const [occasion, setOccasion] = useState("Birthday or celebration");
  const [size, setSize] = useState("Classic");
  const [message, setMessage] = useState("");
  const [toast, setToast] = useState("");
  const [submitted, setSubmitted] = useState(false);
  const [openFaq, setOpenFaq] = useState(0);

  const navigate = useNavigate();
  const { cartCount, addToCart } = useCart();

  const filteredProducts =
    category === "All Hampers"
      ? products
      : products.filter((product) => product.category === category);

  const customPrice =
    size === "Mini" ? 1299 :
      size === "Grande" ? 3999 : 2499;

  const sendCustomHamperToWhatsApp = () => {
    const whatsappNumber = "919790578153";

    const whatsappMessage = `
Hello Vinoro Hampers! 🌿

I would like to create a customised hamper.

🎁 MY HAMPER DETAILS

Occasion: ${occasion}
Hamper Size: ${size}
Starting Price: ${formatPrice(customPrice)}

💌 Personal Message:
${message.trim() || "No personal message added yet."}

I would like to discuss the available products, packaging and customisation options.

Please contact me with the details and final pricing.

Thank you!
    `.trim();

    const whatsappURL =
      `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(whatsappMessage)}`;

    // Navigate in the same tab so the browser cannot block a new-window popup.
    window.location.href = whatsappURL;
  };

  const showToast = (text) => {
    setToast(text);
    window.setTimeout(() => setToast(""), 2000);
  };

  const handleAddToCart = (product) => {
    addToCart(product);
    showToast("Added to your gifting bag");
  };

  const openProduct = (product) => {
    navigate(`/product/${product.id}`);
  };

  const addCustomHamper = () => {
    handleAddToCart({
      id: `custom-${size}-${occasion}-${message.trim()}`,
      name: `Custom ${size} Hamper`,
      price: customPrice,
      image: images[0],
      occasion,
      message: message.trim(),
      size,
      custom: true
    });
  };

  const scrollTo = (id) => {
    document.getElementById(id)?.scrollIntoView({
      behavior: "smooth"
    });
    setMenuOpen(false);
  };

  return (
    <div className="website">

      {/* TOP BAR */}
      <div className="topbar">
        <span>✳ THOUGHTFUL GIFTING, BEAUTIFULLY CURATED</span>
        <span>MADE WITH LOVE IN TAMIL NADU · FREE GIFT NOTE</span>
      </div>

      {/* NAVIGATION */}
      <header className="navbar">
        <div className="brand-logo">
          <img
            src="/images/vinoro-logo.webp"
            alt="Vinoro Hampers Logo"
            className="brand-logo-image"
          />

          <div className="brand-text">
            <h1>Vinoro Hampers</h1>
            <p>ROOTED IN TAMIL NADU</p>
          </div>
        </div>

        <nav className={menuOpen ? "nav-links open" : "nav-links"}>
          <a href="#home" onClick={() => setMenuOpen(false)}>Home</a>
          <a href="#collection" onClick={() => setMenuOpen(false)}>Shop Hampers</a>
          <a href="#builder" onClick={() => setMenuOpen(false)}>Build a Hamper</a>
          <a href="#story" onClick={() => setMenuOpen(false)}>Our Story</a>
          <a href="#corporate" onClick={() => setMenuOpen(false)}>Corporate</a>
        </nav>

        <div className="nav-actions">
          <button className="nav-cta" onClick={() => scrollTo("collection")}>
            Explore gifts <ArrowUpRight size={14} />
          </button>

          <button
            className="cart-button"
            onClick={() => navigate("/bag")}
            aria-label="Open shopping bag"
          >
            <ShoppingBag size={16} />
            {cartCount}
          </button>

          <button
            className="menu-button"
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label="Toggle navigation"
          >
            {menuOpen ? <X /> : <Menu />}
          </button>
        </div>
      </header>

      <main>

        {/* HERO */}
        <section className="hero section-wrap" id="home">
          <div className="hero-content">
            <span className="eyebrow">
              <i /> THE ART OF GIVING, REIMAGINED
            </span>

            <h1>
              Rooted in <em>Tamil Nadu.</em>
              <br />
              Crafted for <em>meaning.</em>
            </h1>

            <p className="hero-quote">
              “We don't gift occasions. We gift people.”
            </p>

            <p>
              Thoughtfully curated hampers that bring together
              beautiful finds, local treasures and the joy of giving.
              Every detail has a little story to tell.
            </p>

            <div className="hero-buttons">
              <button className="btn btn-dark" onClick={() => scrollTo("collection")}>
                Explore hampers <ArrowRight size={15} />
              </button>

              <button className="btn btn-outline" onClick={() => scrollTo("builder")}>
                Create your own <ArrowUpRight size={15} />
              </button>
            </div>

            <div className="hero-note">
              <span><Leaf size={18} /></span>
              <p>
                Thoughtfully chosen. Beautifully presented.
                <b>Made to be remembered.</b>
              </p>
            </div>
          </div>

          <div className="hero-gallery">
            <div className="hero-main-image">
              <img src={images[0]} alt="Vinoro hamper" />
              <div className="image-stamp">
                A GIFT
                <br /> WITH A
                <br /><em>story</em>
              </div>
            </div>

            <div className="hero-side-image">
              <img src={images[1]} alt="Gift collection" />
              <span>THE LITTLE THINGS MATTER</span>
            </div>

            <div className="hero-side-image">
              <img src={images[2]} alt="Curated gift box" />
              <span>GIVE A LITTLE MORE MEANING</span>
            </div>
          </div>
        </section>

        {/* HIGHLIGHTS */}
        <section className="highlights">
          <div className="highlight">
            <h3>100%</h3>
            <b>Thoughtfully curated</b>
            <span>Every detail matters</span>
          </div>
          <div className="highlight">
            <h3>Woman-Led</h3>
            <b>Made with purpose</b>
            <span>Rooted in local love</span>
          </div>
          <div className="highlight">
            <h3>24–48 hrs</h3>
            <b>Personalised gifting</b>
            <span>Made just for them</span>
          </div>
          <div className="highlight">
            <h3>Pan-India</h3>
            <b>Delivery available</b>
            <span>From us, with care</span>
          </div>
        </section>

        {/* PRODUCT COLLECTION */}
        <section className="collection section-wrap" id="collection">
          <div className="section-heading">
            <div>
              <span className="eyebrow">A LITTLE SOMETHING FOR EVERY MOMENT</span>
              <h2>Made to be <em>remembered.</em></h2>
            </div>
            <p>
              Thoughtful gifts for all the moments
              <br />that deserve a little more meaning.
            </p>
          </div>

          <div className="category-filter">
            <span>FIND YOUR KIND OF GIFT</span>
            {categories.map((item) => (
              <button
                key={item}
                className={category === item ? "active" : ""}
                onClick={() => setCategory(item)}
              >
                {item}
              </button>
            ))}
          </div>

          <div className="product-grid">
            {filteredProducts.map((product) => (
              <article className="product-card" key={product.id}>
                <div
                  className="product-image"
                  onClick={() => openProduct(product)}
                  role="button"
                  tabIndex={0}
                  onKeyDown={(e) => {
                    if (e.key === "Enter" || e.key === " ") {
                      e.preventDefault();
                      openProduct(product);
                    }
                  }}
                >
                  <img
                    src={product.image}
                    alt={product.name}
                    loading="lazy"
                  />

                  <span className="product-tag">{product.tag}</span>

                  <button
                    className="quick-add"
                    onClick={(e) => {
                      e.stopPropagation();
                      handleAddToCart(product);
                    }}
                    aria-label={`Add ${product.name} to bag`}
                  >
                    <Plus size={17} />
                  </button>
                </div>

                <div className="product-info">
                  <div className="product-meta">
                    <span>{product.category.toUpperCase()}</span>
                    <b>{formatPrice(product.price)}</b>
                  </div>

                  <h3
                    onClick={() => openProduct(product)}
                    role="button"
                    tabIndex={0}
                    onKeyDown={(e) => {
                      if (e.key === "Enter") openProduct(product);
                    }}
                  >
                    {product.name}
                  </h3>

                  <p>{product.tagline}</p>

                  <div className="product-footer">
                    <span>✳ Carefully curated</span>
                    <button onClick={() => openProduct(product)}>
                      View hamper <ArrowUpRight size={13} />
                    </button>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </section>

        {/* GIFT MESSAGE */}
        <section className="message-section">
          <div className="message-layout section-wrap">
            <div className="message-copy">
              <span className="eyebrow">A NOTE FROM THE HEART</span>
              <h2>
                Not sure what to
                <br />say? <em>We'll help.</em>
              </h2>
              <p>
                Sometimes the right words are the hardest part.
                Tell us a little about your person and we'll help
                you find a message that feels just right.
              </p>
              <button className="btn btn-dark" onClick={() => scrollTo("builder")}>
                Personalise your gift <ArrowRight size={14} />
              </button>
            </div>

            <div className="gift-letter">
              <div className="letter-heading">
                A LITTLE NOTE, JUST FOR YOU <span>✳</span>
              </div>
              <p>
                For all that you do, for all that you are —
                a little something to remind you how special you are.
              </p>
              <div className="letter-lines" />
              <div className="letter-signature">With love, <em>Vinoro</em></div>
            </div>
          </div>
        </section>

        {/* CUSTOM HAMPER BUILDER */}

        <section className="builder section-wrap" id="builder">
          <div className="center-heading">
            <span className="eyebrow">A LITTLE MORE YOU, IN EVERY BOX</span>
            <h2>Your hamper, <em>your way.</em></h2>
            <p>Make it personal. Make it memorable. Make it theirs.</p>
          </div>

          <div className="builder-grid">
            <div className="builder-left">

              {/* STEP 01 - OCCASION */}

              <div className="builder-panel">
                <div className="panel-heading">
                  <div>
                    <span>01 / 03</span>
                    <h3>Start with the feeling</h3>
                  </div>
                  <Gift />
                </div>

                <p>What are we celebrating?</p>

                <div className="occasion-grid">
                  {[
                    "Birthday or celebration",
                    "A heartfelt thank you",
                    "Festive moments",
                    "Just because",
                    "A little self-care"
                  ].map((item) => (
                    <button
                      key={item}
                      type="button"
                      className={occasion === item ? "selected" : ""}
                      onClick={() => setOccasion(item)}
                    >
                      {item}
                      {occasion === item ? (
                        <Check size={14} />
                      ) : (
                        <Plus size={14} />
                      )}
                    </button>
                  ))}
                </div>
              </div>

              {/* STEP 02 - HAMPER SIZE */}

              <div className="builder-panel">
                <div className="panel-heading">
                  <div>
                    <span>02 / 03</span>
                    <h3>Choose your hamper size</h3>
                  </div>
                  <Gift />
                </div>

                <div className="size-grid">
                  {["Mini", "Classic", "Grande"].map((item) => (
                    <button
                      key={item}
                      type="button"
                      className={size === item ? "selected" : ""}
                      onClick={() => setSize(item)}
                    >
                      <b>{item}</b>
                      <small>
                        {item === "Mini"
                          ? "A little gesture"
                          : item === "Classic"
                            ? "The lovely middle"
                            : "A grand gesture"}
                      </small>
                    </button>
                  ))}
                </div>

                {/* STEP 03 - PERSONAL MESSAGE */}

                <label className="field-label">
                  03 / 03 &nbsp; YOUR PERSONAL MESSAGE
                </label>

                <textarea
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Write a little note to go with your gift..."
                />
              </div>

            </div>

            {/* SUMMARY */}

            <aside className="builder-summary">
              <span className="eyebrow">YOUR VINORO CREATION</span>

              <h3>
                One thoughtful<br />
                <em>gift, made yours.</em>
              </h3>

              <p>
                Your hamper, your way — a little something made
                with intention and packed with care.
              </p>

              <div className="summary-row">
                <span>Occasion</span>
                <b>{occasion}</b>
              </div>

              <div className="summary-row">
                <span>Hamper size</span>
                <b>{size}</b>
              </div>

              <div className="summary-row">
                <span>Personal note</span>
                <b>{message.trim() ? "Added" : "Not added yet"}</b>
              </div>

              <div className="summary-total">
                <span>Your starting point</span>
                <b>{formatPrice(customPrice)}</b>
              </div>

              {/* WHATSAPP BUTTON */}

              <button
                type="button"
                className="btn btn-gold"
                onClick={sendCustomHamperToWhatsApp}
              >
                <MessageCircle size={17} />
                Send on WhatsApp
                <ArrowRight size={14} />
              </button>

              <small>
                Final pricing may vary with your selections.
              </small>
            </aside>
          </div>
        </section>


        {/* PROMOTIONAL BANNER */}
        <section className="quote-banner">
          <span className="eyebrow">A LITTLE LOVE GOES A LONG WAY</span>
          <h2>
            Everyone gets the baby.
            <br /><em>Vinoro gifts the mother.</em>
          </h2>
          <p>
            Because the people who care for everyone deserve
            <br />to feel cared for, too.
          </p>
          <span className="quote-mark">✳ MADE WITH MEANING ✳</span>
        </section>

        {/* FEATURED PRODUCTS */}
        <section className="featured section-wrap">
          <div className="section-heading">
            <div>
              <span className="eyebrow">FOR EVERY KIND OF CELEBRATION</span>
              <h2>Good things, <em>beautifully shared.</em></h2>
            </div>
            <p>
              Curated collections for the people
              <br />and moments you hold close.
            </p>
          </div>

          <div className="featured-grid">
            {[products[6], products[9], products[2], products[7]].map((product) => (
              <article
                className="featured-card"
                key={product.id}
                onClick={() => openProduct(product)}
              >
                <img src={product.image} alt={product.name} loading="lazy" />
                <div>
                  <span>{product.category.toUpperCase()}</span>
                  <h3>{product.name}</h3>
                  <p>{product.tagline}</p>
                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      openProduct(product);
                    }}
                  >
                    Explore hamper <ArrowUpRight size={13} />
                  </button>
                </div>
              </article>
            ))}
          </div>
        </section>

        {/* CORPORATE GIFTING */}
       
<section className="corporate-section" id="corporate">
  <div className="corporate-layout section-wrap">
    <div className="corporate-copy">
      <span className="eyebrow">A THOUGHTFUL WAY TO SAY THANK YOU</span>
      <h2>
        Purposeful gifting.
        <br /><em>Exceptional connections.</em>
      </h2>
      <p>
        Make your brand part of someone's favourite moment.
        Thoughtfully curated corporate hampers for teams,
        clients and the people who make your business what it is.
      </p>

      <div className="benefits">
        <span><Check /> Custom branding &amp; notes</span>
        <span><Check /> Bulk gifting made easy</span>
        <span><Check /> Curated to your budget</span>
        <span><Check /> Delivered with care</span>
      </div>

      <div className="bulk-note">
        <b>10–1000+</b>
        <span>
          One meaningful gift or a thousand.
          <br />We'll make every one feel personal.
        </span>
      </div>
    </div>

    <form
      className="corporate-form"
      onSubmit={async (e) => {
        e.preventDefault();

        const form = e.currentTarget;
        const submitButton = form.querySelector('button[type="submit"]');

        try {
          submitButton.disabled = true;

          await emailjs.sendForm(
            "YOUR_SERVICE_ID",
            "YOUR_TEMPLATE_ID",
            form,
            { publicKey: "YOUR_PUBLIC_KEY" }
          );

          setSubmitted(true);
          form.reset();
          alert("Thank you! Your corporate enquiry has been sent.");
        } catch (error) {
          console.error("Email sending failed:", error);
          alert("Unable to send your enquiry. Please check your EmailJS settings and try again.");
        } finally {
          submitButton.disabled = false;
        }
      }}
    >
      <span className="eyebrow">LET'S CREATE SOMETHING MEANINGFUL</span>
      <h3>Corporate hamper<br />enquiry</h3>

      <div className="form-row">
        <label>
          Your name
          <input name="name" required placeholder="Full name" />
        </label>

        <label>
          Work email
          <input name="email" required type="email" placeholder="name@company.com" />
        </label>
      </div>

      <label>
        Company name
        <input name="company" placeholder="Your organisation" />
      </label>

      <div className="form-row">
        <label>
          Quantity
          <select name="quantity" defaultValue="" required>
            <option value="" disabled>Select quantity</option>
            <option>10–25</option>
            <option>26–100</option>
            <option>101–500</option>
            <option>500+</option>
          </select>
        </label>

        <label>
          Budget per hamper
          <select name="budget" defaultValue="" required>
            <option value="" disabled>Select budget</option>
            <option>Under ₹1,500</option>
            <option>₹1,500–₹3,000</option>
            <option>₹3,000–₹5,000</option>
            <option>₹5,000+</option>
          </select>
        </label>
      </div>

      <label>
        Tell us a little more
        <textarea
          name="message"
          rows="3"
          placeholder="Occasion, delivery date, requirements..."
        />
      </label>

      <button className="btn btn-dark" type="submit">
        {submitted ? "Send another enquiry" : "Send your enquiry"}
        <ArrowRight size={14} />
      </button>

      <small>Your enquiry will be sent to vinorohampers@gmail.com.</small>

      {submitted && (
        <p className="success-message">
          Thank you! Your enquiry has been sent successfully.
        </p>
      )}
    </form>
  </div>
</section>

        {/* BRAND STORY */}
        <section className="story section-wrap" id="story">
          <div className="story-image">
            <img src={images[4]} alt="Vinoro curated hamper" loading="lazy" />
            <span>THOUGHTFULLY CURATED, ALWAYS</span>
          </div>

          <div className="story-content">
            <span className="eyebrow">MORE THAN WHAT'S INSIDE THE BOX</span>
            <h2>
              We don't just sell ready-made gift boxes.
              <br /><em>We make gifting personal.</em>
            </h2>
            <p>
              At Vinoro, we believe every gift is a chance to make
              someone feel seen. That's why we bring together
              thoughtful products, local inspiration and little
              details that turn a box into a moment.
            </p>

            <div className="story-points">
              <div><Leaf /><b>Rooted in local love</b><small>Inspired by makers and finds around us.</small></div>
              <div><Heart /><b>Thought behind every detail</b><small>Nothing is added just to fill a box.</small></div>
              <div><Sparkles /><b>Made to feel special</b><small>Because unwrapping is part of the gift.</small></div>
              <div><Gift /><b>Ready to make them smile</b><small>From the first ribbon to the final note.</small></div>
            </div>

            <button className="btn btn-dark" onClick={() => scrollTo("collection")}>
              Find a thoughtful gift <ArrowRight size={14} />
            </button>
          </div>
        </section>

        {/* VINORO PROMISE */}
        <section className="promise section-wrap">
          <div className="center-heading">
            <span className="eyebrow">THE VINORO PROMISE</span>
            <h2>The thought is in <em>every detail.</em></h2>
            <p>
              We believe a good gift should feel special before it's even opened.
              <br />Here's what goes into every Vinoro hamper.
            </p>
          </div>

          <div className="promise-grid">
            {[
              ["01", "Thoughtfully curated", "Only things we'd be genuinely happy to give someone we love."],
              ["02", "Local at heart", "Celebrating thoughtful finds, local inspiration and makers."],
              ["03", "Personal by design", "Little touches that make your gift feel like it came from you."],
              ["04", "Beautifully presented", "From the first look to the final ribbon, every detail matters."],
              ["05", "Made for the moment", "For milestones, everyday kindness and everything between."],
              ["06", "Care all the way", "Packed thoughtfully and delivered with the same care."]
            ].map((item) => (
              <div className="promise-item" key={item[0]}>
                <span>{item[0]}</span>
                <h3>{item[1]}</h3>
                <p>{item[2]}</p>
              </div>
            ))}
          </div>

          <div className="promise-bottom">
            <div>
              <b>For people who make life lovely.</b>
              <p>For all the little reasons and the big ones, too.</p>
              <button className="btn btn-dark" onClick={() => scrollTo("collection")}>
                Shop with meaning <ArrowRight size={13} />
              </button>
            </div>
            <p>
              Every Vinoro hamper begins with one simple thought:
              how can we make someone feel special today?
            </p>
          </div>
        </section>


        {/* FREQUENTLY ASKED QUESTIONS */}
        <section className="faq-section section-wrap" id="faq">
          <div className="faq-layout">
            <div className="faq-intro">
              <span className="eyebrow">GIFTING GUIDE &amp; ANSWERS</span>
              <h2>Frequently asked questions</h2>
              <p>
                Direct answers on MOQs, Chennai vs Pan-India bulk delivery,
                distance-based delivery charges, payment terms, dispatch timelines,
                and food allergens.
              </p>

              <div className="faq-help-card">
                <span className="faq-help-eyebrow">☏ &nbsp; NEED AN INSTANT ANSWER?</span>
                <p>
                  Have a specific timeline, custom item request, or multi-city bulk
                  requirement? Speak directly with our Chennai studio.
                </p>
                <a
                  className="faq-whatsapp-btn"
                  href="https://wa.me/919790578153"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <FaWhatsapp /> ASK ON WHATSAPP
                </a>
              </div>
            </div>

            <div className="faq-list">
              {[
                {
                  question: "What is the Minimum Order Quantity (MOQ) for Vinoro hampers?",
                  answer: "Bulk customisation, volume pricing, and custom logo branding start at 10 hampers per order. Individual gifting for single hampers is also available on request — add your selection to the Quote Bag or message us directly."
                },
                {
                  question: "Where do you deliver, what are delivery charges, and what are dispatch timelines?",
                  answer: "We deliver to all areas of Chennai for both individual and bulk orders, and ship across India (Pan-India bulk delivery) for 30 hampers or more through a trusted courier partner. Delivery charges depend on distance and are confirmed in your quote before payment. Standard hampers dispatch in 4–5 working days; branded or customised orders dispatch in 6–7 working days after payment and design approval."
                },
                {
                  question: "What are your payment terms for Chennai and Pan-India orders?",
                  answer: "For Chennai orders: 50% advance to confirm your order and 50% on delivery. For Pan-India bulk orders (30+ hampers): full payment before dispatch. We accept UPI and bank transfer."
                },
                {
                  question: "Can we add our company logo, swap items, and check food allergens?",
                  answer: "Yes — orders of 10+ hampers support custom logo branding, ribbons, and item swaps. Please note that food hampers may contain nuts, honey, millet, dairy, and other allergens; storage and best-before details are shared with every order."
                }
              ].map((item, index) => (
                <article className={`faq-item ${openFaq === index ? "active" : ""}`} key={item.question}>
                  <button
                    type="button"
                    className="faq-question"
                    aria-expanded={openFaq === index}
                    onClick={() => setOpenFaq(openFaq === index ? -1 : index)}
                  >
                    <span>{item.question}</span>
                    <span className="faq-toggle" aria-hidden="true">{openFaq === index ? "⌃" : "⌄"}</span>
                  </button>
                  {openFaq === index && <div className="faq-answer"><p>{item.answer}</p></div>}
                </article>
              ))}
            </div>
          </div>
        </section>


      </main>

      {/* FOOTER */}
      <footer className="footer">
        <div className="footer-main section-wrap">
          <div className="footer-brand">
            <div className="brand-logo">
  <img
    src="/images/vinoro-logo.webp"
    alt="Vinoro Hampers Logo"
    className="brand-logo-image"
  />

  <div className="brand-text">
    <h1 style={{ color: "#ffffff" }}>Vinoro Hampers</h1>
    <p>ROOTED IN TAMIL NADU</p>
  </div>
</div>

            <h2>Gift with Vinoro.<br /><em>Let your gift say more.</em></h2>
            <p>
              Thoughtful gifting, rooted in Tamil Nadu.
              <br />Made to be remembered.
            </p>

            <div className="footer-buttons">
              <button className="btn btn-gold" onClick={() => scrollTo("collection")}>
                Shop thoughtful hampers <ArrowRight size={13} />
              </button>
              <button className="btn footer-outline" onClick={() => scrollTo("corporate")}>
                Corporate gifting <ArrowUpRight size={13} />
              </button>
            </div>
          </div>

          <div className="footer-links">
            <div>
              <b>EXPLORE</b>
              <a href="#collection">Shop all hampers</a>
              <a href="#builder">Build your hamper</a>
              <a href="#story">Our story</a>
              <a href="#corporate">Corporate gifting</a>
            </div>
            <div>
              <b>GET IN TOUCH</b>
              <a href="mailto:hello@vinoro.in"><Mail /> hello@vinoro.in</a>
              <a href="tel:+919876543210"><Phone /> +91 98765 43210</a>
              <a href="#home">Tamil Nadu, India</a>
              <a href="#instagram"><Instagram /> Instagram</a>
            </div>
          </div>
        </div>

        <div className="footer-bottom section-wrap">
          <span>© 2026 Vinoro Hampers. All rights reserved.</span>
          <span>MADE WITH INTENTION · MADE WITH LOVE</span>
          <a href="#home">Back to top ↑</a>
        </div>
      </footer>

      {toast && (
        <div className="toast">
          <Check size={15} /> {toast}
        </div>
      )}

      <a
        className="whatsapp"
        href="https://wa.me/919790578153"
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Chat with us on WhatsApp"
      >
        <FaWhatsapp />
      </a>
    </div>
  );
}

export default Home;
