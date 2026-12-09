import { type Kysely, sql } from 'kysely'

// Full-text search on posts. A GIN index is Postgres's inverted index: it maps each word
// to the posts that contain it, so a search doesn't have to scan every post.
// Title words rank highest (A), then description (B), then location (C).
// This expression must match searchDocument in src/db/posts.ts exactly, or Postgres won't use the index.
export async function up(db: Kysely<unknown>): Promise<void> {
  await sql`
    create index posts_search_idx on posts using gin ((
      setweight(to_tsvector('english', coalesce(title, '')), 'A') ||
      setweight(to_tsvector('english', coalesce(description, '')), 'B') ||
      setweight(to_tsvector('english', coalesce(location_label, '')), 'C')
    ))
  `.execute(db)
}

export async function down(db: Kysely<unknown>): Promise<void> {
  await sql`drop index if exists posts_search_idx`.execute(db)
}
