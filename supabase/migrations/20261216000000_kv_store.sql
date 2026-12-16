CREATE TABLE IF NOT EXISTS kv_store_8f22fd6d (
  key TEXT NOT NULL PRIMARY KEY,
  value JSONB NOT NULL
);

-- Only the edge function (service role) touches this table; block direct public access.
ALTER TABLE kv_store_8f22fd6d ENABLE ROW LEVEL SECURITY;
