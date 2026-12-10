import { useState, type FormEvent } from "react";
import { Link, Navigate, useLocation, useNavigate } from "react-router-dom";
import { useAuth } from "../auth/useAuth";
import { Icon } from "../components/Icon";

export default function LoginPage() {
  const { user, ready, signIn } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [submitting, setSubmitting] = useState(false);

  if (user) return <Navigate to="/" replace />;

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError("");
    setSubmitting(true);
    try {
      await signIn(email, password);
      const returnTo = (location.state as { returnTo?: string } | null)
        ?.returnTo;
      navigate(returnTo?.startsWith("/") ? returnTo : "/", { replace: true });
    } catch (signInError) {
      setError(
        signInError instanceof Error
          ? signInError.message
          : "Unable to sign in.",
      );
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <main className="auth-page">
      <aside className="auth-visual">
        <Link to="/login" className="auth-brand">
          <span className="brand-mark">
            <Icon name="spark" size={20} />
          </span>
          campus<span className="brand-light">ly</span>
        </Link>
        <div className="auth-visual-copy">
          <span className="auth-kicker">
            <Icon name="spark" size={14} /> MORE THAN A CALENDAR
          </span>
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
        <div className="auth-visual-bottom">
          <div className="auth-avatar-stack">
            <span>J</span>
            <span>M</span>
            <span>A</span>
            <span>+</span>
          </div>
          <span>Good things happen when we show up.</span>
        </div>
      </aside>
      <section className="auth-content">
        <div className="auth-form-wrap">
          <div className="auth-eyebrow">
            <span className="eyebrow-dot" /> YOUR CAMPUS, YOUR COMMUNITY
          </div>
          <h1>Welcome back</h1>
          <p className="auth-subtitle">
            Sign in to pick up where your campus life left off.
          </p>
          <form className="auth-form" onSubmit={handleSubmit}>
            <label>
              Email address
              <input
                required
                type="email"
                autoComplete="email"
                value={email}
                onChange={(event) => setEmail(event.target.value)}
                placeholder="you@college.edu"
              />
            </label>
            <label>
              Password
              <input
                required
                type="password"
                autoComplete="current-password"
                value={password}
                onChange={(event) => setPassword(event.target.value)}
                placeholder="Enter your password"
              />
            </label>
            {error && (
              <p className="form-error" role="alert">
                {error}
              </p>
            )}
            <button
              type="submit"
              className="button button-dark full-width"
              disabled={!ready || submitting}
            >
              {submitting ? "Signing in…" : "Sign in"}{" "}
              {!submitting && <Icon name="arrow" size={16} />}
            </button>
          </form>
          {/* <div className="auth-divider">
            <span /> DEMO ADMIN ACCESS <span />
          </div> */}
          {/* <div className="demo-credentials">
            <div>
              <span>EMAIL</span>
              <strong>admin@campusly.edu</strong>
            </div>
            <div>
              <span>PASSWORD</span>
              <strong>CampusAdmin123!</strong>
            </div>
          </div> */}
          <p className="auth-switch">
            New to campusly? <Link to="/signup">Create a student account</Link>
          </p>
          <p className="auth-disclaimer">
            Demo authentication is stored in this browser only. It is not
            suitable for production accounts.
          </p>
        </div>
      </section>
    </main>
  );
}
