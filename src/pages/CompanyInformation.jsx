import { Link } from "react-router-dom";
import SEO from "../components/SEO.jsx";

export default function CompanyInformation() {
  return (
    <div className="ab-page">
      <SEO
        title="Contact Us & Company Information - AGRIAGROW PRIVATE LIMITED"
        description="Contact details, registered office and business information for AGRIAGROW PRIVATE LIMITED."
      />

      <nav className="ab-breadcrumb" aria-label="Breadcrumb">
        <Link to="/">Home</Link><span>/</span>
        <Link to="/privacy">Privacy Center</Link><span>/</span>
        <span style={{ color: "var(--orange)", fontWeight: 600 }}>Contact Us &amp; Company Information</span>
      </nav>

      <section className="pnl" aria-labelledby="company-information-title">
        <h1 id="company-information-title" style={{ marginTop: 0 }}>10. CONTACT US &amp; COMPANY<br />INFORMATION</h1>
        <p>AGRIAGROW PRIVATE LIMITED</p>
        <p>We welcome enquiries from customers, farmers, retailers, distributors, dealers and business partners.</p>

        <h3>Registered Office</h3>
        <p>2/3, At- Raja Bangla, Hazaribagh, Hazaribagh, Hazaribag – 825301, Jharkhand, India.</p>

        <h3>Business Information</h3>
        <p>Legal Name: AGRIAGROW PRIVATE LIMITED</p>
        <p>Trade Name: AGRIAGROW PRIVATE LIMITED</p>
        <p>Constitution: Private Limited Company</p>
        <p>GSTIN: 20ABGCA1863R1ZG</p>

        <h3>Customer Support</h3>
        <p>Phone: +91 9771784371</p>
        <p>Email: agriagrowteam@gmail.com</p>

        <h3>For Enquiries Regarding</h3>
        <ul><li>Animal Feed.</li><li>Cattle Feed.</li><li>Animal Nutrition Products.</li><li>Product Pricing.</li><li>Bulk Orders.</li><li>Dealer and Distributor Opportunities.</li><li>Product Quality and Complaints.</li><li>Order and Delivery Support.</li></ul>
        <p>Our team will assist with your enquiry during business working hours.</p>

        <h2>GENERAL POLICY UPDATES</h2>
        <p>AGRIAGROW PRIVATE LIMITED reserves the right to revise, modify or update these website policies from time to time to reflect changes in business operations, products, services or applicable laws.</p>
        <p>Any revised policy will be published on the website with its updated revision date.</p>
        <p>Users are encouraged to review the policies periodically.</p>
        <p>For all policy-related communications:</p>
        <p>AGRIAGROW PRIVATE LIMITED</p>
        <p>Email: agriagrowteam@gmail.com</p>
        <p>Phone: +91 9771784371</p>
        <p>Registered Address:</p>
        <p>2/3, At- Raja Bangla, Hazaribagh, Hazaribagh, Hazaribag – 825301, Jharkhand, India.</p>
        <p>GSTIN: 20ABGCA1863R1ZG</p>
      </section>
    </div>
  );
}
