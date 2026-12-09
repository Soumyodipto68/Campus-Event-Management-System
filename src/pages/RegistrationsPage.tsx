import { Link, useLocation } from "react-router-dom";
import { useAuth } from "../auth/useAuth";
import { EventCard } from "../components/EventCard";
import { Icon } from "../components/Icon";
import { useEvents } from "../context/useEvents";

export default function RegistrationsPage() {
  const { events, registrations, cancelRegistration } = useEvents();
  const { user } = useAuth();
  const location = useLocation();
  const justRegistered = (location.state as { registeredEvent?: string } | null)
    ?.registeredEvent;
  const registrationEvents = registrations
    .filter((registration) => registration.userId === user?.id)
    .map((registration) => ({
      registration,
      event: events.find((event) => event.id === registration.eventId),
    }))
    .filter((item) => item.event)
    .sort((a, b) => a.event!.date.localeCompare(b.event!.date));

  return (
    <div className="registrations-page">
      <div className="page-intro">
        <div className="eyebrow">
          <span className="eyebrow-dot" /> YOUR CAMPUS PLANS
        </div>
        <h1>My registrations</h1>
        <p>All your upcoming experiences, gathered in one place.</p>
      </div>
      {justRegistered && (
        <div className="success-banner" role="status">
          <span className="success-banner-icon">
            <Icon name="check" size={17} />
          </span>
          <div>
            <strong>You’re on the list!</strong>
            <span>Your spot for {justRegistered} is confirmed.</span>
          </div>
          <Link to="/events">Explore more</Link>
        </div>
      )}
      <div className="registration-summary">
        <span className="summary-icon">
          <Icon name="ticket" size={19} />
        </span>
        <div>
          <strong>
            {registrationEvents.length}{" "}
            {registrationEvents.length === 1 ? "event" : "events"} on your
            calendar
          </strong>
          <span>Make the most of your time on campus.</span>
        </div>
        <Link to="/events" className="button button-outline">
          Find more events <Icon name="arrow" size={15} />
        </Link>
      </div>
      {registrationEvents.length ? (
        <div className="registration-list">
          {registrationEvents.map(
            ({ registration, event }) =>
              event && (
                <div className="registration-item" key={registration.id}>
                  <EventCard event={event} registered />
                  <div className="registration-item-footer">
                    <span>
                      <Icon name="check" size={15} /> Registered as{" "}
                      {registration.studentName}
                    </span>
                    <button
                      type="button"
                      className="cancel-button"
                      onClick={() => cancelRegistration(registration.id)}
                    >
                      Cancel registration
                    </button>
                  </div>
                </div>
              ),
          )}
        </div>
      ) : (
        <div className="empty-state registrations-empty">
          <span className="empty-icon-circle">
            <Icon name="ticket" size={23} />
          </span>
          <h2>Your calendar is wide open</h2>
          <p>When you register for an event, you’ll find it here.</p>
          <Link to="/events" className="button button-dark">
            Explore events <Icon name="arrow" size={16} />
          </Link>
        </div>
      )}
    </div>
  );
}
