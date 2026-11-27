import { Link } from "react-router-dom";
import SEO from "../components/SEO.jsx";

export default function Terms() {
  return (
    <div className="ab-page">
      <SEO
        title="Terms & Conditions - AGRIAGROW PRIVATE LIMITED"
        description="Terms and conditions governing use of the AGRIAGROW PRIVATE LIMITED website, products and related services."
      />

      <nav className="ab-breadcrumb" aria-label="Breadcrumb">
        <Link to="/">Home</Link>
        <span>/</span>
        <span style={{ color: "var(--orange)", fontWeight: 600 }}>Terms &amp; Conditions</span>
      </nav>

      <div className="ab-hero">
        <h1>Terms &amp; Conditions</h1>
        <p className="ab-hero-sub">AGRIAGROW PRIVATE LIMITED</p>
      </div>

      <section className="pnl" aria-labelledby="terms-title">
        <h2 id="terms-title" style={{ marginTop: 0 }}>2. TERMS &amp; CONDITIONS</h2>
        <p>Last Updated: 27 November 2026</p>

        <h3>2.1 Introduction</h3>
        <p>Welcome to AGRIAGROW PRIVATE LIMITED.</p>
        <p>These Terms &amp; Conditions govern your access to and use of our website, products and related services.</p>
        <p>By visiting our website, submitting an enquiry or placing an order, you agree to these Terms &amp; Conditions.</p>
        <p>If you do not agree with these terms, please discontinue using our website.</p>

        <h3>2.2 About Our Business</h3>
        <p>AGRIAGROW PRIVATE LIMITED is engaged in the business of animal feed, cattle feed and related agricultural and animal nutrition products.</p>
        <p>Our website may provide:</p>
        <ul><li>Product information.</li><li>Product specifications.</li><li>Product enquiries.</li><li>Customer support.</li><li>Distributor and dealer enquiries.</li><li>Online ordering facilities, where enabled.</li></ul>

        <h3>2.3 Product Information</h3>
        <p>We make reasonable efforts to ensure that product descriptions, images, specifications and other information displayed on our website are accurate.</p>
        <p>However:</p>
        <ul>
          <li>Actual product packaging may differ slightly from website images.</li>
          <li>Product appearance may vary due to packaging or manufacturing updates.</li>
          <li>Nutritional composition and feeding instructions shall be governed by the applicable product label and specifications.</li>
          <li>Customers should verify the suitability of a product before purchasing.</li>
        </ul>
        <p>We reserve the right to correct errors or update product information.</p>

        <h3>2.4 Product Orders</h3>
        <p>Orders submitted through our website or other approved channels are subject to acceptance and confirmation by the Company.</p>
        <p>An order acknowledgement does not necessarily constitute final acceptance.</p>
        <p>We reserve the right to reject or cancel orders in cases involving:</p>
        <ul><li>Incorrect product or pricing information.</li><li>Product unavailability.</li><li>Payment-related issues.</li><li>Suspected fraudulent activity.</li><li>Delivery restrictions.</li><li>Regulatory or legal requirements.</li></ul>
        <p>Where payment has already been received for an order cancelled by us, an eligible refund will be processed.</p>

        <h3>2.5 Pricing and Taxes</h3>
        <p>All product prices, where displayed, shall be communicated in Indian Rupees (INR).</p>
        <p>Applicable taxes, including GST, shall be charged as per prevailing law.</p>
        <p>Shipping, handling or other applicable charges will be disclosed before order confirmation.</p>

        <h3>2.6 Payments</h3>
        <p>Customers may use the payment methods made available on the website.</p>
        <p>Payments are subject to verification and processing by the relevant payment service provider.</p>
        <p>AGRIAGROW PRIVATE LIMITED does not request customers to share their UPI PIN, OTP or banking passwords.</p>

        <h3>2.7 Customer Responsibilities</h3>
        <p>Customers agree to:</p>
        <ul><li>Provide correct contact and delivery information.</li><li>Use products according to their intended purpose.</li><li>Follow product labels and feeding instructions.</li><li>Store products under the recommended conditions.</li><li>Avoid unlawful or fraudulent use of the website.</li><li>Provide accurate information when submitting enquiries or orders.</li></ul>

        <h3>2.8 Distributor and Dealer Relationships</h3>
        <p>Distributor, dealer and business partnership enquiries are subject to separate commercial discussions and written agreements.</p>
        <p>Submission of an enquiry does not automatically establish a distributor, dealer, agency or franchise relationship.</p>
        <p>Any commercial rights, territory, pricing, commission or payment terms shall be governed by a separate written agreement.</p>

        <h3>2.9 Intellectual Property</h3>
        <p>All website content, including logos, trademarks, text, photographs, graphics, designs and other materials, belongs to AGRIAGROW PRIVATE LIMITED or its respective licensors, unless otherwise stated.</p>
        <p>Unauthorised copying, reproduction, distribution or commercial use is prohibited.</p>

        <h3>2.10 Limitation of Liability</h3>
        <p>To the extent permitted by applicable law, the Company shall not be responsible for indirect or consequential losses arising from the improper use, storage or handling of products.</p>
        <p>Nothing in these terms excludes liability that cannot legally be excluded, including applicable statutory consumer rights.</p>

        <h3>2.11 Force Majeure</h3>
        <p>The Company shall not be held responsible for delays or failures caused by circumstances beyond its reasonable control, including natural disasters, floods, transportation disruptions, government restrictions, strikes or other unforeseen events.</p>

        <h3>2.12 Governing Law</h3>
        <p>These Terms &amp; Conditions shall be governed by the laws of India.</p>
        <p>Subject to applicable consumer protection laws and jurisdictional rules, disputes shall be subject to the competent courts in Jharkhand.</p>

        <h3>2.13 Contact</h3>
        <p>AGRIAGROW PRIVATE LIMITED</p>
        <p>Email: agriagrowteam@gmail.com</p>
        <p>Phone: +91 9771784371</p>
      </section>
    </div>
  );
}
