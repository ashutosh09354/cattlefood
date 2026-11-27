import { Link } from "react-router-dom";
import SEO from "../components/SEO.jsx";

export default function PrivacyPolicy() {
  return (
    <div className="ab-page">
      <SEO
        title="Privacy Policy - AGRIAGROW PRIVATE LIMITED"
        description="Learn how AGRIAGROW PRIVATE LIMITED collects, uses, stores, processes and protects personal information."
      />

      <nav className="ab-breadcrumb" aria-label="Breadcrumb">
        <Link to="/">Home</Link><span>/</span>
        <Link to="/privacy">Privacy Center</Link><span>/</span>
        <span style={{ color: "var(--orange)", fontWeight: 600 }}>Privacy Policy</span>
      </nav>

      <section className="pnl" aria-labelledby="privacy-policy-title">
        <h1 id="privacy-policy-title" style={{ marginTop: 0 }}>PRIVACY POLICY</h1>
        <p>Last Updated: 27 November 2026</p>

        <h3>1.1 Introduction</h3>
        <p>AGRIAGROW PRIVATE LIMITED ("Company", "we", "our" or "us") respects the privacy of visitors, customers, distributors, dealers and business partners who access our website or communicate with us.</p>
        <p>This Privacy Policy explains how we collect, use, store, process and protect personal information when you visit our website, enquire about our products or purchase animal feed, cattle feed and related products.</p>
        <p>By accessing our website or submitting your information, you acknowledge the practices described in this policy.</p>

        <h3>1.2 Information We Collect</h3>
        <p>We may collect the following information:</p>
        <p><strong>A. Personal Information</strong></p>
        <ul><li>Full name</li><li>Mobile number</li><li>Email address</li><li>Residential or business address</li><li>Delivery address</li><li>Contact details provided through enquiry forms</li></ul>
        <p><strong>B. Business Information</strong></p>
        <ul><li>Business or shop name</li><li>GSTIN, where applicable</li><li>Business address</li><li>Distributor or dealer details</li><li>Purchase and order information</li></ul>
        <p><strong>C. Transaction Information</strong></p>
        <ul><li>Order details</li><li>Payment status</li><li>Invoice details</li><li>Refund and cancellation records</li></ul>
        <p>We do not intend to collect or store complete debit card, credit card, UPI PIN or banking passwords.</p>
        <p><strong>D. Technical Information</strong></p>
        <ul><li>IP address</li><li>Browser type</li><li>Device information</li><li>Website usage information</li><li>Cookies and similar technologies</li></ul>

        <h3>1.3 Purpose of Collecting Information</h3>
        <p>We collect information for the following purposes:</p>
        <ol>
          <li>Processing product enquiries and orders.</li><li>Delivering purchased products.</li><li>Providing customer support.</li>
          <li>Managing distributor and dealer relationships.</li><li>Sending order updates and important notifications.</li>
          <li>Processing payments, refunds and cancellations.</li><li>Improving website functionality and customer experience.</li>
          <li>Preventing fraudulent activities.</li><li>Maintaining business, accounting and tax records.</li>
          <li>Complying with applicable laws and regulations.</li>
        </ol>
        <p>Marketing communications will be sent subject to applicable consent and communication requirements.</p>

        <h3>1.4 Sharing of Information</h3>
        <p>We may share necessary information with:</p>
        <ul><li>Delivery and logistics partners.</li><li>Payment gateway providers.</li><li>Technology and website service providers.</li><li>Accounting and professional service providers.</li><li>Government authorities where legally required.</li></ul>
        <p>We do not sell customers&apos; personal information to third parties.</p>

        <h3>1.5 Data Security</h3>
        <p>We implement reasonable technical and organisational safeguards to protect personal information against unauthorised access, misuse, alteration, disclosure or destruction.</p>
        <p>However, no internet-based system can guarantee absolute security.</p>

        <h3>1.6 Data Retention</h3>
        <p>We retain personal information only for as long as reasonably necessary to fulfil the purposes described in this policy or to comply with applicable legal, accounting, tax and regulatory requirements.</p>

        <h3>1.7 Your Privacy Rights</h3>
        <p>Subject to applicable laws, you may:</p>
        <ul><li>Request access to your personal information.</li><li>Request correction of inaccurate information.</li><li>Request deletion where legally permissible.</li><li>Withdraw consent for consent-based processing.</li><li>Opt out of promotional communications.</li><li>Raise privacy-related complaints.</li></ul>
        <p>To exercise these rights, contact us at:</p>
        <p>Email: agriagrowteam@gmail.com</p>

        <h3>1.8 Third-Party Websites</h3>
        <p>Our website may contain links to third-party websites. We are not responsible for their privacy practices or content.</p>
        <p>Users are encouraged to review the privacy policies of those websites.</p>

        <h3>1.9 Changes to This Policy</h3>
        <p>We reserve the right to update this Privacy Policy from time to time. Changes will be published on this page with an updated revision date.</p>

        <h3>1.10 Contact Information</h3>
        <p>AGRIAGROW PRIVATE LIMITED</p>
        <p>2/3, At- Raja Bangla, Hazaribagh, Hazaribag – 825301, Jharkhand, India.</p>
        <p>Email: agriagrowteam@gmail.com</p>
        <p>Phone: +91 9771784371</p>
      </section>
    </div>
  );
}
