function ContactForm() {
  return (
    <section className="contact-section">

      <div className="contact-container">

        <div className="contact-left">
          <h1>Contact Temple</h1>

          <p>
            5/116, Vinayager kovil street Thulangampattu, 
            Ulundurpet Taluk, Periyasevalai post,
            Villupuram District, Tamil Nadu - 607209
          </p>

          <div className="contact-details">
            <p>📍 Thulangampattu, Villupuram, Tamil Nadu</p>
            <p>📞 +91 9159599506, 9159565668</p>
            <p>📧 srithillaivanam@gmail.com</p>
          </div>
        </div>

        <form className="contact-form">

          <input type="text" placeholder="Your Name" />

          <input type="email" placeholder="Email Address" />

          <input type="tel" placeholder="Mobile Number" />

          <textarea placeholder="Your Message"></textarea>

          <button type="submit">
            Send Message
          </button>

        </form>

      </div>

    </section>
  );
}

export default ContactForm;