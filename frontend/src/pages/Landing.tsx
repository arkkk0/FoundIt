import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../auth';
import { FEATURE_ART } from '../components/LandingArt';
import alchemist from '../assets/landing/alchemist.jpg';
import airpods from '../assets/landing/airpods.jpg';
import hydroflask from '../assets/landing/hydroflask.jpg';

// The example items from the design, shown on the landing page
const SHOWCASE = [
  { img: alchemist, alt: 'Paperback copy of The Alchemist', status: 'Lost', className: 'lost', title: 'The Alchemist, paperback', place: 'Student Union · Oct 22', imgClass: 'showcase-book' },
  { img: airpods, alt: 'White AirPods Pro in an open charging case', status: 'Found', className: 'found', title: 'AirPods Pro', place: 'Library Front Desk · Oct 25', imgClass: 'showcase-tall' },
  { img: hydroflask, alt: 'Light blue Hydro Flask water bottle', status: 'Returned', className: 'returned', title: 'Hydro Flask, light blue', place: 'Back with its owner · Oct 20', imgClass: 'showcase-tall showcase-multiply' },
];

const FEATURES = [
  { title: 'Photos and map pins', body: 'Every post shows what the item looks like and the campus building it was in, pinned on a map.' },
  { title: 'Search that finds it', body: 'Type a few words and FoundIt searches titles, descriptions and places, best matches first. Filter by Lost, Found or category.' },
  { title: 'Private by design', body: 'Finders never post a phone number. They add a question only the real owner could answer.' },
  { title: 'Official drop-off points', body: 'Rather not meet up? Leave it at the library, Student Union or campus police, and the post says where.' },
  { title: 'Talk it through', body: 'Ask questions and share sightings in the comments on every post. Owners can edit or remove their posts any time.' },
];

export const Landing = () => {
  const { user } = useAuth();
  const [feature, setFeature] = useState(0);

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
          <div className="showcase-grid">
            {SHOWCASE.map((item) => (
              <figure key={item.title} className="showcase-item">
                <div className="showcase-photo">
                  <img src={item.img} alt={item.alt} className={item.imgClass} />
                </div>
                <div aria-hidden="true" className="showcase-shadow" />
                <figcaption>
                  <span className={`status ${item.className}`}>{item.status}</span>
                  <span className="showcase-title">{item.title}</span>
                  <span className="showcase-place">{item.place}</span>
                </figcaption>
              </figure>
            ))}
          </div>
        </div>
        <p className="showcase-note">Lost, found, returned. Every post has a photo, category, place and date.</p>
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
