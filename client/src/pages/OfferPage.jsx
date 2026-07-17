import React, { useEffect } from "react";
import "./OfferPage.css";

const hearts = Array.from({ length: 25 });

export default function OfferPage() {
  useEffect(() => {
    document.title = "Desire 7 | Get 10% OFF";
  }, []);

  return (
    <div className="offer-page">
      {/* Floating Hearts */}
      <div className="hearts">
        {hearts.map((_, i) => (
          <span
            key={i}
            className="heart"
            style={{
              left: `${Math.random() * 100}%`,
              animationDelay: `${Math.random() * 5}s`,
              animationDuration: `${8 + Math.random() * 6}s`,
            }}
          >
            ❤️
          </span>
        ))}
      </div>

      {/* Header */}
      <header className="navbar">
        <div className="logo">
          👗 <span>DESIRE 7</span>
        </div>

        <a href="#offer" className="navBtn">
          Claim 10% OFF
        </a>
      </header>

      {/* Hero */}
      <section className="hero">
        <div className="gift">🎁</div>

        <div className="offerTag">
          LIMITED TIME OFFER
        </div>

        <h1>
          Visit Your Nearby
          <br />
          <span>DESIRE 7 STORE</span>
        </h1>

        <p className="story">
          Shop your favourite Kurti Collection and
          enjoy an <strong>Instant 10% Discount</strong>.
          <br />
          Show the coupon below while billing.
        </p>

        <div className="heroButtons">
          <a href="#offer" className="primaryBtn">
            🎉 Get My Discount
          </a>

          <a href="#stores" className="secondaryBtn">
            📍 Find Store
          </a>
        </div>
      </section>

      {/* Offer */}
      <section id="offer" className="offerCard">
        <h2>🎉 EXCLUSIVE STORE OFFER 🎉</h2>

        <div className="discountCircle">
          <h1>10%</h1>
          <span>OFF</span>
        </div>

        <h3>Use This Coupon</h3>

        <div className="couponCode">
          SECRET10
        </div>

        <p className="offerText">
          Visit any Desire 7 store and show this coupon
          before billing to receive your discount.
        </p>

        <a href="#stores" className="primaryBtn">
          📍 Visit Nearby Store
        </a>
      </section>

      {/* Why Choose Us */}
      <section className="why">
        <h2>Why Shop at Desire 7?</h2>

        <div className="features">
          <div className="feature">
            ✨ Premium Quality
          </div>

          <div className="feature">
            💖 Trendy Designs
          </div>

          <div className="feature">
            💎 Affordable Prices
          </div>

          <div className="feature">
            🚚 Fast Delivery
          </div>

          <div className="feature">
            ⭐ Excellent Customer Service
          </div>

          <div className="feature">
            🎁 Exclusive Store Discounts
          </div>
        </div>
      </section>

      {/* Stores */}
      <section id="stores" className="stores">
        <h2>📍 Visit Your Nearby Store</h2>

        <p className="storeSub">
          Purchase your favourite Kurti today and
          get <strong>10% OFF</strong> using the coupon.
        </p>

        <div className="storeGrid">
          {/* Store 1 */}
          <div className="storeCard">
            <h3>🏬 Store 1</h3>

            <p>
              
              New Vijaya Bank Layout
              <br />
              Bengaluru – 560076
            </p>

            <a
              className="mapBtn"
              href="https://maps.app.goo.gl/RgjoVj7t4XufuvzE6"
              target="_blank"
              rel="noreferrer"
            >
              🗺 Open Google Maps
            </a>
          </div>

          {/* Store 2 */}
          <div className="storeCard">
            <h3>🏬 Store 2</h3>

            <p>
              
              Begur Road
              <br />
              
              Hongasandra
              <br />
              Bengaluru – 560114
            </p>

            <a
              className="mapBtn"
              href="https://maps.app.goo.gl/qgqxAaBZf4bYZDD4A"
              target="_blank"
              rel="noreferrer"
            >
              🗺 Open Google Maps
            </a>
          </div>

          {/* Store 1 */}
          <div className="storeCard">
            <h3>🏬 Store 3</h3>

            <p>
              
              DEVARACHIKKANAHALLI
              <br />
              Bengaluru – 560076
            </p>

            <a
              className="mapBtn"
              href="https://maps.app.goo.gl/Mef4MFbR3KBu5iSS7"
              target="_blank"
              rel="noreferrer"
            >
              🗺 Open Google Maps
            </a>
          </div>
        </div>
      </section>

      {/* Contact */}
      <section className="contact">
        <h2>Need Help?</h2>

        <a className="callBtn" href="tel:09148497789">
          📞 Call : 09148497789
        </a>

        <a
          className="whatsappBtn"
          href="https://wa.me/9148497789"
          target="_blank"
          rel="noreferrer"
        >
          💬 WhatsApp Us
        </a>
      </section>

      {/* Sticky Bottom CTA */}
      <div className="bottomBar">
        <a href="#offer">
          🎁 Get 10% OFF
        </a>

        <a href="tel:09148497789">
          📞 Call Now
        </a>

        <a href="#stores">
          📍 Stores
        </a>
      </div>

      {/* Footer */}
      <footer>
        <h2>✨ DESIRE 7 ✨</h2>

        <p>
          Premium Women's Fashion Collection
        </p>

        <p className="copyright">
          © 2026 Desire 7. All Rights Reserved.
        </p>
      </footer>
    </div>
  );
}