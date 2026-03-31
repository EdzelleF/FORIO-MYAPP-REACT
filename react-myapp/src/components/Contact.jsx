function Contact() {
  return (
    <section id="contact" className="bg-gray-50 py-20 dark:bg-gray-950/40">
      <div className="container grid gap-10 lg:grid-cols-2">
        <div>
          <h2 className="title">Get In Touch</h2>

          <div className="contactDetail">
            <div>📍</div>
            <div>
              <h6>Address</h6>
              <p>123 Business Avenue</p>
              <p>San Francisco, CA 94107</p>
            </div>
          </div>

          <div className="contactDetail">
            <div>📞</div>
            <div>
              <h6>Phone</h6>
              <p>+1 (555) 123-4567</p>
            </div>
          </div>

          <div className="contactDetail">
            <div>✉️</div>
            <div>
              <h6>Email</h6>
              <p>hello@myapp.com</p>
            </div>
          </div>

          <div className="mt-8">
            <h6 className="mb-4">Business Hours</h6>
            <div className="space-y-3">
              <div className="contactHours">
                <span>Monday - Friday</span>
                <span>9:00 AM - 2:00 PM</span>
              </div>
              <div className="contactHours">
                <span>Saturday</span>
                <span>10:00 AM - 2:00 PM</span>
              </div>
              <div className="contactHours">
                <span>Sunday</span>
                <span>Closed</span>
              </div>
            </div>
          </div>
        </div>

        <div className="card">
          <form>
            <label>
              Full Name
              <input type="text" placeholder="Enter your full name" />
            </label>

            <label>
              Email Address
              <input type="email" placeholder="Enter your email address" />
            </label>

            <label>
              Message
              <textarea rows="5" placeholder="Write your message here"></textarea>
            </label>

            <button type="submit" className="btn btn--blue">
              Send Message
            </button>
          </form>
        </div>
      </div>
    </section>
  );
}

export default Contact;