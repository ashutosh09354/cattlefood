import { Link } from "react-router-dom";
import SEO from "../components/SEO.jsx";

export default function ShippingPolicy() {
  return (
    <div className="ab-page">
      <SEO
        title="Shipping & Delivery Policy - AGRIAGROW PRIVATE LIMITED"
        description="Shipping, order dispatch and delivery policy for AGRIAGROW PRIVATE LIMITED."
      />

      <nav className="ab-breadcrumb" aria-label="Breadcrumb">
        <Link to="/">Home</Link><span>/</span>
        <Link to="/privacy">Privacy Center</Link><span>/</span>
        <span style={{ color: "var(--orange)", fontWeight: 600 }}>Shipping &amp; Delivery Policy</span>
      </nav>

      <section className="pnl" aria-labelledby="shipping-policy-title">
        <h1 id="shipping-policy-title" style={{ marginTop: 0 }}>3. SHIPPING &amp; DELIVERY POLICY</h1>
        <p>Last Updated: 27 November 2026</p>

        <h3>3.1 Introduction</h3>
        <p>AGRIAGROW PRIVATE LIMITED aims to deliver animal feed, cattle feed and related products safely and efficiently.</p>
        <p>This policy explains our order dispatch, shipping and delivery procedures.</p>

        <h3>3.2 Delivery Locations</h3>
        <p>We may deliver products to selected locations across India, depending on:</p>
        <ul><li>Product availability.</li><li>Delivery partner serviceability.</li><li>Order quantity.</li><li>Transportation facilities.</li><li>Applicable geographical restrictions.</li></ul>
        <p>Delivery availability will be confirmed at the time of order placement.</p>

        <h3>3.3 Order Processing</h3>
        <p>Orders will be processed after successful order confirmation and payment verification, where applicable.</p>
        <p>Processing time may depend on product availability, order quantity and warehouse operations.</p>

        <h3>3.4 Estimated Delivery Time</h3>
        <p>The estimated delivery period will generally be communicated during order confirmation.</p>
        <p>Delivery timelines may vary depending on:</p>
        <ul><li>Customer location.</li><li>Product availability.</li><li>Order volume.</li><li>Transporter availability.</li><li>Weather and road conditions.</li><li>Unforeseen circumstances.</li></ul>
        <p>Any delivery estimate communicated to the customer is indicative unless expressly confirmed otherwise.</p>

        <h3>3.5 Shipping Charges</h3>
        <p>Shipping and transportation charges, if applicable, will be communicated before final order confirmation.</p>
        <p>For bulk, wholesale and distributor orders, transportation charges may be decided separately.</p>

        <h3>3.6 Delivery Inspection</h3>
        <p>Customers are advised to inspect the package upon delivery.</p>
        <p>If the package appears damaged, tampered with or materially short in quantity, customers should:</p>
        <ol><li>Take photographs or videos.</li><li>Record the issue with the delivery representative, where possible.</li><li>Contact our customer support team.</li><li>Provide the order number and supporting evidence.</li></ol>

        <h3>3.7 Incorrect Delivery Address</h3>
        <p>Customers are responsible for providing accurate delivery details.</p>
        <p>Additional delivery costs arising from incorrect or incomplete addresses may be communicated to the customer.</p>

        <h3>3.8 Delayed or Failed Delivery</h3>
        <p>If delivery is delayed or unsuccessful, customers should contact our support team.</p>
        <p>We will coordinate with the relevant logistics partner to investigate and provide an appropriate resolution.</p>

        <h3>3.9 Bulk Orders</h3>
        <p>Bulk and distributor orders may require separate dispatch schedules, transportation arrangements and delivery confirmations.</p>
        <p>Such arrangements will be communicated before order confirmation.</p>

        <h3>3.10 Contact</h3>
        <p>Email: agriagrowteam@gmail.com</p>
        <p>Phone: +91 9771784371</p>
      </section>
    </div>
  );
}
