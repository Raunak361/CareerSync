import { useState, type FormEvent } from 'react';
import { Link, Navigate, useLocation, useNavigate } from 'react-router-dom';
import { BriefcaseBusiness, Building2, BellRing, ShieldCheck, LoaderCircle } from 'lucide-react';
import { useAuth } from '../context/AuthContext';

export default function LoginPage() {
  const { ready, authenticated, configured, login } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [submitting, setSubmitting] = useState(false);

  if (ready && authenticated) return <Navigate to="/opportunities" replace />;

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError('');
    setSubmitting(true);
    try {
      const result = await login(email.trim(), password);
      if (result.error) setError(result.error);
      else navigate((location.state as { from?: { pathname?: string } } | null)?.from?.pathname || '/opportunities', { replace: true });
    } catch {
      setError('Unable to sign in right now. Please try again.');
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <main className="auth-page">
      <section className="auth-hero">
        <div className="auth-orbit orbit-one" /><div className="auth-orbit orbit-two" />
        <div className="auth-brand"><span className="brand-mark"><BriefcaseBusiness size={18} /></span>Career<span className="brand-accent">Sync</span></div>
        <div className="auth-message">
          <span className="pill-label">YOUR CAREER, ORGANIZED</span>
          <h1>Never miss the<br /><span>right opening.</span></h1>
          <p>Follow the companies you care about and see new roles the moment they appear.</p>
          <ul className="auth-points">
            <li><Building2 size={16} /> Follow companies in one click</li>
            <li><BellRing size={16} /> Fresh roles, newest first</li>
            <li><BriefcaseBusiness size={16} /> Filter by experience level</li>
          </ul>
        </div>
        <div className="auth-footnote"><ShieldCheck size={15} /> Secure sign-in powered by Supabase</div>
      </section>

      <section className="auth-panel">
        <form className="auth-card" onSubmit={handleSubmit}>
          <h2>Welcome back</h2>
          <p className="muted">Sign in to continue to your workspace.</p>
          {!configured ? (
            <div className="notice notice-warning">Supabase is not configured. Add <code>VITE_SUPABASE_URL</code> and <code>VITE_SUPABASE_PUBLISHABLE_KEY</code> to your environment variables, then restart the frontend.</div>
          ) : !ready ? (
            <div className="inline-loader"><LoaderCircle className="spin" size={18} /> Checking your session…</div>
          ) : (
            <>
              {error && <div className="notice notice-error" role="alert">{error}</div>}
              <label className="auth-field"><span>Email address</span><input type="email" autoComplete="email" value={email} onChange={(e) => setEmail(e.target.value)} placeholder="you@example.com" required /></label>
              <label className="auth-field"><span>Password</span><input type="password" autoComplete="current-password" value={password} onChange={(e) => setPassword(e.target.value)} placeholder="Enter your password" required /></label>
              <button className="button button-primary button-wide" type="submit" disabled={submitting}>{submitting ? <><LoaderCircle size={17} className="spin" /> Signing in…</> : 'Sign in'}</button>
              <p className="auth-switch">Don't have an account? <Link to="/signup">Create one</Link></p>
            </>
          )}
        </form>
      </section>
    </main>
  );
}
