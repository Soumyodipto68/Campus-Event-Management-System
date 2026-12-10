import { useMemo, useState } from "react";
import { Link, useSearchParams } from "react-router-dom";
import { useAuth } from "../auth/useAuth";
import { EventCard } from "../components/EventCard";
import { Icon } from "../components/Icon";
import { useEvents } from "../context/useEvents";

const categories = [
  "All events",
  "Arts & Culture",
  "Career",
  "Sports",
  "Wellness",
  "Workshop",
];
const dateFilters = ["Any date", "This week", "This month"];
const today = new Date();

export default function EventsPage() {
  const { events, registrations } = useEvents();
  const { user } = useAuth();
  const [searchParams, setSearchParams] = useSearchParams();
  const initialCategory = searchParams.get("category") ?? "All events";
  const [category, setCategory] = useState(initialCategory);
  const [dateFilter, setDateFilter] = useState("Any date");
  const [search, setSearch] = useState("");
  const registeredIds = new Set(
    registrations
      .filter((registration) => registration.userId === user?.id)
      .map((registration) => registration.eventId),
  );
  const filteredEvents = useMemo(() => {
    const now = today;
    return [...events]
      .filter((event) => {
        const matchesCategory =
          category === "All events" || event.category === category;
        const searchable =
          `${event.title} ${event.category} ${event.location} ${event.host}`.toLowerCase();
        const matchesSearch = searchable.includes(search.trim().toLowerCase());
        const eventDate = new Date(`${event.date}T12:00:00`);
        const daysAway = Math.ceil(
          (eventDate.getTime() - now.getTime()) / 86400000,
        );
        const matchesDate =
          dateFilter === "Any date" ||
          (dateFilter === "This week" && daysAway >= 0 && daysAway <= 7) ||
          (dateFilter === "This month" &&
            eventDate.getMonth() === now.getMonth() &&
            eventDate.getFullYear() === now.getFullYear());
        return matchesCategory && matchesSearch && matchesDate;
      })
      .sort((a, b) => a.date.localeCompare(b.date));
  }, [events, category, search, dateFilter]);

  function selectCategory(nextCategory: string) {
    setCategory(nextCategory);
    if (nextCategory === "All events") setSearchParams({});
    else setSearchParams({ category: nextCategory });
  }

  return (
    <div className="events-page">
      <div className="page-intro">
        <div className="eyebrow">
          <span className="eyebrow-dot" /> YOUR CAMPUS CALENDAR
        </div>
        <h1>Explore events</h1>
        <p>
          Find the people, ideas, and experiences that make campus feel like
          yours.
        </p>
      </div>
      <div className="event-search-row">
        <label className="search-field">
          <Icon name="search" size={19} />
          <input
            value={search}
            onChange={(event) => setSearch(event.target.value)}
            placeholder="Search events, places, or hosts..."
            aria-label="Search events"
          />
          {search && (
            <button
              type="button"
              className="clear-search"
              onClick={() => setSearch("")}
              aria-label="Clear search"
            >
              <Icon name="close" size={16} />
            </button>
          )}
        </label>
        <label className="select-field">
          <span className="sr-only">Filter by date</span>
          <select
            value={dateFilter}
            onChange={(event) => setDateFilter(event.target.value)}
          >
            {dateFilters.map((filter) => (
              <option key={filter}>{filter}</option>
            ))}
          </select>
        </label>
      </div>
      <div className="filter-row" role="group" aria-label="Filter by category">
        {categories.map((item) => (
          <button
            key={item}
            type="button"
            className={`filter-chip${category === item ? " selected" : ""}`}
            onClick={() => selectCategory(item)}
          >
            {item}
          </button>
        ))}
      </div>
      <div className="results-heading">
        <div>
          <h2>{category === "All events" ? "All events" : category}</h2>
          <span>
            {filteredEvents.length}{" "}
            {filteredEvents.length === 1 ? "event" : "events"} to explore
          </span>
        </div>
        <span className="sort-label">
          Soonest first <span>⌄</span>
        </span>
      </div>
      {filteredEvents.length > 0 ? (
        <div className="event-grid events-list">
          {filteredEvents.map((event) => (
            <EventCard
              key={event.id}
              event={event}
              registered={registeredIds.has(event.id)}
            />
          ))}
        </div>
      ) : (
        <div className="empty-state">
          <Icon name="search" size={24} />
          <h3>No events found</h3>
          <p>Try a different search or clear some filters.</p>
          <button
            className="button button-outline"
            onClick={() => {
              setSearch("");
              setDateFilter("Any date");
              selectCategory("All events");
            }}
          >
            Clear filters
          </button>
        </div>
      )}
      <div className="host-cta">
        <div className="host-cta-icon">
          <Icon name="spark" size={19} />
        </div>
        <div>
          <strong>Have an event to share?</strong>
          <p>Help make campus life even more vibrant.</p>
        </div>
        <Link to="/admin" className="text-link">
          Create an event <Icon name="arrow" size={15} />
        </Link>
      </div>
    </div>
  );
}
