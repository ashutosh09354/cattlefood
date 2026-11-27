import { Link } from "react-router-dom";
import SEO from "../components/SEO.jsx";

export default function GrievancePolicy() {
  return (
    <div className="ab-page">
      <SEO
        title="Grievance Redressal Policy - AGRIAGROW PRIVATE LIMITED"
        description="How to submit and escalate complaints to AGRIAGROW PRIVATE LIMITED."
      />

      <nav className="ab-breadcrumb" aria-label="Breadcrumb">
        <Link to="/">Home</Link><span>/</span>
        <Link to="/privacy">Privacy Center</Link><span>/</span>
        <span style={{ color: "var(--orange)", fontWeight: 600 }}>Grievance Redressal Policy</span>
      </nav>

      <section className="pnl" aria-labelledby="grievance-policy-title">
        <h1 id="grievance-policy-title" style={{ marginTop: 0 }}>GRIEVANCE REDRESSAL POLICY</h1>
        <p>Last Updated: 27 November 2026</p>

        <h3>8.1 Introduction</h3>
        <p>AGRIAGROW PRIVATE LIMITED is committed to addressing customer concerns in a transparent and timely manner.</p>
        <p>Customers, website visitors, dealers and business partners may raise complaints regarding our products, services, orders or website operations.</p>

        <h3>8.2 Grievance Officer</h3>
        <p>Grievance Officer</p>
        <p>AGRIAGROW PRIVATE LIMITED</p>
        <p>Email: agriagrowteam@gmail.com</p>
        <p>Phone: +91 9771784371</p>
        <p>The Company&apos;s designated Grievance Officer details, including the officer&apos;s name, shall be displayed on the website.</p>

        <h3>8.3 Types of Complaints</h3>
        <p>Customers may raise complaints relating to:</p>
        <ul><li>Product quality.</li><li>Damaged or incorrect products.</li><li>Missing quantity.</li><li>Order delays.</li><li>Payment issues.</li><li>Refund and cancellation.</li><li>Delivery-related problems.</li><li>Privacy and personal information.</li><li>Website functionality.</li><li>Other customer service matters.</li></ul>

        <h3>8.4 Complaint Submission Process</h3>
        <p>Customers should send an email containing:</p>
        <ol><li>Full name.</li><li>Mobile number.</li><li>Order or invoice number, where applicable.</li><li>Description of the complaint.</li><li>Supporting photographs or documents, where relevant.</li></ol>
        <p>Complaints should be sent to agriagrowteam@gmail.com.</p>

        <h3>8.5 Acknowledgement</h3>
        <p>We will acknowledge receipt of consumer grievances within 48 hours of receiving the complaint.</p>

        <h3>8.6 Resolution Timeline</h3>
        <p>We aim to resolve complaints as quickly as possible.</p>
        <p>Consumer grievances will be addressed within the period prescribed under applicable law, including the applicable one-month grievance redressal requirement for e-commerce entities.</p>
        <p>Where further investigation is required, customers will be informed of the status.</p>

        <h3>8.7 Escalation</h3>
        <p>If a customer is not satisfied with the initial response, the matter may be escalated by writing to the same email address with the subject:</p>
        <p>Escalation – Customer Grievance</p>
        <p>The complaint will be reviewed by the Company&apos;s designated management representative.</p>

        <h3>8.8 Contact</h3>
        <p>AGRIAGROW PRIVATE LIMITED</p>
        <p>Email: agriagrowteam@gmail.com</p>
        <p>Phone: +91 9771784371</p>
      </section>
    </div>
  );
}
