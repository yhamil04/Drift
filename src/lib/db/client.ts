import * as SQLite from 'expo-sqlite';
import * as Crypto from 'expo-crypto';
import type { Pointer, CreatePointerInput, UpdatePointerInput, PointerStatus } from '@/src/types';
import {
  SCHEMA_VERSION,
  CREATE_POINTERS_TABLE,
  CREATE_POINTERS_INDEXES,
  CREATE_SETTINGS_TABLE,
  CREATE_SCHEMA_VERSION_TABLE,
} from './schema';

let db: SQLite.SQLiteDatabase | null = null;

export async function getDatabase(): Promise<SQLite.SQLiteDatabase> {
  if (db) return db;

  db = await SQLite.openDatabaseAsync('drift.db');
  await initializeDatabase(db);
  return db;
}

async function initializeDatabase(database: SQLite.SQLiteDatabase): Promise<void> {
  await database.execAsync(CREATE_POINTERS_TABLE);
  await database.execAsync(CREATE_POINTERS_INDEXES);
  await database.execAsync(CREATE_SETTINGS_TABLE);
  await database.execAsync(CREATE_SCHEMA_VERSION_TABLE);

  const version = await database.getFirstAsync<{ version: number }>(
    'SELECT version FROM schema_version ORDER BY version DESC LIMIT 1'
  );

  if (!version) {
    await database.runAsync(
      'INSERT OR IGNORE INTO schema_version (version, applied_at) VALUES (?, ?)',
      SCHEMA_VERSION,
      new Date().toISOString()
    );
  }
}

function rowToPointer(row: any): Pointer {
  return {
    id: row.id,
    text: row.text,
    createdAt: row.created_at,
    updatedAt: row.updated_at,
    status: row.status as PointerStatus,
    lastViewedAt: row.last_viewed_at,
    archivedAt: row.archived_at,
    syncVersion: row.sync_version,
    syncedAt: row.synced_at,
    localOnly: row.local_only === 1,
  };
}

export async function createPointer(input: CreatePointerInput): Promise<Pointer> {
  const database = await getDatabase();
  const now = new Date().toISOString();
  const id = Crypto.randomUUID();

  await database.runAsync(
    `INSERT INTO pointers (id, text, created_at, updated_at, status, sync_version, local_only)
     VALUES (?, ?, ?, ?, 'active', 0, 1)`,
    id,
    input.text,
    now,
    now
  );

  const pointer = await database.getFirstAsync<any>(
    'SELECT * FROM pointers WHERE id = ?',
    id
  );

  return rowToPointer(pointer);
}

export async function getPointer(id: string): Promise<Pointer | null> {
  const database = await getDatabase();
  const row = await database.getFirstAsync<any>(
    'SELECT * FROM pointers WHERE id = ?',
    id
  );
  return row ? rowToPointer(row) : null;
}

export async function getActivePointers(): Promise<Pointer[]> {
  const database = await getDatabase();
  const rows = await database.getAllAsync<any>(
    `SELECT * FROM pointers
     WHERE status IN ('active', 'kept')
     ORDER BY created_at DESC`
  );
  return rows.map(rowToPointer);
}

export async function getArchivedPointers(): Promise<Pointer[]> {
  const database = await getDatabase();
  const rows = await database.getAllAsync<any>(
    `SELECT * FROM pointers
     WHERE status = 'archived'
     ORDER BY archived_at DESC`
  );
  return rows.map(rowToPointer);
}

export async function getTodaysPointers(): Promise<Pointer[]> {
  const database = await getDatabase();
  const today = new Date();
  today.setHours(0, 0, 0, 0);
  const todayISO = today.toISOString();

  const rows = await database.getAllAsync<any>(
    `SELECT * FROM pointers
     WHERE created_at >= ? AND status IN ('active', 'kept')
     ORDER BY created_at DESC`,
    todayISO
  );
  return rows.map(rowToPointer);
}

export async function getStalePointers(daysOld: number): Promise<Pointer[]> {
  const database = await getDatabase();
  const cutoffDate = new Date();
  cutoffDate.setDate(cutoffDate.getDate() - daysOld);
  const cutoffISO = cutoffDate.toISOString();

  const rows = await database.getAllAsync<any>(
    `SELECT * FROM pointers
     WHERE status = 'active'
     AND created_at < ?
     AND (last_viewed_at IS NULL OR last_viewed_at < ?)
     ORDER BY created_at ASC`,
    cutoffISO,
    cutoffISO
  );
  return rows.map(rowToPointer);
}

