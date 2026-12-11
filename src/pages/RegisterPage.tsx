import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { normalizeApiError } from "@/api/httpClient";
import { useToast } from "@/context/ToastContext";
import { registerUser } from "@/services/authService";

export default function RegisterPage() {
  const [username, setUsername] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [submitting, setSubmitting] = useState(false);

  const { showToast } = useToast();
  const navigate = useNavigate();

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (username.trim().length < 4) {
      showToast("Username must be at least 4 characters.", "error");
      return;
    }
    if (!/^\S+@\S+\.\S+$/.test(email)) {
      showToast("Please enter a valid email address.", "error");
      return;
    }
    if (password.length < 6) {
      showToast("Password must be at least 6 characters.", "error");
      return;
    }
    if (password !== confirmPassword) {
      showToast("Passwords do not match.", "error");
      return;
    }

    setSubmitting(true);
    try {
      const result = await registerUser({
        username: username.trim(),
        email: email.trim(),
        password,
      });
      if (result.persistedRemotely) {
        showToast("Candidate profile created! Please sign in.", "success");
      } else {
        showToast("Profile created for this browser session! Please sign in.", "info");
      }
      navigate("/login");
    } catch (err) {
      showToast(normalizeApiError(err, "Registration failed."), "error");
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <div className="em-container" style={{ paddingTop: 48, paddingBottom: 48 }}>
      <div className="em-accent-card" style={{ maxWidth: 450, margin: "0 auto", padding: 30 }}>
        <div className="em-micro-label" style={{ marginBottom: 4 }}>Candidate Registration</div>
        <h1 style={{ fontSize: 26, marginBottom: 6 }}>Create your free account</h1>
        <p style={{ margin: "0 0 22px", fontSize: 14, color: "var(--em-text-muted)" }}>
          Apply to 300K+ verified companies and certified training tracks.
        </p>

        <form onSubmit={handleSubmit}>
          <div className="em-field">
            <label className="em-label" htmlFor="em-reg-user">Username</label>
            <input id="em-reg-user" className="em-input" value={username} onChange={e => setUsername(e.target.value)} required placeholder="johndoe" />
          </div>

          <div className="em-field">
            <label className="em-label" htmlFor="em-reg-email">Email</label>
            <input id="em-reg-email" className="em-input" type="email" value={email} onChange={e => setEmail(e.target.value)} required placeholder="you@example.com" />
          </div>

          <div className="em-field">
            <label className="em-label" htmlFor="em-reg-pass">Password</label>
            <input id="em-reg-pass" className="em-input" type="password" value={password} onChange={e => setPassword(e.target.value)} required placeholder="6+ characters" />
          </div>

          <div className="em-field">
            <label className="em-label" htmlFor="em-reg-conf">Confirm Password</label>
            <input id="em-reg-conf" className="em-input" type="password" value={confirmPassword} onChange={e => setConfirmPassword(e.target.value)} required placeholder="Repeat password" />
          </div>

          <button type="submit" className="em-btn em-btn-accent" disabled={submitting} style={{ width: "100%", padding: "11px 16px", marginTop: 8 }}>
            {submitting ? "Creating profile..." : "Create Account"}
          </button>
        </form>

        <p style={{ textAlign: "center", fontSize: 13, color: "var(--em-text-muted)", marginTop: 18, marginBottom: 0 }}>
          Already registered? <Link to="/login" style={{ color: "var(--em-accent)", fontWeight: 700 }}>Sign in</Link>
        </p>
      </div>
    </div>
  );
}
