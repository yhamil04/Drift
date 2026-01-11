export type PointerStatus = 'active' | 'kept' | 'archived';

export interface Pointer {
  id: string;
  text: string;
  createdAt: string;
  updatedAt: string;
  status: PointerStatus;
  lastViewedAt: string | null;
  archivedAt: string | null;
  syncVersion: number;
  syncedAt: string | null;
  localOnly: boolean;
}

export interface CreatePointerInput {
  text: string;
}

export interface UpdatePointerInput {
  text?: string;
  status?: PointerStatus;
  lastViewedAt?: string;
  archivedAt?: string;
}
