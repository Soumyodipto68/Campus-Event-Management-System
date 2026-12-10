import { Link } from "react-router-dom";
import type { CampusEvent } from "../types";
import { formatDate } from "../utils/date";
import { Icon } from "./Icon";

export function EventCard({
  event,
  registered = false,
}: {
  event: CampusEvent;
  registered?: boolean;
}) {
  const spotsLeft = Math.max(0, event.capacity - event.attendees);

  return (
    <article className="event-card">
      <Link
        className="event-card-image"
        to={`/events/${event.id}`}
        style={{ backgroundImage: `url("${event.image}")` }}
        aria-label={`View ${event.title}`}
      >
        <span className="category-pill">{event.category}</span>
        {registered && (
          <span className="registered-pill">
            <Icon name="check" size={13} /> Registered
          </span>
        )}
      </Link>
      <div className="event-card-body">
        <div className="event-date-line">
          <span>{formatDate(event.date)}</span>
          <span className="dot" />
          {event.time}
        </div>
        <h3>
          <Link to={`/events/${event.id}`}>{event.title}</Link>
        </h3>
        <div className="event-card-location">
          <Icon name="pin" size={15} />
          {event.location}
        </div>
        <div className="event-card-footer">
          <span className="attendee-count">
            <Icon name="users" size={15} />
            {event.attendees} going
          </span>
          <span className={spotsLeft < 20 ? "spots-low" : "spots-left"}>
            {spotsLeft} spots left
          </span>
        </div>
      </div>
    </article>
  );
}
