import { useState } from "react";
import { Link } from "react-router-dom";
import SEO from "../components/SEO.jsx";
import Icon from "../components/Icon.jsx";
import { useStore } from "../context/StoreContext.jsx";

export default function Contact() {
  const { toast } = useStore();
  const [f, setF] = useState({
    name: "",
    phone: "",
    email: "",
    inquiryType: "Feed Ration & Nutrition Advice",
    livestock: "Dairy Cattle",
    message: "",
  });
  const [submitting, setSubmitting] = useState(false);

  const set = (k) => (e) => setF({ ...f, [k]: e.target.value });

  const livestockTypes = ["Dairy Cattle", "Murrah Buffalo", "Calf & Heifer", "Poultry & Goat"];

  const submit = (ev) => {
    ev.preventDefault();
    if (f.name.trim().length < 2) {
      return toast("Please enter your full name.");
    }
    if (!/^\d{10}$/.test(f.phone.replace(/\D/g, ""))) {
      return toast("Please enter a valid 10-digit mobile number.");
    }
    if (!/^\S+@\S+\.\S+$/.test(f.email)) {
      return toast("Please enter a valid email address.");
    }
    if (f.message.trim().length < 6) {
      return toast("Please enter a brief message describing your query.");
    }

    setSubmitting(true);
    setTimeout(() => {
      setSubmitting(false);
      toast("Thank you! Your enquiry has been received.");
      setF({
        name: "",
        phone: "",
        email: "",
        inquiryType: "Feed Ration & Nutrition Advice",
        livestock: "Dairy Cattle",
        message: "",
      });
    }, 600);
  };

  return (
    <div className="ct-page">
      <SEO
        title="Contact Us - AGRIAGROW PRIVATE LIMITED"
        description="Contact AGRIAGROW PRIVATE LIMITED for product, order, delivery and business enquiries."
      />

      {/* Breadcrumb Navigation */}
      <nav className="ab-breadcrumb" aria-label="Breadcrumb">
        <Link to="/">Home</Link>
        <span>/</span>
        <span style={{ color: "var(--orange)", fontWeight: 600 }}>Contact Us</span>
      </nav>

      {/* Hero Header */}
      <div className="ct-hero">
        <div className="ab-badge">
          <Icon name="phone" size={15} />
          <span>AGRIAGROW PRIVATE LIMITED Customer Support</span>
        </div>
        <h1>
          Contact <span>AGRIAGROW PRIVATE LIMITED</span>
        </h1>
        <p className="ct-hero-sub">
          We welcome enquiries from customers, farmers, retailers, distributors, dealers and business partners. Contact us about animal feed, product details, orders, delivery and support.
        </p>
      </div>

      {/* Quick Contact Cards */}
      <section className="ct-cards" aria-label="Direct Contact Channels">
        <div className="ct-card">
          <div className="ct-card-icon">
            <Icon name="phone" size={22} />
          </div>
          <h3>Customer Support Phone</h3>
          <p>Call AGRIAGROW PRIVATE LIMITED for customer and business enquiries.</p>
          <a href="tel:+919771784371">+91 9771784371</a>
        </div>

        <div className="ct-card">
          <div className="ct-card-icon">
            <Icon name="mail" size={22} />
          </div>
          <h3>Email</h3>
          <p>Send your questions and enquiries to our support team.</p>
          <a href="mailto:agriagrowteam@gmail.com">agriagrowteam@gmail.com</a>
        </div>

        <div className="ct-card">
          <div className="ct-card-icon">
            <Icon name="users" size={22} />
          </div>
          <h3>For Enquiries Regarding</h3>
          <p>Animal feed, cattle feed, animal nutrition products, pricing, bulk orders, dealer and distributor opportunities, product quality, complaints, orders and delivery.</p>
        </div>

        <div className="ct-card">
          <div className="ct-card-icon">
            <Icon name="mapPin" size={22} />
          </div>
          <h3>Registered Office</h3>
          <p>2/3, At- Raja Bangla, Hazaribagh, Hazaribagh, Hazaribag – 825301, Jharkhand, India.</p>
        </div>
      </section>

      {/* Split Form & Advisory Section */}
      <div className="ct-split">
        {/* Contact / Inquiry Form */}
        <div className="ct-form-card">
          <h2>Send Us a Message</h2>
          <p>Fill in your details below and a feed specialist will reach out shortly.</p>

          <form onSubmit={submit}>
            <div className="ct-grid-two">
              <div className="ct-field">
                <label htmlFor="ct-name">
                  Full Name <span>*</span>
                </label>
                <input
                  id="ct-name"
                  type="text"
                  placeholder="e.g. Ramesh Yadav"
                  value={f.name}
                  onChange={set("name")}
                  required
                />
              </div>

              <div className="ct-field">
                <label htmlFor="ct-phone">
                  Mobile Number <span>*</span>
                </label>
                <input
                  id="ct-phone"
                  type="tel"
                  placeholder="10-digit mobile number"
                  value={f.phone}
                  onChange={set("phone")}
                  required
                />
              </div>
            </div>

            <div className="ct-field">
              <label htmlFor="ct-email">
                Email Address <span>*</span>
              </label>
              <input
                id="ct-email"
                type="email"
                placeholder="name@example.com"
                value={f.email}
                onChange={set("email")}
                required
              />
            </div>

            <div className="ct-field">
              <label htmlFor="ct-type">Inquiry Purpose</label>
              <select id="ct-type" value={f.inquiryType} onChange={set("inquiryType")}>
                <option value="Feed Ration & Nutrition Advice">Custom Feed Ration & Nutrition Advice</option>
                <option value="Bulk Farm / Cooperative Order">Bulk Farm / Cooperative Order (50+ Bags)</option>
                <option value="Product Details & Pricing">Product Details & Pricing Inquiry</option>
                <option value="Dealership & Distribution">Dealership / Rural Distributor Application</option>
                <option value="Order Tracking & Logistics">Existing Order Tracking & Logistics</option>
              </select>
            </div>

            <div className="ct-field">
              <label>Primary Livestock Focus</label>
              <div className="ct-pills">
                {livestockTypes.map((t) => (
                  <button
                    type="button"
                    key={t}
                    className={`ct-pill ${f.livestock === t ? "on" : ""}`}
                    onClick={() => setF({ ...f, livestock: t })}
                  >
                    {t}
                  </button>
                ))}
              </div>
            </div>

            <div className="ct-field" style={{ marginTop: 12 }}>
              <label htmlFor="ct-message">
                Message / Herd Details <span>*</span>
              </label>
              <textarea
                id="ct-message"
                rows={4}
                placeholder="Share your current daily milk yield, number of animals, or any specific health or nutrition questions..."
                value={f.message}
                onChange={set("message")}
                required
              />
            </div>

            <button type="submit" className="btn ct-form-btn" disabled={submitting}>
              {submitting ? "Sending..." : "Submit Inquiry"} <Icon name="arrow" size={16} />
            </button>

            <small style={{ display: "block", textAlign: "center", color: "var(--muted)", marginTop: 14 }}>
              🔒 Your information is confidential. We will never share your details.
            </small>
          </form>
        </div>

        {/* Right Info Column */}
        <div className="ct-info-col">
          <div className="ct-info-card warm">
            <h3><Icon name="shield" size={20} /> Company Information</h3>
            <p><strong>AGRIAGROW PRIVATE LIMITED</strong></p>
            <p>Registered Office: 2/3, At- Raja Bangla, Hazaribagh, Hazaribagh, Hazaribag – 825301, Jharkhand, India.</p>
            <p>Customer Support: +91 9771784371</p>
            <p>Email: agriagrowteam@gmail.com</p>
          </div>

          <div className="ct-info-card">
            <h3><Icon name="users" size={20} /> Business Enquiries</h3>
            <p>Contact us about product pricing, bulk orders, dealer and distributor opportunities, product quality, complaints, orders and delivery support.</p>
          </div>
        </div>
      </div>

      {/* Frequently Asked Questions */}
      <section className="ct-faq" aria-label="Frequently Asked Questions">
        <div className="ct-faq-header">
          <span className="ab-story-badge">Got Questions?</span>
          <h2>Frequently Asked Questions</h2>
          <p>Quick answers to common questions about feed ordering, transition, and delivery.</p>
        </div>

        <div className="ct-faq-grid">
          <div className="ct-faq-item">
            <h4>
              <Icon name="helpCircle" size={18} /> How quickly will my feed be delivered?
            </h4>
            <p>
              Delivery availability and estimated timelines are confirmed during order placement and may vary by location and product availability.
            </p>
          </div>

          <div className="ct-faq-item">
            <h4>
              <Icon name="helpCircle" size={18} /> How should I transition animals to this feed?
            </h4>
            <p>
              Follow the feeding instructions provided on the applicable product label. For specialised nutritional requirements, consult a qualified veterinarian or animal nutritionist.
            </p>
          </div>

          <div className="ct-faq-item">
            <h4>
              <Icon name="helpCircle" size={18} /> What payment methods are accepted?
            </h4>
            <p>
              Available payment methods are shown during checkout or communicated before order confirmation.
            </p>
          </div>

          <div className="ct-faq-item">
            <h4>
              <Icon name="helpCircle" size={18} /> How do I become an authorized local dealer?
            </h4>
            <p>
              Select "Dealership / Rural Distributor Application" in the contact form or contact us at +91 9771784371 or agriagrowteam@gmail.com.
            </p>
          </div>
        </div>
      </section>
    </div>
  );
}
