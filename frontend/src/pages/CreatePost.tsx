import React, { useState, type SubmitEvent } from 'react';
import { useNavigate, Link, useSearchParams } from 'react-router-dom';
import { useAuth } from '../auth';
import { uploadPhoto } from '../api/uploadPhoto';
import { CampusBuildingDropdown } from '../components/CampusBuildingDropdown';
import { CATEGORIES } from '../components/PostCard';
import { Chevrons } from '../components/Logo';

export const CreatePost = () => {
  const { user, loading } = useAuth();
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  // The landing page links here with ?type=lost or ?type=found
  const [postType, setPostType] = useState<'lost' | 'found'>(
    searchParams.get('type') === 'found' ? 'found' : 'lost'
  );
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState('');

  async function handleSubmit(event: SubmitEvent<HTMLFormElement>) {
    event.preventDefault();

    const data = new FormData(event.currentTarget);
    const text = (name: string) => String(data.get(name) ?? '').trim();

    const title = text('title');
    const description = text('description');
    const photo = data.get('photo');
    const hasPhoto = photo instanceof File && photo.size > 0;
    const verificationQuestion = text('verification_question');
    const latitude = text('latitude');
    const longitude = text('longitude');
    const locationLabel = text('location_label');

    if (
      !title ||
      !description ||
      !locationLabel ||
      !latitude ||
      !longitude ||
      !Number.isFinite(Number(latitude)) ||
      !Number.isFinite(Number(longitude)) ||
      (postType === 'found' && (!hasPhoto || !verificationQuestion))
    ) {
      setError('Please complete all required fields.');
      return;
    }

    setSubmitting(true);
    setError('');

    try {
      // Found posts need a photo: upload it first, then save its key with the post
      const imageKey = hasPhoto ? await uploadPhoto(photo as File) : null;

      const response = await fetch('/api/posts', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          category_id: Number(text('category_id')),
          type: postType,
          title,
          description,
          latitude: Number(text('latitude')),
          longitude: Number(text('longitude')),
          location_label: text('location_label') || null,
          event_date: new Date(text('event_date')).toISOString(),
          image_key: imageKey,
          verification_question:
            postType === 'found' ? verificationQuestion : null,
          drop_off_point_id:
            postType === 'found' && text('drop_off_point_id')
              ? Number(text('drop_off_point_id'))
              : null,
        }),
      });

      if (!response.ok) {
        const failure = await response.json();
        throw new Error(failure.error || 'Failed to create post.');
      }

      navigate('/posts');
    } catch (err) {
      setError(
        err instanceof Error ? err.message : 'Failed to create post.'
      );
    } finally {
      setSubmitting(false);
    }
  }

  if (loading) return <p className="muted">Checking session…</p>;
  if (!user) return <p><Link to="/login">Sign in</Link> to create a post.</p>;

  const isFound = postType === 'found';

  return (
    <div className="sheet">
      <div className="sheet-head">
        <Link to="/posts">Cancel</Link>
        <h1>New Post</h1>
        <span />
      </div>

      <form onSubmit={handleSubmit}>
        <fieldset disabled={submitting} style={{ display: 'flex', flexDirection: 'column', gap: 32 }}>
          <input type="hidden" name="type" value={postType} />
          <div role="group" aria-label="Post type" className="segmented">
            <button type="button" aria-pressed={!isFound} onClick={() => setPostType('lost')}>
              I Lost Something
            </button>
            <button type="button" aria-pressed={isFound} onClick={() => setPostType('found')}>
              I Found Something
            </button>
          </div>

          <fieldset className="group">
            <legend>Item</legend>
            <div className="group-box">
              <div className="row">
                <label htmlFor="title">Title</label>
                <input
                  id="title"
                  name="title"
                  type="text"
                  placeholder={isFound ? 'Keys on a blue lanyard' : 'White AirPods Pro'}
                  required
                />
              </div>
              <div className="row">
                <label htmlFor="category_id">Category</label>
                <div className="select-wrap">
                  <select id="category_id" name="category_id" required defaultValue="">
                    <option value="" disabled>Choose</option>
                    {CATEGORIES.map((category) => (
                      <option key={category.id} value={category.id}>{category.name}</option>
                    ))}
                  </select>
                  <Chevrons color="#6E6E73" />
                </div>
              </div>
              <div className="stack-row">
                <label htmlFor="description">Description</label>
                <textarea
                  id="description"
                  name="description"
                  rows={3}
                  placeholder="Colour, brand, anything that stands out"
                  required
                />
              </div>
            </div>
          </fieldset>

          <fieldset className="group">
            <legend>Where and When</legend>
            <div className="group-box">
              <div className="building-row">
                <CampusBuildingDropdown />
              </div>
              <div className="row">
                <label htmlFor="event_date">{isFound ? 'Date Found' : 'Last Seen'}</label>
                <div style={{ flex: 1, display: 'flex', justifyContent: 'flex-end' }}>
                  <input
                    id="event_date"
                    name="event_date"
                    type="datetime-local"
                    required
                  />
                </div>
              </div>
            </div>
            <p className="note">Pick the campus building where it happened. The map pin is placed for you.</p>
          </fieldset>

          <fieldset className="group">
            <legend>Photo</legend>
            <div className="group-box">
              <div className="photo-row">
                <label htmlFor="photo">
                  <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <path d="M4 8h3l2-3h6l2 3h3v11H4z" />
                    <circle cx="12" cy="13" r="3.5" />
                  </svg>
                  {isFound ? 'Photo' : 'Photo (optional)'}
                </label>
                <input
                  id="photo"
                  name="photo"
                  type="file"
                  accept="image/jpeg,image/png,image/webp,image/gif"
                  required={isFound}
                />
              </div>
            </div>
            <p className="note">
              {isFound
                ? 'Required for found items. Keep identifying details out of frame. 5 MB max.'
                : 'Optional. An old photo helps finders recognise it. 5 MB max.'}
            </p>
          </fieldset>

          {isFound && (
            <fieldset className="group">
              <legend>Return Safely</legend>
              <div className="group-box">
                <div className="stack-row">
                  <label htmlFor="verification_question">Verification Question</label>
                  <input
                    id="verification_question"
                    name="verification_question"
                    type="text"
                    placeholder="e.g. What’s attached to the keyring?"
                    required
                  />
                </div>
                <div className="row">
                  <label htmlFor="drop_off_point_id">Drop-Off</label>
                  <div className="select-wrap">
                    <select id="drop_off_point_id" name="drop_off_point_id" defaultValue="">
                      <option value="">I’ll Keep It</option>
                      <option value="1">Library Front Desk</option>
                      <option value="2">Student Union Information Desk</option>
                      <option value="3">Campus Police Lost and Found</option>
                    </select>
                    <Chevrons color="#6E6E73" />
                  </div>
                </div>
              </div>
              <p className="note">Ask something only the owner would know.</p>
            </fieldset>
          )}

          {error && <p role="alert" style={{ margin: 0 }}>{error}</p>}

          <button type="submit" className="button-block">
            {submitting ? 'Submitting...' : isFound ? 'Post Found Item' : 'Post Lost Item'}
          </button>
        </fieldset>
      </form>
    </div>
  );
};
