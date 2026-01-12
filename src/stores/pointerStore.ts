import { create } from 'zustand';
import type { Pointer, CreatePointerInput } from '@/src/types';
import * as db from '@/src/lib/db';

interface PointerState {
  pointers: Pointer[];
  archivedPointers: Pointer[];
  isLoading: boolean;
  error: string | null;

  loadPointers: () => Promise<void>;
  loadArchivedPointers: () => Promise<void>;
  createPointer: (input: CreatePointerInput) => Promise<Pointer>;
  updatePointer: (id: string, text: string) => Promise<void>;
  archivePointer: (id: string) => Promise<void>;
  restorePointer: (id: string) => Promise<void>;
  keepPointer: (id: string) => Promise<void>;
  deletePointer: (id: string) => Promise<void>;
  searchPointers: (query: string) => Promise<Pointer[]>;
}

export const usePointerStore = create<PointerState>((set, get) => ({
  pointers: [],
  archivedPointers: [],
  isLoading: false,
  error: null,

  loadPointers: async () => {
    set({ isLoading: true, error: null });
    try {
      const pointers = await db.getActivePointers();
      set({ pointers, isLoading: false });
    } catch (error) {
      set({ error: (error as Error).message, isLoading: false });
    }
  },

  loadArchivedPointers: async () => {
    set({ isLoading: true, error: null });
    try {
      const archivedPointers = await db.getArchivedPointers();
      set({ archivedPointers, isLoading: false });
    } catch (error) {
      set({ error: (error as Error).message, isLoading: false });
    }
  },

  createPointer: async (input: CreatePointerInput) => {
    const pointer = await db.createPointer(input);
    set((state) => ({
      pointers: [pointer, ...state.pointers],
    }));
    return pointer;
  },

  updatePointer: async (id: string, text: string) => {
    const updated = await db.updatePointer(id, { text });
    if (updated) {
      set((state) => ({
        pointers: state.pointers.map((p) => (p.id === id ? updated : p)),
        archivedPointers: state.archivedPointers.map((p) => (p.id === id ? updated : p)),
      }));
    }
  },

  archivePointer: async (id: string) => {
    const archived = await db.archivePointer(id);
    if (archived) {
      set((state) => ({
        pointers: state.pointers.filter((p) => p.id !== id),
        archivedPointers: [archived, ...state.archivedPointers],
      }));
    }
  },

  restorePointer: async (id: string) => {
    const restored = await db.restorePointer(id);
    if (restored) {
      set((state) => ({
        archivedPointers: state.archivedPointers.filter((p) => p.id !== id),
        pointers: [restored, ...state.pointers.filter((p) => p.id !== id)],
      }));
    }
  },

  keepPointer: async (id: string) => {
    const kept = await db.keepPointer(id);
    if (kept) {
      set((state) => ({
        pointers: state.pointers.map((p) => (p.id === id ? kept : p)),
      }));
    }
  },

  deletePointer: async (id: string) => {
    await db.deletePointer(id);
    set((state) => ({
      pointers: state.pointers.filter((p) => p.id !== id),
      archivedPointers: state.archivedPointers.filter((p) => p.id !== id),
    }));
  },

  searchPointers: async (query: string) => {
    return db.searchPointers(query);
  },
}));
