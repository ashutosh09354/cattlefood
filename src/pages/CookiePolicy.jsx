import { Link } from "react-router-dom";
import SEO from "../components/SEO.jsx";

export default function CookiePolicy() {
  return (
    <div className="ab-page">
      <SEO
        title="Cookie Policy - AGRIAGROW PRIVATE LIMITED"
        description="Learn how AGRIAGROW PRIVATE LIMITED may use cookies and similar technologies on its website."
      />

      <nav className="ab-breadcrumb" aria-label="Breadcrumb">
        <Link to="/">Home</Link><span>/</span>
        <Link to="/privacy">Privacy Center</Link><span>/</span>
        <span style={{ color: "var(--orange)", fontWeight: 600 }}>Cookie Policy</span>
      </nav>

      <section className="pnl" aria-labelledby="cookie-policy-title">
        <h1 id="cookie-policy-title" style={{ marginTop: 0 }}>7. COOKIE POLICY</h1>
        <p>Last Updated: 27 November 2026</p>

        <h3>7.1 Introduction</h3>
        <p>This Cookie Policy explains how AGRIAGROW PRIVATE LIMITED may use cookies and similar technologies on its website.</p>
        <p>Cookies are small text files stored on a user&apos;s device when visiting a website.</p>

        <h3>7.2 Types of Cookies</h3>
        <p>Depending on the website functionality, we may use:</p>
        <p><strong>A. Essential Cookies</strong></p>
        <p>These cookies support basic website functions such as navigation, security and form submissions.</p>
        <p><strong>B. Performance Cookies</strong></p>
        <p>These cookies help us understand how visitors interact with our website and identify technical issues.</p>
        <p><strong>C. Functional Cookies</strong></p>
        <p>These cookies may remember user preferences and improve website usability.</p>
        <p><strong>D. Marketing Cookies</strong></p>
        <p>Where enabled and subject to applicable consent requirements, these cookies may help measure advertising effectiveness and deliver relevant promotional content.</p>

        <h3>7.3 Managing Cookies</h3>
        <p>Users may manage or disable cookies through their browser settings.</p>
        <p>Disabling certain cookies may affect some website features.</p>
        <p>Where required, we will seek appropriate consent before using non-essential cookies.</p>

        <h3>7.4 Third-Party Cookies</h3>
        <p>Third-party services integrated into our website may use their own cookies and tracking technologies.</p>
        <p>Their use will be governed by the relevant third-party privacy policies and applicable consent requirements.</p>

        <h3>7.5 Policy Updates</h3>
        <p>We may update this Cookie Policy from time to time.</p>

        <h3>7.6 Contact</h3>
        <p>Email: agriagrowteam@gmail.com</p>
        <p>Phone: +91 9771784371</p>
      </section>
    </div>
  );
}
