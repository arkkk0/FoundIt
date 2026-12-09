import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../auth';
import { PostCard, type PostSummary } from '../components/PostCard';
import { FEATURE_ART } from '../components/LandingArt';

const FEATURES = [
  { title: 'Photos and map pins', body: 'Every post shows what the item looks like and the campus building it was in, pinned on a map.' },
  { title: 'Search that finds it', body: 'Type a few words and FoundIt searches titles, descriptions and places, best matches first. Filter by Lost, Found or category.' },
  { title: 'Private by design', body: 'Finders never post a phone number. They add a question only the real owner could answer.' },
  { title: 'Official drop-off points', body: 'Rather not meet up? Leave it at the library, Student Union or campus police, and the post says where.' },
  { title: 'Talk it through', body: 'Ask questions and share sightings in the comments on every post. Owners can edit or remove their posts any time.' },
];

export const Landing = () => {
  const { user } = useAuth();
  const [latest, setLatest] = useState<PostSummary[]>([]);
  const [loaded, setLoaded] = useState(false);
  const [feature, setFeature] = useState(0);

  // The three newest posts fill the showcase; it stays empty until something is posted
  useEffect(() => {
    const controller = new AbortController();
    fetch('/api/posts', { signal: controller.signal })
      .then((response) => (response.ok ? response.json() : []))
      .then((posts: PostSummary[]) => setLatest(posts.slice(0, 3)))
      .catch(() => {})
      .finally(() => {
        if (!controller.signal.aborted) setLoaded(true);
      });
    return () => controller.abort();
  }, []);

  return (
    <div className="landing">
      <section aria-labelledby="hero-h" className="hero">
        <div className="hero-inner">
          <h1 id="hero-h">Lost something on campus?</h1>
          <p className="hero-lead">
            FoundIt brings every lost and found item at UNC Charlotte into one place, so yours can find its way back.
          </p>
          <div className="cta-row">
            <Link to="/create?type=lost" className="button button-large">Report a Lost Item</Link>
            <Link to="/create?type=found">Post Something You Found ›</Link>
          </div>
        </div>

        <div className="showcase">
          {latest.length > 0 ? (
            <ul className="showcase-grid" aria-label="Latest posts">
              {latest.map((post) => (
                <li key={post.id}><PostCard post={post} /></li>
              ))}
            </ul>
          ) : (
            <div className="showcase-empty">
              {loaded && (
                <>
                  <strong>Nothing posted yet</strong>
                  <span>The newest lost and found items will show up here.</span>
                </>
              )}
            </div>
          )}
        </div>
        <p className="showcase-note">Lost, found, returned. <Link to="/posts">Browse every post ›</Link></p>
      </section>

      <section id="how" aria-labelledby="how-h" className="section">
        <div className="section-inner">
          <h2 id="how-h" style={{ textAlign: 'center' }}>Three steps back to you.</h2>
          <ol className="steps">
            <li>
              <span>Step 1</span>
              <h3>Post it in a minute.</h3>
              <p>Add a photo, choose a category and pick the building where it was lost or found.</p>
            </li>
            <li>
              <span>Step 2</span>
              <h3>Search and browse.</h3>
              <p>Search by any word, or filter by Lost, Found and category to spot your item fast.</p>
            </li>
            <li>
              <span>Step 3</span>
              <h3>Prove it and pick it up.</h3>
              <p>Answer the finder’s question in the comments, then collect it from them or the drop-off point.</p>
            </li>
          </ol>
        </div>
      </section>

      <section id="features" aria-labelledby="feat-h" className="section section-gray">
        <div className="section-inner" style={{ gap: 48 }}>
          <h2 id="feat-h" style={{ maxWidth: 700 }}>One place for the whole campus.</h2>
          <div className="features">
            <ul className="feature-list">
              {FEATURES.map((item, index) => (
                <li key={item.title}>
                  <button type="button" aria-expanded={feature === index} onClick={() => setFeature(index)}>
                    <span className="feature-title">{item.title}</span>
                    {feature === index && <span className="feature-body">{item.body}</span>}
                  </button>
                </li>
              ))}
            </ul>
            <div className="feature-art">{FEATURE_ART[feature]}</div>
          </div>
        </div>
      </section>

      <section aria-labelledby="cta-h" className="section closing">
        <div className="section-inner">
          <h2 id="cta-h">Help it find its way back.</h2>
          <p>Free for UNC Charlotte students and staff.</p>
          <div className="cta-row" style={{ paddingTop: 8 }}>
            {user ? (
              <Link to="/create" className="button button-large">New Post</Link>
            ) : (
              <Link to="/signup" className="button button-large">Create Account</Link>
            )}
            <Link to="/posts">Browse Items ›</Link>
          </div>
        </div>
      </section>
    </div>
  );
};
