import { Link } from "react-router-dom";
import SEO from "../components/SEO.jsx";

export default function Disclaimer() {
  return (
    <div className="ab-page">
      <SEO
        title="Disclaimer - AGRIAGROW PRIVATE LIMITED"
        description="General, animal nutrition and product information disclaimer for AGRIAGROW PRIVATE LIMITED."
      />

      <nav className="ab-breadcrumb" aria-label="Breadcrumb">
        <Link to="/">Home</Link><span>/</span>
        <Link to="/privacy">Privacy Center</Link><span>/</span>
        <span style={{ color: "var(--orange)", fontWeight: 600 }}>Disclaimer</span>
      </nav>

      <section className="pnl" aria-labelledby="disclaimer-title">
        <h1 id="disclaimer-title" style={{ marginTop: 0 }}>6. DISCLAIMER</h1>
        <p>Last Updated: 27 November 2026</p>

        <h3>6.1 General Information</h3>
        <p>The information available on the AGRIAGROW PRIVATE LIMITED website is provided for general informational and business purposes.</p>
        <p>We make reasonable efforts to ensure that website information is accurate and updated.</p>
        <p>However, we do not guarantee that every description, image, specification or statement will remain error-free at all times.</p>

        <h3>6.2 Animal Feed and Nutrition Disclaimer</h3>
        <p>Animal feed requirements may vary depending on:</p>
        <ul><li>Animal species.</li><li>Breed and age.</li><li>Body weight.</li><li>Milk production.</li><li>Health condition.</li><li>Pregnancy and lactation stage.</li><li>Environmental conditions.</li><li>Existing feeding practices.</li></ul>
        <p>Customers should follow the product label and recommended feeding instructions.</p>
        <p>For specialised nutritional requirements, customers should consult a qualified veterinarian or animal nutritionist.</p>

        <h3>6.3 No Veterinary Advice</h3>
        <p>Information provided on our website should not be treated as a substitute for professional veterinary advice, diagnosis or treatment.</p>
        <p>Our products are intended for their stated purposes and should not be considered medicines or treatments unless expressly authorised and labelled as such.</p>

        <h3>6.4 Product Storage and Handling</h3>
        <p>Customers are responsible for storing products according to the instructions provided on the product packaging.</p>
        <p>Improper storage, exposure to moisture, contamination or unsuitable environmental conditions may affect product quality.</p>

        <h3>6.5 Product Results</h3>
        <p>Animal health, milk production, growth and other outcomes depend on several factors.</p>
        <p>The Company does not guarantee specific animal performance or production results merely through the use of any product.</p>

        <h3>6.6 External Links</h3>
        <p>Our website may contain links to third-party websites. We do not control or guarantee the accuracy, security or content of external websites.</p>

        <h3>6.7 Limitation</h3>
        <p>Nothing in this disclaimer limits any consumer right or legal protection that cannot be excluded under applicable law.</p>

        <h3>6.8 Contact</h3>
        <p>Email: agriagrowteam@gmail.com</p>
        <p>Phone: +91 9771784371</p>
      </section>
    </div>
  );
}
