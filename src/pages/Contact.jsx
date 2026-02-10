import {
  FaMapMarkerAlt,
  FaPhone,
  FaEnvelope,
  FaInstagram,
  FaFacebook,
} from "react-icons/fa";

function Contact() {
  return (
    <div className="page-container">
      <h1 className="page-title">Contact Us</h1>
      <p className="page-subtitle">Let's build something together.</p>

      <div className="contact-layout">
        {/* CONTACT INFO */}
        <div className="contact-info">
          <h3>Get in touch</h3>

          <p>
            <FaMapMarkerAlt /> Salem, Tamil Nadu, India
          </p>
          <p>
            <FaPhone /> +91 98765 43210
          </p>
          <p>
            <FaEnvelope /> Valthukal@email.com
          </p>
          <p>
            <FaInstagram /> instagram.com/Valthukal
          </p>
          <p>
            <FaFacebook /> facebook.com/Valthukal
          </p>
        </div>

        {/* CONTACT FORM */}
        <form className="contact-form">
          <input type="text" placeholder="Your Name" required />
          <input type="email" placeholder="Your Email" required />
          <textarea placeholder="Your Message" rows="5" />
          <button className="primary-btn">Send Message</button>
        </form>
      </div>
    </div>
  );
}

export default Contact;
