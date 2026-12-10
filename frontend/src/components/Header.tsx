import React, { useEffect, useState, type FormEvent } from 'react';
import { useAuth } from '../auth';
import { Link, useLocation, useNavigate, useSearchParams } from 'react-router-dom';
import { LogoMark } from './Logo';

// "Raey Asse" -> "RA", used for the account circle
function initials(name: string) {
  return name.split(/\s+/).filter(Boolean).slice(0, 2).map((part) => part[0].toUpperCase()).join('') || '?';
}

export const Header: React.FC = () => {
  const { user, loading, logout } = useAuth();
  const [signingOut, setSigningOut] = useState(false);
  const [error, setError] = useState('');
  const navigate = useNavigate();
  const onLanding = useLocation().pathname === '/';
  const [searchParams] = useSearchParams();
  const [search, setSearch] = useState(searchParams.get('q') ?? '');

  // Keep the box in step with the page (e.g. cleared when you go back to all posts)
  useEffect(() => {
    setSearch(searchParams.get('q') ?? '');
  }, [searchParams]);

  // Searching shows the matching posts on the Browse page: /posts?q=black+bottle
  function submitSearch(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const query = search.trim();
    navigate(query ? `/posts?q=${encodeURIComponent(query)}` : '/posts');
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
      <div className="header-inner">
        <Link to="/" className="logo">
          <LogoMark />
          <span>FoundIt</span>
        </Link>

        <nav className="header-nav" aria-label="Main">
          {onLanding && <a href="#how">How It Works</a>}
          {onLanding && <a href="#features">Features</a>}
          <Link to="/posts">Browse</Link>
        </nav>

        <form role="search" className="search" onSubmit={submitSearch}>
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#6E6E73" strokeWidth="2.2" strokeLinecap="round" aria-hidden="true">
            <circle cx="11" cy="11" r="7" />
            <path d="M20 20l-3.5-3.5" />
          </svg>
          <input
            type="search"
            name="q"
            aria-label="Search posts"
            placeholder="Search"
            value={search}
            onChange={(event) => setSearch(event.target.value)}
          />
        </form>

        <div className="actions">
          {!loading && (user ? (
            <>
              <button type="button" className="text-button" onClick={signOut} disabled={signingOut}>
                Log out
              </button>
              <Link to="/account" className="avatar" aria-label={`Your account (${user.display_name})`} title={user.display_name}>
                {initials(user.display_name)}
              </Link>
              <Link to="/create" className="button">
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" aria-hidden="true">
                  <path d="M12 5v14M5 12h14" />
                </svg>
                New Post
              </Link>
            </>
          ) : (
            <>
              <Link to="/login" className="text-link">Sign In</Link>
              <Link to="/signup" className="button">Create Account</Link>
            </>
          ))}
          {error && <span role="alert">{error}</span>}
        </div>
      </div>
    </header>
  );
};
