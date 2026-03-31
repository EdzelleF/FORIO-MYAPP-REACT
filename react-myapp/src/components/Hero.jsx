function Hero() {
  return (
    <section id="home" className="py-20 lg:py-28">
      <div className="container grid items-center gap-12 lg:grid-cols-2">
        <div>
          <p className="font-semibold uppercase tracking-wide text-blue-600">
            About Our Program
          </p>
          <h1 className="title">We Deliver Innovative Solutions</h1>
          <p className="mb-8 max-w-xl">
            Founded in 2025, we help businesses transform their ideas into
            reality through technology, design, and strategic digital solutions
            that produce measurable results.
          </p>

          <div className="flex flex-col gap-4 sm:flex-row">
            <a href="#about" className="btn btn--blue">
              Learn More
            </a>
            <a href="#contact" className="btn btn--gray">
              Contact Us
            </a>
          </div>
        </div>

        <div>
          <img
            src="/images/banner-home.webp"
            alt="Hero"
            className="w-full rounded-2xl shadow-lg"
            onError={(e) => {
              e.currentTarget.src =
                "https://placehold.co/900x600?text=Hero+Image";
            }}
          />
        </div>
      </div>
    </section>
  );
}

export default Hero;