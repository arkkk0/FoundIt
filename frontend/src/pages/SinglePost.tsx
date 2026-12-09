
import React, { useEffect, useState, type SubmitEvent } from 'react';
import { Link, useParams, useNavigate } from 'react-router-dom';
import { useAuth } from '../auth';
import { postImageUrl } from '../api/uploadPhoto';
import { PostMap } from '../components/PostMap';
import { categoryName, statusOf } from '../components/PostCard';
import { PhotoPlaceholder } from '../components/Logo';

// Drop-off point ids match the seed data
const DROP_OFF_POINTS: Record<number, string> = {
  1: 'Library Front Desk',
  2: 'Student Union Information Desk',
  3: 'Campus Police Lost and Found',
};

type Post = {
  id: number;
  author_id: number;
  title: string;
  type: 'lost' | 'found';
  category_id: number;
  drop_off_point_id: number | null;
  verification_question: string | null;
  description: string;
  location_label: string | null;
  event_date: string;
  status: 'open' | 'returned';
  image_key: string | null;
  latitude: number;
  longitude: number;
};

type Comment = {
  author_name: string;
  id: number;
  author_id: number;
  body: string;
  created_at: string;
};

export const SinglePost = () => {
  const { id } = useParams<{ id: string }>();
  const { user, loading: authLoading } = useAuth();
  const navigate = useNavigate();

  const [deleting, setDeleting] = useState(false);
  const [deleteError, setDeleteError] = useState('');
  const [post, setPost] = useState<Post | null>(null);
  const [comments, setComments] = useState<Comment[]>([]);
  const [body, setBody] = useState('');
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [commentError, setCommentError] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [deletingCommentId, setDeletingCommentId] = useState<number | null>(
    null
  );

  useEffect(() => {
    const controller = new AbortController();

    setPost(null);
    setComments([]);
    setBody('');
    setError('');
    setCommentError('');
    setLoading(true);

    async function loadPost() {
      try {
        const response = await fetch(`/api/posts/${id}`, {
          signal: controller.signal,
        });

        if (!response.ok) {
          throw new Error(
            response.status === 404
              ? 'Post not found.'
              : 'Failed to load post.'
          );
        }

        const data: Post = await response.json();
        setPost(data);
      } catch (err) {
        if (controller.signal.aborted) return;

        setError(
          err instanceof Error ? err.message : 'Failed to load post.'
        );
      } finally {
        if (!controller.signal.aborted) {
          setLoading(false);
        }
      }
    }

    async function loadComments() {
      try {
        const response = await fetch(`/api/posts/${id}/comments`, {
          signal: controller.signal,
        });

        if (!response.ok) {
          throw new Error('Failed to load comments.');
        }

        const data: Comment[] = await response.json();
        setComments(data);
      } catch (err) {
        if (controller.signal.aborted) return;

        setCommentError(
          err instanceof Error ? err.message : 'Failed to load comments.'
        );
      }
    }

    void loadPost();
    void loadComments();

    return () => controller.abort();
  }, [id]);

  async function handleSubmit(event: SubmitEvent<HTMLFormElement>) {
    event.preventDefault();

    const trimmedBody = body.trim();

    if (!trimmedBody || trimmedBody.length > 2000) {
      setCommentError('Enter a comment between 1 and 2000 characters.');
      return;
    }

    setSubmitting(true);
    setCommentError('');

    try {
      const response = await fetch(`/api/posts/${id}/comments`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ body: trimmedBody }),
      });

      if (!response.ok) {
        const failure = await response.json();
        throw new Error(failure.error || 'Failed to add comment.');
      }

      const comment: Comment = await response.json();
      setComments((previous) => [...previous, comment]);
      setBody('');
    } catch (err) {
      setCommentError(
        err instanceof Error ? err.message : 'Failed to add comment.'
      );
    } finally {
      setSubmitting(false);
    }
  }

  async function handleDeleteComment(commentId: number) {
    if (!window.confirm('Are you sure you want to delete this comment?')) {
      return;
    }

    setDeletingCommentId(commentId);
    setCommentError('');

    try {
      const response = await fetch(`/api/comments/${commentId}`, {
        method: 'DELETE',
      });

      if (!response.ok) {
        const failure = await response.json().catch(() => null);
        throw new Error(failure?.error || 'Failed to delete comment.');
      }

      setComments((previous) =>
        previous.filter((comment) => comment.id !== commentId)
      );
    } catch (err) {
      setCommentError(
        err instanceof Error ? err.message : 'Failed to delete comment.'
      );
    } finally {
      setDeletingCommentId(null);
    }
  }

  async function removePost() {
    if (!post || !window.confirm('Delete this post and its comments?')) {
      return;
    }

    setDeleting(true);
    setDeleteError('');

    try {
      const response = await fetch(`/api/posts/${post.id}`, {
        method: 'DELETE',
      });

      if (!response.ok) {
        const failure = await response.json().catch(() => null);
        throw new Error(failure?.error ?? 'Could not delete post.');
      }

      navigate('/posts', { replace: true });
    } catch (err) {
      setDeleteError(
        err instanceof Error ? err.message : 'Could not delete post.'
      );
    } finally {
      setDeleting(false);
    }
  }

  if (loading) {
    return (
      <p className="muted">Loading post...</p>
    );
  }

  if (error || !post) {
    return (
      <div className="empty-state">
        <strong>{error || 'Post not found.'}</strong>
        <Link to="/posts">Back to all posts</Link>
      </div>
    );
  }

  const status = statusOf(post);
  const isOwner = user?.id === post.author_id;

  return (
    <>
      <Link to="/posts" className="back-link">‹ Browse</Link>

      <div className="post-layout">
        <div className="post-main">
          <div className="photo-frame">
            <div>
              {post.image_key ? (
                <img src={postImageUrl(post.id)} alt={post.title} />
              ) : (
                <PhotoPlaceholder />
              )}
            </div>
          </div>

          <section aria-labelledby="comments-h" className="comments">
            <h2 id="comments-h">Comments</h2>

            {commentError && <p role="alert">{commentError}</p>}

            {comments.length === 0 && !commentError && (
              <p className="muted" style={{ margin: '0 4px' }}>No comments yet.</p>
            )}

            {comments.length > 0 && (
              <ul className="comment-list">
                {comments.map((comment) => (
                  <li key={comment.id}>
                    <span className="avatar">{comment.author_name.slice(0, 1).toUpperCase()}</span>
                    <div className="comment-body">
                      <span className="comment-meta">
                        <strong>{comment.author_name}</strong>
                        <span className="muted">
                          ·{' '}
                          <time dateTime={comment.created_at}>
                            {new Date(comment.created_at).toLocaleString()}
                          </time>
                        </span>
                        {user?.id === comment.author_id && (
                          <button
                            type="button"
                            className="button-plain danger"
                            style={{ marginLeft: 'auto', padding: '0 4px' }}
                            onClick={() => handleDeleteComment(comment.id)}
                            disabled={deletingCommentId === comment.id}
                          >
                            {deletingCommentId === comment.id
                              ? 'Deleting...'
                              : 'Delete'}
                          </button>
                        )}
                      </span>
                      <p>{comment.body}</p>
                    </div>
                  </li>
                ))}
              </ul>
            )}

            {user ? (
              <form onSubmit={handleSubmit} className="comment-form">
                <label htmlFor="comment" className="sr-only">Add a comment</label>

                <textarea
                  id="comment"
                  value={body}
                  onChange={(event) => setBody(event.target.value)}
                  maxLength={2000}
                  rows={1}
                  placeholder="Add a comment"
                  required
                  disabled={submitting}
                />

                <button
                  type="submit"
                  disabled={submitting || !body.trim()}
                >
                  {submitting ? 'Posting...' : 'Post Comment'}
                </button>
              </form>
            ) : (
              !authLoading && (
                <p style={{ margin: '0 4px' }}>
                  <Link to="/login">Sign in</Link> to comment.
                </p>
              )
            )}
          </section>
        </div>

        <div className="post-side">
          <div className="post-title">
            <span className={`status ${status.className}`}>
              {status.word} ·{' '}
              <time dateTime={post.event_date}>
                {new Date(post.event_date).toLocaleDateString(undefined, { month: 'short', day: 'numeric', year: 'numeric' })}
              </time>
            </span>
            <h1>{post.title}</h1>
            <p>{post.description}</p>
          </div>

          <dl className="details">
            <div><dt>Category</dt><dd>{categoryName(post.category_id)}</dd></div>
            {post.location_label && (
              <div><dt>{post.type === 'lost' ? 'Lost at' : 'Found at'}</dt><dd>{post.location_label}</dd></div>
            )}
            <div>
              <dt>Date &amp; time</dt>
              <dd>{new Date(post.event_date).toLocaleString()}</dd>
            </div>
            {post.drop_off_point_id && (
              <div><dt>Pick up at</dt><dd>{DROP_OFF_POINTS[post.drop_off_point_id] ?? 'Drop-off point'}</dd></div>
            )}
            {post.type === 'found' && post.verification_question && (
              <div><dt>Finder asks</dt><dd>{post.verification_question}</dd></div>
            )}
            <div><dt>Status</dt><dd>{post.status === 'returned' ? 'Returned' : 'Open'}</dd></div>
          </dl>

          <div className="map-box">
            <PostMap
              latitude={post.latitude}
              longitude={post.longitude}
              locationLabel={post.location_label}
            />
          </div>

          {isOwner && (
            <div className="owner-actions">
              <Link to={`/posts/${post.id}/edit`}>Edit post</Link>
              <button type="button" className="button-plain danger" onClick={removePost} disabled={deleting}>
                {deleting ? 'Deleting…' : 'Delete post'}
              </button>
            </div>
          )}

          {deleteError && <p role="alert">{deleteError}</p>}
        </div>
      </div>
    </>
  );
};
