import { Link } from "react-router-dom";
import SEO from "../components/SEO.jsx";

const policies = [
  {
    number: 1,
    title: "Terms & Conditions",
    description: "Rules governing access to and use of AGRIAGROW PRIVATE LIMITED.",
    to: "/terms",
  },
  {
    number: 2,
    title: "Privacy Policy",
    description: "How information may be collected, used, and shared.",
    to: "/privacy/policy",
  },
  {
    number: 3,
    title: "Shipping & Delivery Policy",
    description: "Information about order processing, shipping and delivery.",
    to: "/shipping-delivery",
  },
  {
    number: 4,
    title: "Return & Refund Policy",
    description: "Information about return, replacement and refund requests.",
    to: "/returns-refunds",
  },
  {
    number: 5,
    title: "Cancellation Policy",
    description: "Information about order cancellations and refunds for cancelled orders.",
    to: "/cancellation-policy",
  },
  {
    number: 6,
    title: "Disclaimer",
    description: "General information about products, animal nutrition and external links.",
    to: "/disclaimer",
  },
  {
    number: 7,
    title: "Cookie Policy",
    description: "Information about cookies and similar technologies used on the website.",
    to: "/cookie-policy",
  },
  {
    number: 8,
    title: "Grievance Redressal Policy",
    description: "How to submit a complaint and request its review or escalation.",
    to: "/grievance-redressal",
  },
  {
    number: 9,
    title: "Product Quality & Liability Policy",
    description: "Product standards, quality complaints and liability information.",
    to: "/product-quality-liability",
  },
  {
    number: 10,
    title: "Contact Us & Company Information",
    description: "Registered office, business details and customer support contacts.",
    to: "/company-information",
  },
];

export default function PrivacyCenter() {
  return (
    <div className="legal-center">
      <SEO
        title="Privacy Center - AGRIAGROW PRIVATE LIMITED"
        description="Access AGRIAGROW PRIVATE LIMITED legal policies in one place."
      />

      <header className="legal-center-hero">
        <div className="legal-center-inner">
          <nav className="legal-center-breadcrumb" aria-label="Breadcrumb">
            <Link to="/">Home</Link>
            <span aria-hidden="true">›</span>
            <span>Privacy Center</span>
          </nav>
          <h1>Privacy Center</h1>
          <p>Access AGRIAGROW PRIVATE LIMITED&apos;s legal policies in one place.</p>
        </div>
      </header>

      <main className="legal-center-main">
        <h2>Legal policies</h2>
        <p className="legal-center-intro">Read the policies that apply to using AGRIAGROW PRIVATE LIMITED and its platform services.</p>
        <div className="legal-policy-grid">
          {policies.map((policy) => (
            <article className="legal-policy-card" key={policy.number}>
              <h3>{policy.number}. {policy.title}</h3>
              <p>{policy.description}</p>
              <Link to={policy.to}>Read policy</Link>
            </article>
          ))}
        </div>
      </main>
    </div>
  );
}
