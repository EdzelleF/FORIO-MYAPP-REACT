function About() {
  return (
    <section id="about" className="py-20">
      <div className="container grid items-center gap-12 lg:grid-cols-2">
        <div>
          <img
            src="/images/about-home.webp"
            alt="About our company"
            className="w-full rounded-2xl shadow-lg"
            onError={(e) => {
              e.currentTarget.src =
                "https://placehold.co/900x650?text=About+Image";
            }}
          />
        </div>

        <div>
          <h2 className="title">About Our Company</h2>
          <p className="mb-6">
            We help businesses build a stronger digital presence through
            strategy, design, and development. Our focus is on creating
            websites and experiences that are clear, modern, and effective.
          </p>

          <ul className="mb-8">
            <li>
              <span>✓</span>
              <span>Strong focus on conversion and user experience</span>
            </li>
            <li>
              <span>✓</span>
              <span>Professional design and development workflow</span>
            </li>
            <li>
              <span>✓</span>
              <span>Support for modern brands and growing businesses</span>
            </li>
          </ul>

          <a href="#contact" className="btn btn--blue">
            Learn More About Us
          </a>
        </div>
      </div>
    </section>
  );
}

export default About;