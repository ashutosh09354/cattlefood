import { Link } from "react-router-dom";
import SEO from "../components/SEO.jsx";

export default function ReturnRefundPolicy() {
  return (
    <div className="ab-page">
      <SEO
        title="Return & Refund Policy - AGRIAGROW PRIVATE LIMITED"
        description="Return, replacement and refund policy for AGRIAGROW PRIVATE LIMITED products."
      />

      <nav className="ab-breadcrumb" aria-label="Breadcrumb">
        <Link to="/">Home</Link><span>/</span>
        <Link to="/privacy">Privacy Center</Link><span>/</span>
        <span style={{ color: "var(--orange)", fontWeight: 600 }}>Return &amp; Refund Policy</span>
      </nav>

      <section className="pnl" aria-labelledby="return-refund-title">
        <h1 id="return-refund-title" style={{ marginTop: 0 }}>RETURN &amp; REFUND POLICY</h1>
        <p>Last Updated: 27 November 2026</p>

        <h3>4.1 Introduction</h3>
        <p>AGRIAGROW PRIVATE LIMITED is committed to supplying quality animal feed, cattle feed and related products.</p>
        <p>This policy explains the circumstances under which customers may request a return, replacement or refund.</p>

        <h3>4.2 Eligible Return Conditions</h3>
        <p>Customers may request a return or replacement in the following situations:</p>
        <ul><li>Wrong product delivered.</li><li>Product received in damaged condition.</li><li>Product quantity materially short.</li><li>Manufacturing defect.</li><li>Product received in an expired or otherwise non-conforming condition.</li><li>Material difference between the confirmed order and the delivered product.</li></ul>
        <p>Requests will be reviewed based on the circumstances and supporting evidence.</p>

        <h3>4.3 Reporting Time</h3>
        <p>Customers should report visible damage, incorrect delivery or shortage within 48 hours of delivery.</p>
        <p>For manufacturing defects, quality concerns or issues that may not reasonably be identified immediately, customers should contact us promptly after discovering the issue.</p>
        <p>All claims remain subject to applicable statutory rights.</p>

        <h3>4.4 Non-Returnable Circumstances</h3>
        <p>For product safety and quality reasons, returns may generally not be accepted for:</p>
        <ul>
          <li>Products opened or used after delivery where no defect or non-conformity exists.</li>
          <li>Products damaged due to improper storage or handling by the customer.</li>
          <li>Products exposed to moisture, contamination or unsuitable environmental conditions after delivery.</li>
          <li>Products returned without prior authorisation, where authorisation is reasonably required.</li>
        </ul>
        <p>These restrictions shall not apply where a product is defective, incorrect, unsafe, misrepresented or otherwise subject to a remedy under applicable law.</p>

        <h3>4.5 Return Request Process</h3>
        <p>To request a return or replacement:</p>
        <ol><li>Contact agriagrowteam@gmail.com.</li><li>Mention your order number.</li><li>Describe the problem.</li><li>Attach photographs or videos, where relevant.</li><li>Provide your contact details.</li></ol>
        <p>Our support team will review the request and communicate the next steps.</p>

        <h3>4.6 Refund Eligibility</h3>
        <p>Refunds may be approved in cases involving:</p>
        <ul><li>Order cancellation accepted by the Company.</li><li>Product unavailability after payment.</li><li>Confirmed incorrect or defective products where a refund is appropriate.</li><li>Failed or undelivered orders.</li><li>Other circumstances requiring a refund under applicable law.</li></ul>

        <h3>4.7 Refund Processing</h3>
        <p>Once a refund is approved, it will generally be initiated through the original payment method.</p>
        <p>The expected processing period will be communicated to the customer.</p>
        <p>Actual credit timelines may depend on the bank, payment gateway or financial institution.</p>

        <h3>4.8 Replacement</h3>
        <p>Where appropriate and subject to availability, the Company may offer a replacement instead of a refund.</p>
        <p>Replacement arrangements will be communicated to the customer.</p>

        <h3>4.9 Shipping Costs for Returns</h3>
        <p>Where a return or replacement is approved because of an error attributable to the Company, the Company will arrange or bear reasonable return transportation costs.</p>
        <p>In other cases, return transportation arrangements will be communicated before proceeding.</p>

        <h3>4.10 Contact</h3>
        <p>Email: agriagrowteam@gmail.com</p>
        <p>Phone: +91 9771784371</p>
      </section>
    </div>
  );
}
