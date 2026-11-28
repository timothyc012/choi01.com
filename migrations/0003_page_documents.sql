-- Independent, owner-scoped Page documents; existing boards remain untouched.
CREATE TABLE IF NOT EXISTS page_documents (
  id TEXT PRIMARY KEY,
  owner_id TEXT NOT NULL,
  title TEXT NOT NULL,
  body TEXT NOT NULL,
  snapshot TEXT NOT NULL,
  revision INTEGER NOT NULL DEFAULT 1,
  created_at TEXT NOT NULL,
  updated_at TEXT NOT NULL
);
CREATE INDEX IF NOT EXISTS page_documents_owner_updated_idx ON page_documents(owner_id, updated_at DESC, id);
