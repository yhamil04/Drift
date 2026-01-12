import { useEffect, useCallback } from 'react';
import { usePointerStore } from '@/src/stores';
import type { CreatePointerInput } from '@/src/types';

export function usePointers() {
  const {
    pointers,
    isLoading,
    error,
    loadPointers,
    createPointer,
    updatePointer,
    archivePointer,
    keepPointer,
    deletePointer,
  } = usePointerStore();

  useEffect(() => {
    loadPointers();
  }, [loadPointers]);

  const capture = useCallback(
    async (text: string) => {
      if (!text.trim()) return null;
      return createPointer({ text: text.trim() });
    },
    [createPointer]
  );

  const refresh = useCallback(() => {
    loadPointers();
  }, [loadPointers]);

  return {
    pointers,
    isLoading,
    error,
    capture,
    update: updatePointer,
    archive: archivePointer,
    keep: keepPointer,
    remove: deletePointer,
    refresh,
  };
}

export function useArchivedPointers() {
  const { archivedPointers, isLoading, loadArchivedPointers, searchPointers, deletePointer, restorePointer } =
    usePointerStore();

  useEffect(() => {
    loadArchivedPointers();
  }, [loadArchivedPointers]);

  const search = useCallback(
    async (query: string) => {
      if (!query.trim()) {
        loadArchivedPointers();
        return archivedPointers;
      }
      return searchPointers(query);
    },
    [searchPointers, loadArchivedPointers, archivedPointers]
  );

  const refresh = useCallback(() => {
    loadArchivedPointers();
  }, [loadArchivedPointers]);

  return {
    pointers: archivedPointers,
    isLoading,
    search,
    restore: restorePointer,
    remove: deletePointer,
    refresh,
  };
}
