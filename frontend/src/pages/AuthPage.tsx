import React, { useState, type SubmitEvent } from 'react';
import { Link, Navigate } from 'react-router-dom';
import { useAuth } from '../auth';
import { LogoMark } from '../components/Logo';

export function AuthPage({ mode }: { mode: 'login' | 'signup' }) {
  const { user, loading, authenticate } = useAuth();
  const [pending, setPending] = useState(false);
  const [error, setError] = useState('');
  const signup = mode === 'signup';

  async function submit(event: SubmitEvent<HTMLFormElement>) {
    event.preventDefault();
    setPending(true);
    setError('');

    try {
      const form = new FormData(event.currentTarget);
      const fields = {
        email: form.get('email'),
        password: form.get('password'),
        ...(signup ? { display_name: form.get('display_name') } : {}),
      };

      await authenticate(mode, fields);
    } catch (error) {
      setError(error instanceof Error ? error.message : 'Could not submit the form.');
    } finally {
      setPending(false);
    }
  }

  if (loading) return <p className="muted">Checking session…</p>;
  if (user) return <Navigate to="/posts" replace />;

  return (
    <section className="auth">
      <div className="auth-card">
        <div className="auth-intro">
          <LogoMark size={56} />
          <h1>{signup ? 'Create Your Account' : 'Sign In to FoundIt'}</h1>
          <p>Use your campus email.</p>
        </div>
        <form onSubmit={submit}>
          <fieldset disabled={pending}>
            <div className="field-group">
              {signup && (
                <p>
                  <label htmlFor="display_name">Display name</label>
                  <input id="display_name" name="display_name" autoComplete="nickname" maxLength={100} required />
                </p>
              )}
              <p>
                <label htmlFor="email">Email</label>
                <input id="email" name="email" type="email" autoComplete="username" placeholder="you@charlotte.edu" maxLength={254} required />
              </p>
              <p>
                <label htmlFor="password">Password</label>
                <input
                  id="password"
                  name="password"
                  type="password"
                  autoComplete={signup ? 'new-password' : 'current-password'}
                  minLength={signup ? 8 : undefined}
                  maxLength={128}
                  required
                />
              </p>
            </div>
            {error && <p role="alert" style={{ margin: 0 }}>{error}</p>}
            <button type="submit" className="button-block">{signup ? 'Sign Up' : 'Sign In'}</button>
          </fieldset>
        </form>
        <p className="auth-switch">
          {signup ? 'Already have an account? ' : 'New to FoundIt? '}
          <Link to={signup ? '/login' : '/signup'}>
            {signup ? 'Sign In' : 'Create Account'}
          </Link>
        </p>
      </div>
    </section>
  );
}