export async function updatePointer(id: string, input: UpdatePointerInput): Promise<Pointer | null> {
  const database = await getDatabase();
  const now = new Date().toISOString();

  const updates: string[] = ['updated_at = ?'];
  const values: any[] = [now];

  if (input.text !== undefined) {
    updates.push('text = ?');
    values.push(input.text);
  }
  if (input.status !== undefined) {
    updates.push('status = ?');
    values.push(input.status);
  }
  if (input.lastViewedAt !== undefined) {
    updates.push('last_viewed_at = ?');
    values.push(input.lastViewedAt);
  }
  if (input.archivedAt !== undefined) {
    updates.push('archived_at = ?');
    values.push(input.archivedAt);
  }

  updates.push('sync_version = sync_version + 1');
  values.push(id);

  await database.runAsync(
    `UPDATE pointers SET ${updates.join(', ')} WHERE id = ?`,
    ...values
  );

  return getPointer(id);
}

export async function archivePointer(id: string): Promise<Pointer | null> {
  return updatePointer(id, {
    status: 'archived',
    archivedAt: new Date().toISOString(),
  });
}

export async function keepPointer(id: string): Promise<Pointer | null> {
  return updatePointer(id, {
    status: 'kept',
    lastViewedAt: new Date().toISOString(),
  });
}

export async function restorePointer(id: string): Promise<Pointer | null> {
  const database = await getDatabase();
  const now = new Date().toISOString();

  await database.runAsync(
    `UPDATE pointers SET status = 'active', archived_at = NULL, updated_at = ?, sync_version = sync_version + 1 WHERE id = ?`,
    now,
    id
  );

  return getPointer(id);
}

export async function deletePointer(id: string): Promise<void> {
  const database = await getDatabase();
  await database.runAsync('DELETE FROM pointers WHERE id = ?', id);
}

export async function deleteOldArchivedPointers(retentionDays: number): Promise<number> {
  const database = await getDatabase();
  const cutoffDate = new Date();
  cutoffDate.setDate(cutoffDate.getDate() - retentionDays);
  const cutoffISO = cutoffDate.toISOString();

  const result = await database.runAsync(
    `DELETE FROM pointers WHERE status = 'archived' AND archived_at < ?`,
    cutoffISO
  );

  return result.changes;
}

export async function searchPointers(query: string): Promise<Pointer[]> {
  const database = await getDatabase();
  const searchPattern = `%${query}%`;

  const rows = await database.getAllAsync<any>(
    `SELECT * FROM pointers
     WHERE text LIKE ?
     ORDER BY created_at DESC`,
    searchPattern
  );
  return rows.map(rowToPointer);
}

export async function getPointerStats(): Promise<{
  totalActive: number;
  totalKept: number;
  totalArchived: number;
  capturedToday: number;
}> {
  const database = await getDatabase();
  const today = new Date();
  today.setHours(0, 0, 0, 0);
  const todayISO = today.toISOString();

  const stats = await database.getFirstAsync<{
    total_active: number;
    total_kept: number;
    total_archived: number;
    captured_today: number;
  }>(`
    SELECT
      COUNT(CASE WHEN status = 'active' THEN 1 END) as total_active,
      COUNT(CASE WHEN status = 'kept' THEN 1 END) as total_kept,
      COUNT(CASE WHEN status = 'archived' THEN 1 END) as total_archived,
      COUNT(CASE WHEN created_at >= ? AND status IN ('active', 'kept') THEN 1 END) as captured_today
    FROM pointers
  `, todayISO);

  return {
    totalActive: stats?.total_active ?? 0,
    totalKept: stats?.total_kept ?? 0,
    totalArchived: stats?.total_archived ?? 0,
    capturedToday: stats?.captured_today ?? 0,
  };
}

export async function getSetting<T>(key: string): Promise<T | null> {
  const database = await getDatabase();
  const row = await database.getFirstAsync<{ value: string }>(
    'SELECT value FROM settings WHERE key = ?',
    key
  );
  return row ? JSON.parse(row.value) : null;
}

export async function setSetting<T>(key: string, value: T): Promise<void> {
  const database = await getDatabase();
  const now = new Date().toISOString();
  await database.runAsync(
    `INSERT OR REPLACE INTO settings (key, value, updated_at) VALUES (?, ?, ?)`,
    key,
    JSON.stringify(value),
    now
  );
}
