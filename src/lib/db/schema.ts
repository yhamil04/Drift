export const SCHEMA_VERSION = 1;

export const CREATE_POINTERS_TABLE = `
  CREATE TABLE IF NOT EXISTS pointers (
    id TEXT PRIMARY KEY NOT NULL,
    text TEXT NOT NULL,
    created_at TEXT NOT NULL,
    updated_at TEXT NOT NULL,
    status TEXT NOT NULL DEFAULT 'active',
    last_viewed_at TEXT,
    archived_at TEXT,
    sync_version INTEGER NOT NULL DEFAULT 0,
    synced_at TEXT,
    local_only INTEGER NOT NULL DEFAULT 1
  );
`;

export const CREATE_POINTERS_INDEXES = `
  CREATE INDEX IF NOT EXISTS idx_pointers_status ON pointers(status);
  CREATE INDEX IF NOT EXISTS idx_pointers_created_at ON pointers(created_at);
  CREATE INDEX IF NOT EXISTS idx_pointers_archived_at ON pointers(archived_at);
`;

export const CREATE_SETTINGS_TABLE = `
  CREATE TABLE IF NOT EXISTS settings (
    key TEXT PRIMARY KEY NOT NULL,
    value TEXT NOT NULL,
    updated_at TEXT NOT NULL
  );
`;

export const CREATE_SCHEMA_VERSION_TABLE = `
  CREATE TABLE IF NOT EXISTS schema_version (
    version INTEGER PRIMARY KEY,
    applied_at TEXT NOT NULL
  );
`;
