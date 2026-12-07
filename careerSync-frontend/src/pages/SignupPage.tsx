import { useState, type FormEvent } from 'react';
import { Link, Navigate, useNavigate } from 'react-router-dom';
import { BriefcaseBusiness, ShieldCheck, LoaderCircle } from 'lucide-react';
import { useAuth } from '../context/AuthContext';

export default function SignupPage() {
  const { ready, authenticated, configured, register } = useAuth();
  const navigate = useNavigate();
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  const [submitting, setSubmitting] = useState(false);

  if (ready && authenticated) return <Navigate to="/opportunities" replace />;

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError('');
    setSuccess('');
    if (password !== confirmPassword) {
      setError('The passwords do not match.');
      return;
    }
    if (password.length < 6) {
      setError('Password must contain at least 6 characters.');
      return;
    }
    setSubmitting(true);
    try {
      const result = await register(name.trim(), email.trim(), password);
      if (result.error) setError(result.error);
      else if (result.needsEmailConfirmation) {
        setSuccess('Your account has been created. Check your email and confirm your address before signing in.');
      } else {
        navigate('/opportunities', { replace: true });
      }
    } catch {
      setError('Unable to create your account right now. Please try again.');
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
          <span className="pill-label">START YOUR NEXT CHAPTER</span>
          <h1>Make your<br /><span>next move.</span></h1>
          <p>Create your CareerSync account and keep track of opportunities from the companies you want to join.</p>
        </div>
        <div className="auth-footnote"><ShieldCheck size={15} /> Your account is secured by Supabase Auth</div>
      </section>
      <section className="auth-panel">
        <form className="auth-card" onSubmit={handleSubmit}>
          <h2>Create account</h2>
          <p className="muted">Get started with CareerSync.</p>
          {!configured ? (
            <div className="notice notice-warning">Supabase is not configured. Add <code>VITE_SUPABASE_URL</code> and <code>VITE_SUPABASE_PUBLISHABLE_KEY</code> to your environment variables, then restart the frontend.</div>
          ) : !ready ? (
            <div className="inline-loader"><LoaderCircle className="spin" size={18} /> Checking your session…</div>
          ) : (
            <>
              {error && <div className="notice notice-error" role="alert">{error}</div>}
              {success && <div className="notice notice-success" role="status">{success}</div>}
              <label className="auth-field"><span>Full name</span><input type="text" autoComplete="name" value={name} onChange={(e) => setName(e.target.value)} placeholder="Your name" required /></label>
              <label className="auth-field"><span>Email address</span><input type="email" autoComplete="email" value={email} onChange={(e) => setEmail(e.target.value)} placeholder="you@example.com" required /></label>
              <label className="auth-field"><span>Password</span><input type="password" autoComplete="new-password" minLength={6} value={password} onChange={(e) => setPassword(e.target.value)} placeholder="At least 6 characters" required /></label>
              <label className="auth-field"><span>Confirm password</span><input type="password" autoComplete="new-password" minLength={6} value={confirmPassword} onChange={(e) => setConfirmPassword(e.target.value)} placeholder="Enter password again" required /></label>
              <button className="button button-primary button-wide" type="submit" disabled={submitting}>{submitting ? <><LoaderCircle size={17} className="spin" /> Creating account…</> : 'Create account'}</button>
              <p className="auth-switch">Already have an account? <Link to="/login">Sign in</Link></p>
            </>
          )}
        </form>
      </section>
    </main>
  );
}
