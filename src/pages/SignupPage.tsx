import { useState, type FormEvent } from "react";
import { Link, Navigate, useNavigate } from "react-router-dom";
import { useAuth } from "../auth/useAuth";
import { Icon } from "../components/Icon";

export default function SignupPage() {
  const { user, ready, signUp } = useAuth();
  const navigate = useNavigate();
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [error, setError] = useState("");
  const [submitting, setSubmitting] = useState(false);

  if (user) return <Navigate to="/" replace />;

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError("");
    if (password !== confirmPassword) {
      setError("Your passwords do not match.");
      return;
    }
    setSubmitting(true);
    try {
      await signUp(name, email, password);
      navigate("/", { replace: true });
    } catch (signUpError) {
      setError(
        signUpError instanceof Error
          ? signUpError.message
          : "Unable to create your account.",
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
            <Icon name="spark" size={14} /> FIND YOUR PEOPLE
          </span>
          <h2>
            Make room
            <br />
            for something new.
          </h2>
          <p>
            From the first hello to your next big idea, there’s a place for you
            here.
          </p>
        </div>
        <div className="auth-visual-bottom">
          <div className="auth-avatar-stack">
            <span>J</span>
            <span>M</span>
            <span>A</span>
            <span>+</span>
          </div>
          <span>Your next favorite memory is out there.</span>
        </div>
      </aside>
      <section className="auth-content">
        <div className="auth-form-wrap">
          <div className="auth-eyebrow">
            <span className="eyebrow-dot" /> GET STARTED
          </div>
          <h1>Create your account</h1>
          <p className="auth-subtitle">
            Join your campus community and start finding your thing.
          </p>
          <form className="auth-form" onSubmit={handleSubmit}>
            <label>
              Full name
              <input
                required
                minLength={2}
                maxLength={70}
                autoComplete="name"
                value={name}
                onChange={(event) => setName(event.target.value)}
                placeholder="Your name"
              />
            </label>
            <label>
              Student email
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
                minLength={8}
                autoComplete="new-password"
                value={password}
                onChange={(event) => setPassword(event.target.value)}
                placeholder="At least 8 characters"
              />
            </label>
            <label>
              Confirm password
              <input
                required
                type="password"
                minLength={8}
                autoComplete="new-password"
                value={confirmPassword}
                onChange={(event) => setConfirmPassword(event.target.value)}
                placeholder="Enter your password again"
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
              {submitting ? "Creating account…" : "Create student account"}{" "}
              {!submitting && <Icon name="arrow" size={16} />}
            </button>
          </form>
          <p className="auth-switch">
            Already have an account? <Link to="/login">Sign in</Link>
          </p>
          <p className="auth-disclaimer">
            This demo stores account data in your browser. Use a backend
            identity provider for real student accounts.
          </p>
        </div>
      </section>
    </main>
  );
}
