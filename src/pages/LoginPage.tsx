import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { normalizeApiError } from "@/api/httpClient";
import { useAuth } from "@/context/AuthContext";
import { useToast } from "@/context/ToastContext";
import { loginUser } from "@/services/authService";

export default function LoginPage() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [submitting, setSubmitting] = useState(false);

  const { loginSession } = useAuth();
  const { showToast } = useToast();
  const navigate = useNavigate();

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!email.trim() || !password) {
      showToast("Please enter email and password.", "error");
      return;
    }

    setSubmitting(true);
    try {
      const matched = await loginUser({ email, password });
      if (matched) {
        loginSession(matched);
        showToast("Signed in successfully.", "success");
        navigate("/");
      } else {
        showToast("Invalid email or password.", "error");
      }
    } catch (err) {
      showToast(normalizeApiError(err, "Sign in failed."), "error");
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <div className="em-container" style={{ paddingTop: 60, paddingBottom: 48 }}>
      <div className="em-accent-card" style={{ maxWidth: 430, margin: "0 auto", padding: 30 }}>
        <div className="em-micro-label" style={{ marginBottom: 4 }}>Candidate Portal</div>
        <h1 style={{ fontSize: 26, marginBottom: 6 }}>Sign in to your account</h1>
        <p style={{ margin: "0 0 22px", fontSize: 14, color: "var(--em-text-muted)" }}>
          Access internship applications, job offers, and enrolled courses.
        </p>

        <form onSubmit={handleSubmit}>
          <div className="em-field">
            <label className="em-label" htmlFor="em-login-email">Email</label>
            <input
              id="em-login-email"
              className="em-input"
              type="email"
              value={email}
              onChange={e => setEmail(e.target.value)}
              placeholder="you@example.com"
              required
            />
          </div>

          <div className="em-field">
            <label className="em-label" htmlFor="em-login-password">Password</label>
            <input
              id="em-login-password"
              className="em-input"
              type="password"
              value={password}
              onChange={e => setPassword(e.target.value)}
              placeholder="Enter password"
              required
            />
          </div>

          <button type="submit" className="em-btn em-btn-accent" disabled={submitting} style={{ width: "100%", padding: "11px 16px", marginTop: 8 }}>
            {submitting ? "Signing in..." : "Sign In"}
          </button>
        </form>

        <p style={{ textAlign: "center", fontSize: 13, color: "var(--em-text-muted)", marginTop: 18, marginBottom: 0 }}>
          New candidate? <Link to="/register" style={{ color: "var(--em-accent)", fontWeight: 700 }}>Register free</Link>
        </p>
      </div>
    </div>
  );
}
