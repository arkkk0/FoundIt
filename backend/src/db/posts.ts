import { sql } from 'kysely'
import { db } from './index.js'
import type { NewPost, PostUpdate } from './types.js'

export async function createPost(post: NewPost) {
  return db
    .insertInto('posts')
    .values(post)
    .returningAll()
    .executeTakeFirstOrThrow()
}

// The searchable text of a post. Must match the index in migrations/005_add_post_search_index.ts.
const searchDocument = sql`(
  setweight(to_tsvector('english', coalesce(title, '')), 'A') ||
  setweight(to_tsvector('english', coalesce(description, '')), 'B') ||
  setweight(to_tsvector('english', coalesce(location_label, '')), 'C')
)`

// Turns what the user typed into a Postgres search query: "black bott" -> "black:* & bott:*".
// Every word must match, and ":*" lets a partial word match the start of a longer one.
// Only letters and digits are kept, so nothing the user types can break the query.
function toSearchQuery(text: string): string | null {
  const words = text.toLowerCase().match(/[\p{L}\p{N}]+/gu)?.slice(0, 10)
  return words?.length ? words.map((word) => `${word}:*`).join(' & ') : null
}

// All posts, newest first. With a search, only matching posts, best matches first.
export async function getPosts(search = '') {
  const query = toSearchQuery(search)
  if (!query) {
    return db.selectFrom('posts').selectAll().orderBy('created_at', 'desc').execute()
  }

  const tsQuery = sql`to_tsquery('english', ${query})`
  return db
    .selectFrom('posts')
    .selectAll()
    .where(sql<boolean>`${searchDocument} @@ ${tsQuery}`)
    .orderBy(sql`ts_rank(${searchDocument}, ${tsQuery})`, 'desc')
    .orderBy('created_at', 'desc')
    .execute()
}

export async function getPostById(id: number) {
  return db
    .selectFrom('posts')
    .selectAll()
    .where('id', '=', id)
    .executeTakeFirst()
}

export async function updatePost(id: number, authorId: number, changes: PostUpdate) {
  return db
    .updateTable('posts')
    .set({
      ...changes,
      updated_at: new Date()
    })
    .where('id', '=', id)
    .where('author_id', '=', authorId)
    .returningAll()
    .executeTakeFirst()
}

export async function deletePost(id: number, authorId: number) {
  return db
    .deleteFrom('posts')
    .where('id', '=', id)
    .where('author_id', '=', authorId)
    .executeTakeFirst()
}