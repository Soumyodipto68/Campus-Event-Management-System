import { useState, type FormEvent } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import { useAuth } from "../auth/useAuth";
import { Icon } from "../components/Icon";
import { useEvents } from "../context/useEvents";
import { formatDate } from "../utils/date";

export default function RegistrationPage() {
  const { eventId } = useParams();
  const navigate = useNavigate();
  const { user } = useAuth();
  const { events, registrations, registerForEvent } = useEvents();
  const event = events.find((item) => item.id === eventId);
  const alreadyRegistered = registrations.some(
    (item) => item.eventId === eventId && item.userId === user?.id,
  );
  const [name, setName] = useState(user?.name ?? "");
  const [email, setEmail] = useState(user?.email ?? "");
  const [year, setYear] = useState("First year");
  const [error, setError] = useState("");

  if (!event) {
    return (
      <div className="empty-state">
        <h2>Event not found</h2>
        <p>This event is no longer available.</p>
        <Link className="button button-dark" to="/events">
          Browse events
        </Link>
      </div>
    );
  }

  function handleSubmit(formEvent: FormEvent<HTMLFormElement>) {
    formEvent.preventDefault();
    if (!event || !user) return;
    const success = registerForEvent(
      event.id,
      user.id,
      name.trim(),
      email.trim(),
      year,
    );
    if (success) {
      navigate("/registrations", { state: { registeredEvent: event.title } });
    } else {
      setError(
        "Registration could not be completed. The event may be full or you may already be registered.",
      );
    }
  }

  if (alreadyRegistered) {
    return (
      <div className="empty-state detail-not-found">
        <span className="success-orb">
          <Icon name="check" size={23} />
        </span>
        <h2>You’re already registered</h2>
        <p>You’re on the list for {event.title}.</p>
        <Link className="button button-dark" to="/registrations">
          View my registrations
        </Link>
      </div>
    );
  }

  return (
    <div className="register-page">
      <Link to={`/events/${event.id}`} className="back-link">
        <span>←</span> Back to event
      </Link>
      <div className="register-layout">
        <div className="register-main">
          <div className="eyebrow">
            <span className="eyebrow-dot" /> ONE LAST THING
          </div>
          <h1>Save your spot</h1>
          <p className="register-intro">
            Just a few details and you’re all set.
          </p>
          <form className="register-form" onSubmit={handleSubmit}>
            <label>
              Full name
              <input
                required
                value={name}
                onChange={(input) => setName(input.target.value)}
                placeholder="Your name"
                autoComplete="name"
              />
            </label>
            <label>
              Student email
              <input
                required
                type="email"
                value={email}
                onChange={(input) => setEmail(input.target.value)}
                placeholder="you@college.edu"
                autoComplete="email"
              />
            </label>
            <label>
              Year of study
              <select
                value={year}
                onChange={(input) => setYear(input.target.value)}
              >
                <option>First year</option>
                <option>Second year</option>
                <option>Third year</option>
                <option>Fourth year</option>
                <option>Graduate student</option>
              </select>
            </label>
            {error && (
              <p className="form-error" role="alert">
                {error}
              </p>
            )}
            <button type="submit" className="button button-dark full-width">
              Confirm registration <Icon name="arrow" size={16} />
            </button>
            <p className="privacy-note">
              <Icon name="check" size={14} /> Your details are only shared with
              the event host.
            </p>
          </form>
        </div>
        <aside className="register-event-card">
          <div
            className="register-event-image"
            style={{ backgroundImage: `url("${event.image}")` }}
          />
          <div className="register-event-content">
            <span className="category-pill">{event.category}</span>
            <h2>{event.title}</h2>
            <p>
              <Icon name="calendar" size={16} /> {formatDate(event.date)} ·{" "}
              {event.time}
            </p>
            <p>
              <Icon name="pin" size={16} /> {event.location}
            </p>
            <div className="register-host">
              <span className="host-avatar">{event.host.slice(0, 1)}</span>
              <div>
                <small>HOSTED BY</small>
                <strong>{event.host}</strong>
              </div>
            </div>
          </div>
          <div className="register-event-footer">
            <span>Registration</span>
            <strong>Free</strong>
          </div>
        </aside>
      </div>
    </div>
  );
}
