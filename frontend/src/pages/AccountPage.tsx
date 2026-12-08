import React, { useEffect, useState, type SubmitEvent } from 'react';
import { Navigate, useNavigate } from 'react-router-dom';
import { useAuth } from '../auth';

type Account = {
  id: number;
  email: string;
  display_name: string;
  created_at: string;
};

// Sends a request to /api/users/me and returns the JSON, or throws the server's error message
async function callAccountApi(method: 'GET' | 'PUT' | 'DELETE', body?: object) {
  const response = await fetch('/api/users/me', {
    method,
    headers: body ? { 'Content-Type': 'application/json' } : undefined,
    body: body ? JSON.stringify(body) : undefined,
  });
  if (!response.ok) {
    const result = await response.json().catch(() => null);
    throw new Error(result?.error ?? 'Something went wrong.');
  }
  return response.status === 204 ? null : response.json();
}

// The account page: see your details, edit them, change your password, or delete your account
export function AccountPage() {
  const { user, loading, updateUser } = useAuth();
  const navigate = useNavigate();
  const [account, setAccount] = useState<Account | null>(null);
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');
  const [pending, setPending] = useState(false);

  // Load the full account (email and join date) once we know who is logged in
  useEffect(() => {
    if (!user) return;
    callAccountApi('GET')
      .then(setAccount)
      .catch((err) => setError(err instanceof Error ? err.message : 'Could not load your account.'));
  }, [user]);

  // Runs one account action and shows a success or error message
  async function run(action: () => Promise<void>, success: string) {
    setPending(true);
    setMessage('');
    setError('');
    try {
      await action();
      setMessage(success);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Something went wrong.');
    } finally {
      setPending(false);
    }
  }

  function saveProfile(event: SubmitEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = new FormData(event.currentTarget);
    void run(async () => {
      const updated: Account = await callAccountApi('PUT', {
        display_name: form.get('display_name'),
        email: form.get('email'),
      });
      setAccount(updated);
      updateUser({ id: updated.id, display_name: updated.display_name });
    }, 'Profile saved.');
  }

  function changePassword(event: SubmitEvent<HTMLFormElement>) {
    event.preventDefault();
    const formElement = event.currentTarget;
    const form = new FormData(formElement);
    void run(async () => {
      await callAccountApi('PUT', {
        current_password: form.get('current_password'),
        new_password: form.get('new_password'),
      });
      formElement.reset();
    }, 'Password changed. Other devices have been signed out.');
  }

  function deleteAccount() {
    const sure = window.confirm(
      'Delete your account? This also deletes your posts and comments, and it cannot be undone.',
    );
    if (!sure) return;
    void run(async () => {
      await callAccountApi('DELETE');
      updateUser(null);
      navigate('/', { replace: true });
    }, 'Account deleted.');
  }

  if (loading) return <p>Checking session…</p>;
  if (!user) return <Navigate to="/login" replace />;
  if (!account) return error ? <p role="alert">{error}</p> : <p>Loading your account…</p>;

  return (
    <section>
      <h1>My Account</h1>
      <p>Member since {new Date(account.created_at).toLocaleDateString()}</p>

      {message && <p role="status">{message}</p>}
      {error && <p role="alert">{error}</p>}

      <h2>Profile</h2>
      <form onSubmit={saveProfile}>
        <fieldset disabled={pending}>
          <div>
            <label htmlFor="display_name">Display name</label>
            <input
              id="display_name"
              name="display_name"
              defaultValue={account.display_name}
              maxLength={100}
              required
            />
          </div>
          <div>
            <label htmlFor="email">Email</label>
            <input
              id="email"
              name="email"
              type="email"
              defaultValue={account.email}
              maxLength={254}
              required
            />
          </div>
          <button type="submit">Save profile</button>
        </fieldset>
      </form>

      <h2>Change password</h2>
      <form onSubmit={changePassword}>
        <fieldset disabled={pending}>
          <div>
            <label htmlFor="current_password">Current password</label>
            <input
              id="current_password"
              name="current_password"
              type="password"
              autoComplete="current-password"
              required
            />
          </div>
          <div>
            <label htmlFor="new_password">New password</label>
            <input
              id="new_password"
              name="new_password"
              type="password"
              autoComplete="new-password"
              minLength={8}
              maxLength={128}
              required
            />
          </div>
          <button type="submit">Change password</button>
        </fieldset>
      </form>

      <h2>Delete account</h2>
      <p>This permanently deletes your account, your posts, and your comments.</p>
      <button type="button" className="button-danger" onClick={deleteAccount} disabled={pending}>
        Delete my account
      </button>
    </section>
  );
}
