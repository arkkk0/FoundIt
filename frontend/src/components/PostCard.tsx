import React from 'react';
import { Link } from 'react-router-dom';
import { postImageUrl } from '../api/uploadPhoto';
import { PhotoPlaceholder } from './Logo';

export type PostSummary = {
  id: number;
  type: 'lost' | 'found';
  title: string;
  description: string;
  category_id: number;
  location_label: string | null;
  status: 'open' | 'returned';
  image_key: string | null;
  latitude: number;
  longitude: number;
  event_date: string;
};

// Category ids match the seed data (backend/src/db/migrations/002_seed_data.ts)
export const CATEGORIES = [
  { id: 1, name: 'Electronics' },
  { id: 2, name: 'Keys' },
  { id: 3, name: 'Wallets & IDs' },
  { id: 4, name: 'Bags' },
  { id: 5, name: 'Clothing' },
  { id: 6, name: 'Water Bottles' },
  { id: 7, name: 'Books & Notes' },
  { id: 8, name: 'Jewelry & Accessories' },
  { id: 9, name: 'Other' },
];

export function categoryName(id: number) {
  return CATEGORIES.find((category) => category.id === id)?.name ?? 'Other';
}

export function shortDate(value: string) {
  return new Date(value).toLocaleDateString(undefined, { month: 'short', day: 'numeric' });
}

// "Lost", "Found" or "Returned", with its colour class. The word is always shown, so colour is never the only cue.
export function statusOf(post: Pick<PostSummary, 'type' | 'status'>) {
  if (post.status === 'returned') return { word: 'Returned', className: 'returned' };
  return post.type === 'lost' ? { word: 'Lost', className: 'lost' } : { word: 'Found', className: 'found' };
}

export const PostCard: React.FC<{ post: PostSummary }> = ({ post }) => {
  const status = statusOf(post);
  return (
    <Link to={`/posts/${post.id}`} className="post-card">
      <div className="post-card-image" style={post.status === 'returned' ? { opacity: 0.55 } : undefined}>
        {post.image_key ? <img src={postImageUrl(post.id)} alt={post.title} onError={(event) => { event.currentTarget.style.display = 'none'; }} /> : <PhotoPlaceholder />}
      </div>
      <div className="post-card-body">
        <span className={`status ${status.className}`}>{status.word} · {shortDate(post.event_date)}</span>
        <span className="post-card-title">{post.title}</span>
        <span className="post-card-place">{post.location_label ?? categoryName(post.category_id)}</span>
      </div>
    </Link>
  );
};
