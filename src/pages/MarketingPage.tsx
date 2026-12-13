import { Link } from "react-router-dom";
import { Icon } from "../components/Icon";

export default function MarketingPage() {
  return (
    <main className="auth-page">
      <aside className="auth-visual">
        <Link to="/" className="auth-brand">
          Campus Event
        </Link>
        <div className="auth-visual-copy">
          <span className="auth-kicker">MORE THAN A CALENDAR</span>
          <h2>
            Your campus
            <br />
            story starts here.
          </h2>
          <p>
            Find your people. Try something new. Make the most of every moment
            on campus.
          </p>
        </div>
      </aside>
      <section className="auth-content">
        <div className="auth-form-wrap">
          <div className="auth-eyebrow">
            <span className="eyebrow-dot" /> YOUR CAMPUS, YOUR COMMUNITY
          </div>
          <h1>Make campus life happen</h1>
          <p className="auth-subtitle">
            Discover events, connect with your community, and keep every campus
            plan in one place.
          </p>
          <div className="auth-form">
            <Link className="button button-dark full-width" to="/signup">
              Create an account <Icon name="arrow" size={16} />
            </Link>
            <Link className="button button-outline full-width" to="/login">
              Sign in
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}
