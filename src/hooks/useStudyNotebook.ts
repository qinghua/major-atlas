import { useState, useEffect, useCallback } from 'react';
import { NodeType, TrendSignal, UserNote } from '../types/graph';

const STORAGE_KEY_FAVS = 'gaokao_atlas_favorites_v1';
const STORAGE_KEY_NOTES = 'gaokao_atlas_notes_v1';
const STORAGE_KEY_SIGNALS = 'gaokao_atlas_custom_signals_v1';

export function makeNodeKey(type: NodeType, id: string): string {
  return `${type}:${id}`;
}

export function parseNodeKey(key: string): { type: NodeType; id: string } | null {
  const idx = key.indexOf(':');
  if (idx === -1) return null;
  const type = key.slice(0, idx) as NodeType;
  const id = key.slice(idx + 1);
  if (!['university', 'major', 'career', 'company'].includes(type)) return null;
  return { type, id };
}

export function useStudyNotebook() {
  const [favorites, setFavorites] = useState<string[]>(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY_FAVS);
      return raw ? JSON.parse(raw) : [];
    } catch {
      return [];
    }
  });

  const [notes, setNotes] = useState<Record<string, UserNote>>(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY_NOTES);
      return raw ? JSON.parse(raw) : {};
    } catch {
      return {};
    }
  });

  const [customSignals, setCustomSignals] = useState<TrendSignal[]>(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY_SIGNALS);
      return raw ? JSON.parse(raw) : [];
    } catch {
      return [];
    }
  });

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY_FAVS, JSON.stringify(favorites));
    } catch {
      // ignore quota errors
    }
  }, [favorites]);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY_NOTES, JSON.stringify(notes));
    } catch {
      // ignore quota errors
    }
  }, [notes]);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY_SIGNALS, JSON.stringify(customSignals));
    } catch {
      // ignore quota errors
    }
  }, [customSignals]);

  const isFavorite = useCallback(
    (type: NodeType, id: string) => favorites.includes(makeNodeKey(type, id)),
    [favorites]
  );

  const toggleFavorite = useCallback((type: NodeType, id: string) => {
    const key = makeNodeKey(type, id);
    setFavorites((prev) =>
      prev.includes(key) ? prev.filter((k) => k !== key) : [key, ...prev]
    );
  }, []);

  const getNote = useCallback(
    (type: NodeType, id: string) => notes[makeNodeKey(type, id)]?.note ?? '',
    [notes]
  );

  const saveNote = useCallback((type: NodeType, id: string, text: string) => {
    const key = makeNodeKey(type, id);
    setNotes((prev) => {
      const trimmed = text.trim();
      if (!trimmed) {
        const copy = { ...prev };
        delete copy[key];
        return copy;
      }
      return {
        ...prev,
        [key]: {
          nodeKey: key,
          note: text,
          updatedAt: new Date().toISOString(),
        },
      };
    });
  }, []);

  const addCustomSignal = useCallback(
    (signal: Omit<TrendSignal, 'id' | 'isCustom'>) => {
      const entry: TrendSignal = {
        ...signal,
        id: `custom-${Date.now()}`,
        isCustom: true,
      };
      setCustomSignals((prev) => [entry, ...prev]);
    },
    []
  );

  const deleteCustomSignal = useCallback((id: string) => {
    setCustomSignals((prev) => prev.filter((s) => s.id !== id));
  }, []);

  const exportBackup = useCallback(() => {
    const payload = {
      version: 2,
      exportedAt: new Date().toISOString(),
      favorites,
      notes,
      customSignals,
    };
    const blob = new Blob([JSON.stringify(payload, null, 2)], {
      type: 'application/json',
    });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `未来路径图谱-我的高一规划笔记-${new Date().toISOString().slice(0, 10)}.json`;
    a.click();
    URL.revokeObjectURL(url);
  }, [favorites, notes, customSignals]);

  const importBackup = useCallback((jsonText: string): boolean => {
    try {
      const parsed = JSON.parse(jsonText);
      if (Array.isArray(parsed.favorites)) {
        setFavorites(parsed.favorites);
      }
      if (parsed.notes && typeof parsed.notes === 'object') {
        setNotes(parsed.notes);
      }
      if (Array.isArray(parsed.customSignals)) {
        setCustomSignals(parsed.customSignals);
      }
      return true;
    } catch {
      return false;
    }
  }, []);

  return {
    favorites,
    notes,
    customSignals,
    isFavorite,
    toggleFavorite,
    getNote,
    saveNote,
    addCustomSignal,
    deleteCustomSignal,
    exportBackup,
    importBackup,
  };
}
