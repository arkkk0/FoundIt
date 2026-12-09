import React,{ useEffect, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { postImageUrl } from '../api/uploadPhoto';
import { PostMap } from '../components/PostMap';

type PostSummary = {
  id: number;
  type: 'lost' | 'found';
  title: string;
  description: string;
  location_label: string | null;
  status: 'open' | 'returned';
  image_key: string | null;
  latitude: number;
  longitude: number;
};

export const AllPosts = () => {
  const [posts, setPosts] = useState<PostSummary[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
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

  return (
    <main>
      {search ? (
        <>
          <h1>Results for “{search}”</h1>
          <p>
            {!loading && !error && `${posts.length} ${posts.length === 1 ? 'post' : 'posts'} found · `}
            <Link to="/">Show all posts</Link>
          </p>
        </>
      ) : (
        <h1>All Lost &amp; Found Posts</h1>
      )}

      {loading && <p>Loading posts...</p>}

      {error && <p>{error}</p>}

      {!loading && !error && posts.length === 0 && (
        search
          ? <p>No posts match your search. Try fewer or different words.</p>
          : <p>No posts yet. <Link to="/create">Create a post</Link>.</p>
      )}

      {!loading && !error && posts.length > 0 && (
        <ul>
          {posts.map((post) => (
            <li key={post.id}>
              <article>
                {post.image_key && (
                  <img src={postImageUrl(post.id)} alt={post.title} width={240} />
                )}
                <h2>
                  <Link to={`/posts/${post.id}`}>{post.title}</Link>
                </h2>
                <p>
                  {post.type === 'lost' ? 'Lost' : 'Found'} · {post.status}
                </p>
                <p>{post.description}</p>
                {post.location_label && (
                  <p>Location: {post.location_label}</p>
                )}
                <PostMap
                  latitude={post.latitude}
                  longitude={post.longitude}
                  locationLabel={post.location_label}
                />
              </article>
            </li>
          ))}
        </ul>
      )}
    </main>
  );
};