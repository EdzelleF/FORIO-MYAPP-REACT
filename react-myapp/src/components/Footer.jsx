function Footer() {
  return (
    <footer className="bg-slate-950 py-16">
      <div className="container grid gap-10 md:grid-cols-2 xl:grid-cols-4">
        <div>
          <div className="mb-4 flex items-center gap-2 text-xl font-bold text-white">
            <img
              src="/images/logo.png"
              alt="MyApp logo"
              className="h-10 w-10 object-contain"
              onError={(e) => {
                e.currentTarget.style.display = "none";
              }}
            />
            <span>MyApp</span>
          </div>
          <p className="text-white/60">
            We create digital experiences that help businesses grow and succeed
            in the modern world.
          </p>
        </div>

        <div>
          <h5>Quick Links</h5>
          <ul className="footerLink">
            <li>
              <a href="#home">Home</a>
            </li>
            <li>
              <a href="#about">About</a>
            </li>
            <li>
              <a href="#services">Services</a>
            </li>
            <li>
              <a href="#contact">Contact</a>
            </li>
          </ul>
        </div>

        <div>
          <h5>Services</h5>
          <ul className="footerLink">
            <li>Web Development</li>
            <li>UI/UX Design</li>
            <li>SEO Optimization</li>
          </ul>
        </div>

        <div>
          <h5>Contact Us</h5>
          <div className="footerDetail">
            <span>📍</span>
            <span>123 Business Avenue, San Francisco, CA 94107</span>
          </div>
          <div className="footerDetail">
            <span>📞</span>
            <span>+1 (555) 123-4567</span>
          </div>
          <div className="footerDetail">
            <span>✉️</span>
            <span>hello@myapp.com</span>
          </div>
        </div>
      </div>

      <div className="container mt-10 border-t border-white/10 pt-6 text-sm text-white/50">
        © 2025 MyApp. All rights reserved.
      </div>
    </footer>
  );
}

export default Footer;