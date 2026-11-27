import { Link } from "react-router-dom";
import SEO from "../components/SEO.jsx";

export default function ProductQualityPolicy() {
  return (
    <div className="ab-page">
      <SEO
        title="Product Quality & Liability Policy - AGRIAGROW PRIVATE LIMITED"
        description="Product standards, quality complaints and liability policy for AGRIAGROW PRIVATE LIMITED."
      />

      <nav className="ab-breadcrumb" aria-label="Breadcrumb">
        <Link to="/">Home</Link><span>/</span>
        <Link to="/privacy">Privacy Center</Link><span>/</span>
        <span style={{ color: "var(--orange)", fontWeight: 600 }}>Product Quality &amp; Liability Policy</span>
      </nav>

      <section className="pnl" aria-labelledby="product-quality-title">
        <h1 id="product-quality-title" style={{ marginTop: 0 }}>9. PRODUCT QUALITY &amp; LIABILITY<br />POLICY</h1>
        <p>Last Updated: 27 November 2026</p>

        <h3>9.1 Quality Commitment</h3>
        <p>AGRIAGROW PRIVATE LIMITED is committed to providing animal feed, cattle feed and related products that meet the applicable product specifications and quality requirements.</p>

        <h3>9.2 Product Standards</h3>
        <p>Products shall be manufactured, sourced, packaged, stored and supplied in accordance with the standards and regulatory requirements applicable to the particular product category.</p>
        <p>Where a product is subject to mandatory certification, labelling or testing requirements, the Company shall comply with the applicable requirements before offering that product for sale.</p>

        <h3>9.3 Product Labelling</h3>
        <p>Customers should refer to the individual product packaging for information including, where applicable:</p>
        <ul><li>Product name.</li><li>Intended animal category.</li><li>Net quantity.</li><li>Nutritional composition.</li><li>Batch or lot number.</li><li>Manufacturing date.</li><li>Expiry or best-before information.</li><li>Manufacturer or packer details.</li><li>Storage instructions.</li><li>Feeding directions.</li><li>Applicable certification and regulatory declarations.</li></ul>

        <h3>9.4 Quality Complaints</h3>
        <p>Customers may contact us if they identify:</p>
        <ul><li>Unusual smell or appearance.</li><li>Packaging damage.</li><li>Moisture or contamination.</li><li>Incorrect product composition as represented.</li><li>Expired product.</li><li>Other suspected quality issues.</li></ul>
        <p>Customers should retain the product packaging, batch details and relevant evidence for investigation.</p>

        <h3>9.5 Product Investigation</h3>
        <p>The Company may review complaints through:</p>
        <ul><li>Batch information.</li><li>Manufacturing or supplier records.</li><li>Product photographs.</li><li>Retained samples, where available.</li><li>Laboratory testing, where necessary.</li></ul>
        <p>Appropriate corrective action will be taken based on the investigation and applicable law.</p>

        <h3>9.6 Customer Responsibilities</h3>
        <p>Customers should:</p>
        <ul><li>Purchase products from authorised sources.</li><li>Check the product label before use.</li><li>Follow feeding instructions.</li><li>Store products appropriately.</li><li>Avoid feeding expired or visibly contaminated products.</li><li>Consult a veterinarian or animal nutritionist where necessary.</li></ul>

        <h3>9.7 Liability</h3>
        <p>The Company shall be responsible for product-related obligations to the extent required by applicable law.</p>
        <p>Nothing in this policy excludes statutory liability for defective products, unsafe goods, misrepresentation or other legally actionable conduct.</p>

        <h3>9.8 Contact</h3>
        <p>Email: agriagrowteam@gmail.com</p>
        <p>Phone: +91 9771784371</p>
      </section>
    </div>
  );
}
