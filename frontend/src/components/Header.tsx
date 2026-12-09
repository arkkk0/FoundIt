import React, { useEffect, useState, type FormEvent } from 'react';
import { useAuth } from '../auth';
import { Link, useNavigate, useSearchParams } from 'react-router-dom';
import { Search, PlusCircle, Bell, MapPin } from 'lucide-react'

export const Header: React.FC = () => {
  const { user, loading, logout } = useAuth();
  const [signingOut, setSigningOut] = useState(false);
  const [error, setError] = useState('');
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const [search, setSearch] = useState(searchParams.get('q') ?? '');

  // Keep the box in step with the page (e.g. cleared when you go back to all posts)
  useEffect(() => {
    setSearch(searchParams.get('q') ?? '');
  }, [searchParams]);

  // Searching shows the matching posts on the home page: /?q=black+bottle
  function submitSearch(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const query = search.trim();
    navigate(query ? `/?q=${encodeURIComponent(query)}` : '/');
  }

  async function signOut() {
    setSigningOut(true);
    setError('');
    try {
      await logout();
    } catch {
      setError('Could not sign out. Please try again.');
    } finally {
      setSigningOut(false);
    }
}
  return (
    <header className="header">
      <div>
        <div className="header-inner">
          
          {/* Logo -> Links to / */}
          <div className="logo">
            <MapPin />
            <Link to="/">
              Found<span>It</span>
            </Link>
          </div>

          {/* Quick Search Bar */}
          <form role="search" onSubmit={submitSearch}>
            <div className="search">
              <Search />
              <input
                type="search"
                name="q"
                aria-label="Search posts"
                placeholder="Search lost & found items..."
                value={search}
                onChange={(event) => setSearch(event.target.value)}
              />
            </div>
          </form>

          {/* Actions */}
          <div className="actions">
            {/* Create Post -> Links to /create */}
            <Link to="/create" className="button">
              <PlusCircle />
              <span>Create Post</span>
            </Link>

            <button aria-label="Notifications">
              <Bell />
            </button>

              {!loading && (user ? (
              <>
                <Link to="/account">{user.display_name}</Link>
                <button type="button" onClick={signOut} disabled={signingOut}>
                  Log out
                </button>
              </>
            ) : (
              <Link to="/login">Sign In</Link>
            ))}
            {error && <span role="alert">{error}</span>}
          </div>

        </div>
      </div>
    </header>
  );
};