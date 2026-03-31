function Events({ activeTab, setActiveTab, eventData }) {
  return (
    <section className="py-20">
      <div className="container">
        <div className="mb-10 text-center">
          <h2 className="title">Events</h2>
        </div>

        <div className="mb-10 flex flex-wrap justify-center gap-4">
          {["upcoming", "past", "features"].map((tab) => (
            <button
              key={tab}
              className={`eventTab ${activeTab === tab ? "active" : ""}`}
              onClick={() => setActiveTab(tab)}
            >
              {tab.charAt(0).toUpperCase() + tab.slice(1)}
            </button>
          ))}
        </div>

        <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
          {eventData[activeTab].map((event) => (
            <article key={event.title} className="eventCard">
              <h5>{event.title}</h5>
              <p>{event.description}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Events;