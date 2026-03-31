function Testimonials({
  testimonials,
  currentTestimonial,
  activeSlide,
  setActiveSlide,
}) {
  return (
    <section className="bg-gray-50 py-20 dark:bg-gray-950/40">
      <div className="container max-w-4xl">
        <div className="mb-10 text-center">
          <h2 className="title">Client Testimonials</h2>
        </div>

        <div className="testimonialItem text-center">
          <img
            src={currentTestimonial.image}
            alt={currentTestimonial.name}
            onError={(e) => {
              e.currentTarget.src =
                "https://placehold.co/160x160?text=Client";
            }}
          />
          <p>"{currentTestimonial.quote}"</p>
          <h6>{currentTestimonial.name}</h6>
          <span className="text-sm">{currentTestimonial.role}</span>
        </div>

        <div className="mt-6 flex justify-center gap-2">
          {testimonials.map((_, index) => (
            <button
              key={index}
              onClick={() => setActiveSlide(index)}
              className={`h-3 w-3 rounded-full ${
                activeSlide === index
                  ? "bg-blue-500"
                  : "bg-black/30 dark:bg-white/30"
              }`}
              aria-label={`Go to testimonial ${index + 1}`}
            ></button>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Testimonials;