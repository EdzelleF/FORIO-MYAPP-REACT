function Services({ services }) {
  return (
    <section id="services" className="bg-gray-50 py-20 dark:bg-gray-950/40">
      <div className="container">
        <div className="mx-auto mb-12 max-w-2xl text-center">
          <h2 className="title">Our Web Services</h2>
          <p>Professional solutions tailored to boost your online presence</p>
        </div>

        <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
          {services.map((service) => (
            <article key={service.title} className="card">
              <img
                src={service.image}
                alt={service.title}
                onError={(e) => {
                  e.currentTarget.src =
                    "https://placehold.co/120x120?text=Icon";
                }}
              />
              <h3>{service.title}</h3>
              <p>{service.description}</p>
              <a href="#contact">{service.cta}</a>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Services;