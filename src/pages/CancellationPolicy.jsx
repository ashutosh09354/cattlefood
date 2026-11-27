import { Link } from "react-router-dom";
import SEO from "../components/SEO.jsx";

export default function CancellationPolicy() {
  return (
    <div className="ab-page">
      <SEO
        title="Cancellation Policy - AGRIAGROW PRIVATE LIMITED"
        description="Order cancellation policy for AGRIAGROW PRIVATE LIMITED."
      />

      <nav className="ab-breadcrumb" aria-label="Breadcrumb">
        <Link to="/">Home</Link><span>/</span>
        <Link to="/privacy">Privacy Center</Link><span>/</span>
        <span style={{ color: "var(--orange)", fontWeight: 600 }}>Cancellation Policy</span>
      </nav>

      <section className="pnl" aria-labelledby="cancellation-policy-title">
        <h1 id="cancellation-policy-title" style={{ marginTop: 0 }}>5. CANCELLATION POLICY</h1>
        <p>Last Updated: 27 November 2026</p>

        <h3>5.1 Order Cancellation by Customers</h3>
        <p>Customers may request cancellation of an order by contacting our support team.</p>
        <p>Cancellation requests should be made as early as possible.</p>

        <h3>5.2 Cancellation Before Dispatch</h3>
        <p>Orders may generally be cancelled before dispatch, subject to order status and any applicable contractual arrangements.</p>
        <p>Where payment has already been received, eligible refunds will be processed.</p>

        <h3>5.3 Cancellation After Dispatch</h3>
        <p>Once an order has been dispatched, cancellation may not be possible.</p>
        <p>Customers should contact our support team to discuss the available options.</p>

        <h3>5.4 Cancellation by the Company</h3>
        <p>AGRIAGROW PRIVATE LIMITED reserves the right to cancel an order in circumstances such as:</p>
        <ul><li>Product unavailability.</li><li>Incorrect pricing or listing information.</li><li>Payment verification failure.</li><li>Suspected fraudulent transactions.</li><li>Delivery restrictions.</li><li>Regulatory or operational reasons.</li></ul>
        <p>Where payment has been received for an order cancelled by the Company, the eligible amount will be refunded.</p>

        <h3>5.5 Refund for Cancelled Orders</h3>
        <p>Approved refunds will be processed through the original payment method wherever possible.</p>
        <p>The time required for the amount to appear in the customer&apos;s account may depend on the relevant bank or payment service provider.</p>

        <h3>5.6 Bulk and Distributor Orders</h3>
        <p>Bulk orders, wholesale orders and distributor orders may be governed by separate written commercial terms.</p>
        <p>Any advance payment, production commitment or cancellation arrangement shall be subject to the applicable written agreement and mandatory legal requirements.</p>

        <h3>5.7 Contact</h3>
        <p>Email: agriagrowteam@gmail.com</p>
        <p>Phone: +91 9771784371</p>
      </section>
    </div>
  );
}
