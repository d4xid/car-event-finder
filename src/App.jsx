import { useState } from "react";
import { events } from "./data/events";
import "./App.css";

function App() {
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedType, setSelectedType] = useState("All");

  const eventTypes = ["All", ...new Set(events.map((event ) => event.type))];

  const filteredEvents = events.filter((event) => {
    const searchableText = `${event.title} ${event.location} ${event.description}`;
    const matchesSearch = searchableText
      .toLowerCase()
      .includes(searchTerm.toLowerCase());

    const matchesType = selectedType === "All" || event.type === selectedType;

    return matchesSearch && matchesType;
  });

  return (
    <main className="app">
      <section className="hero">
        <p className="eyebrow">Local automotive events</p>
        <h1>Car Event Finder</h1>
        <p className="intro">
          Find cars and coffee meets, cruises, track days, and shows near you.
        </p>
      </section>

      <section className="event-section">
        <h2>Upcoming Events</h2>

        <div className="filters">
          <input
            className="search-input"
            type="search"
            placeholder="Search by event, city, or keyword"
            value={searchTerm}
            onChange={(event) => setSearchTerm(event.target.value)}
          />

          <select
            className="type-select"
            value={selectedType}
            onChange={(event) => setSelectedType(event.target.value)}
          >
            {eventTypes.map((type) => (
              <option value={type} key={type}>
                {type === "All" ? "All Types" : type}
              </option>
            ))}
          </select>
        </div>

        {filteredEvents.length > 0 ? (
          <div className="event-grid">
            {filteredEvents.map((event) => (
              <article className="event-card" key={event.id}>
                <div className="event-meta">
                  <span>{event.date}</span>
                  <span>{event.location}</span>
                </div>

                <p className="event-type">{event.type}</p>
                <h3>{event.title}</h3>
                <p className="event-description">{event.description}</p>
              </article>
            ))}
          </div>
        ) : (
          <p className="empty-message">No events found. Try another search.</p>
        )}
      </section>
    </main>
  );
}

export default App;
