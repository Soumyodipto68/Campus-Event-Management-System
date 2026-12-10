import { Link } from "react-router-dom";
import { EventCard } from "../components/EventCard";
import { Icon } from "../components/Icon";
import { useEvents } from "../context/useEvents";
import { useAuth } from "../auth/useAuth";
import { formatDate } from "../utils/date";

const categories = [
  { label: "Arts & Culture", color: "lavender", icon: "✳" },
  { label: "Career", color: "peach", icon: "↗" },
  { label: "Sports", color: "mint", icon: "⌁" },
  { label: "Wellness", color: "yellow", icon: "♡" },
];

export default function HomePage() {
  const { events, registrations } = useEvents();
  const { user } = useAuth();
  const upcoming = [...events].sort((a, b) => a.date.localeCompare(b.date));
  const featured = upcoming[0];
  const myRegistrations = registrations.filter(
    (item) => item.userId === user?.id,
  );
  const myEventIds = new Set(myRegistrations.map((item) => item.eventId));

  return (
    <div className="home-page">
      <section className="welcome-row">
        <div>
          <div className="eyebrow">
            <span className="eyebrow-dot" /> YOUR CAMPUS, YOUR CALENDAR
          </div>
          <h1>
            Good afternoon, {user?.name.split(" ")[0]}{" "}
            <span className="wave">✦</span>
          </h1>
          <p className="welcome-copy">
            There’s always something happening. Find your next favorite thing.
          </p>
        </div>
        <Link className="button button-dark" to="/events">
          <Icon name="search" size={17} /> Find an event
        </Link>
      </section>

      <section
        className="hero-panel"
        style={
          featured
            ? {
                backgroundImage: `linear-gradient(90deg, rgba(17, 37, 32, .94) 0%, rgba(17, 37, 32, .77) 43%, rgba(17, 37, 32, .1) 100%), url("${featured.image}")`,
              }
            : undefined
        }
      >
        <div className="hero-content">
          <div className="hero-tag">
            <Icon name="spark" size={14} /> THIS WEEK ON CAMPUS
          </div>
          <h2>{featured?.title ?? "Your next campus story starts here."}</h2>
          <p>
            {featured
              ? `A little wonder, a lot of community. Join us ${formatDate(featured.date)} at ${featured.time}.`
              : "Check back soon for upcoming events."}
          </p>
          {featured && (
            <div className="hero-meta">
              <span>
                <Icon name="calendar" size={16} /> {formatDate(featured.date)}
              </span>
              <span>
                <Icon name="pin" size={16} /> {featured.location}
              </span>
            </div>
          )}
          {featured && (
            <Link className="button button-light" to={`/events/${featured.id}`}>
              Explore event <Icon name="arrow" size={16} />
            </Link>
          )}
        </div>
        <div className="hero-counter">
          <span>01</span>
          <i /> 03
        </div>
      </section>

      <section className="stats-row" aria-label="Campus event statistics">
        <div className="stat-item">
          <span className="stat-icon stat-purple">
            <Icon name="calendar" size={18} />
          </span>
          <div>
            <strong>{events.length}</strong>
            <span>Upcoming events</span>
          </div>
        </div>
        <div className="stat-item">
          <span className="stat-icon stat-green">
            <Icon name="ticket" size={18} />
          </span>
          <div>
            <strong>{myRegistrations.length}</strong>
            <span>Your registrations</span>
          </div>
        </div>
        <div className="stat-item">
          <span className="stat-icon stat-orange">
            <Icon name="users" size={18} />
          </span>
          <div>
            <strong>
              {events
                .reduce((total, event) => total + event.attendees, 0)
                .toLocaleString()}
            </strong>
            <span>Students going</span>
          </div>
        </div>
        <Link to="/registrations" className="stat-link">
          My activity <Icon name="arrow" size={15} />
        </Link>
      </section>

      <section className="content-section category-section">
        <div className="section-heading">
          <div>
            <div className="eyebrow">FIND YOUR THING</div>
            <h2>Explore by interest</h2>
          </div>
          <Link to="/events" className="text-link">
            All categories <Icon name="arrow" size={15} />
          </Link>
        </div>
        <div className="category-grid">
          {categories.map((category) => (
            <Link
              key={category.label}
              to={`/events?category=${encodeURIComponent(category.label)}`}
              className={`category-card ${category.color}`}
            >
              <span className="category-icon">{category.icon}</span>
              <span className="category-details">
                <strong>{category.label}</strong>
                <small>
                  {
                    events.filter((event) => event.category === category.label)
                      .length
                  }{" "}
                  events
                </small>
              </span>
              <Icon name="chevron" size={16} />
            </Link>
          ))}
        </div>
      </section>

      <section className="content-section featured-events-section">
        <div className="section-heading">
          <div>
            <div className="eyebrow">DON’T MISS OUT</div>
            <h2>Coming up next</h2>
          </div>
          <Link to="/events" className="text-link">
            View all events <Icon name="arrow" size={15} />
          </Link>
        </div>
        {upcoming.length ? (
          <div className="event-grid">
            {upcoming.slice(0, 3).map((event) => (
              <EventCard
                key={event.id}
                event={event}
                registered={myEventIds.has(event.id)}
              />
            ))}
          </div>
        ) : (
          <div className="empty-state">
            <Icon name="calendar" size={24} />
            <h3>No events yet</h3>
            <p>
              Check back soon or create the first event from the admin
              dashboard.
            </p>
          </div>
        )}
      </section>

      <section className="registration-strip">
        <div className="strip-icon">
          <Icon name="ticket" size={20} />
        </div>
        <div>
          <strong>Your campus plans, all in one place</strong>
          <p>Keep track of everything you’ve signed up for.</p>
        </div>
        <Link to="/registrations" className="text-link">
          My registrations <Icon name="arrow" size={15} />
        </Link>
      </section>
    </div>
  );
}
