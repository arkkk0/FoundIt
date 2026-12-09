import React, { useEffect, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { CATEGORIES, PostCard, type PostSummary } from '../components/PostCard';
import { Chevrons } from '../components/Logo';

const TYPES = [
  { value: 'all', label: 'All' },
  { value: 'lost', label: 'Lost' },
  { value: 'found', label: 'Found' },
] as const;

export const AllPosts = () => {
  const [posts, setPosts] = useState<PostSummary[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [type, setType] = useState<'all' | 'lost' | 'found'>('all');
  const [category, setCategory] = useState('all');
  const [searchParams] = useSearchParams();
  const search = searchParams.get('q')?.trim() ?? '';

  useEffect(() => {
    const controller = new AbortController();

    async function loadPosts() {
      setLoading(true);
      setError('');
      try {
        const url = search ? `/api/posts?q=${encodeURIComponent(search)}` : '/api/posts';
        const response = await fetch(url, {
          signal: controller.signal,
        });

        if (!response.ok) {
          throw new Error('Failed to load posts.');
        }

        const data: PostSummary[] = await response.json();
        setPosts(data);
      } catch (err) {
        if (controller.signal.aborted) return;

        setError(
          err instanceof Error ? err.message : 'Failed to load posts.'
        );
      } finally {
        if (!controller.signal.aborted) {
          setLoading(false);
        }
      }
    }

    void loadPosts();

    return () => controller.abort();
  }, [search]);

  // The tabs and category menu filter the posts already loaded
  const shown = posts.filter((post) =>
    (type === 'all' || post.type === type) &&
    (category === 'all' || String(post.category_id) === category)
  );
  const filtered = type !== 'all' || category !== 'all';

  return (
    <>
      <div className="browse-head">
        <div>
          <h1>{search ? `Results for “${search}”` : 'Browse'}</h1>
          {search && <Link to="/posts">Show all posts</Link>}
        </div>
        <div className="browse-filters">
          <div role="group" aria-label="Post type" className="segmented">
            {TYPES.map((option) => (
              <button
                key={option.value}
                type="button"
                aria-pressed={type === option.value}
                onClick={() => setType(option.value)}
              >
                {option.label}
              </button>
            ))}
          </div>
          <label htmlFor="category-filter" className="sr-only">Category</label>
          <div className="select-wrap">
            <select
              id="category-filter"
              className="pill-select"
              value={category}
              onChange={(event) => setCategory(event.target.value)}
            >
              <option value="all">All Categories</option>
              {CATEGORIES.map((option) => (
                <option key={option.id} value={option.id}>{option.name}</option>
              ))}
            </select>
            <Chevrons />
          </div>
        </div>
      </div>

      {loading && <p className="count">Loading posts...</p>}

      {error && <p role="alert">{error}</p>}

      {!loading && !error && shown.length > 0 && (
        <>
          <p className="count">
            {shown.length} {shown.length === 1 ? 'item' : 'items'}{search ? ', best matches first' : ', newest first'}
          </p>
          <ul className="card-grid">
            {shown.map((post) => (
              <li key={post.id}>
                <PostCard post={post} />
              </li>
            ))}
          </ul>
        </>
      )}

      {!loading && !error && shown.length === 0 && (
        <div className="empty-state">
          <strong>No Posts</strong>
          <span className="muted">
            {search || filtered
              ? 'Nothing matches yet. Try other words or filters.'
              : 'Nothing has been posted yet. Post what you lost or found.'}
          </span>
          <Link to="/create" style={{ marginTop: 8, textDecoration: 'none' }}>New Post ›</Link>
        </div>
      )}
    </>
  );
};
