export interface DialogEntry {
  speaker:  string | null;
  portrait: string | null;
  text:     string;
}

export interface GameState {
  waterLevel:   number;
  season:       'summer' | 'monsoon' | 'postmonsoon' | 'winter';
  dayCount:     number;
  playerX:      number;
  playerY:      number;
  notebookOpen: boolean;
  dialogQueue:  DialogEntry[];
  activeQuests: string[];
}

type Listener<T> = (value: T) => void;

function createStore<T extends object>(initial: T) {
  const state = { ...initial };
  const listeners = new Map<keyof T, Set<Listener<unknown>>>();

  return {
    get<K extends keyof T>(key: K): T[K] {
      return state[key];
    },

    set<K extends keyof T>(key: K, value: T[K]) {
      state[key] = value;
      listeners.get(key)?.forEach(fn => fn(value));
    },

    on<K extends keyof T>(key: K, fn: Listener<T[K]>): () => void {
      if (!listeners.has(key)) listeners.set(key, new Set());
      listeners.get(key)!.add(fn as Listener<unknown>);
      return () => listeners.get(key)!.delete(fn as Listener<unknown>);
    },
  };
}

export const gameStore = createStore<GameState>({
  waterLevel:   0,
  season:       'summer',
  dayCount:     1,
  playerX:      0,
  playerY:      0,
  notebookOpen: false,
  dialogQueue:  [],
  activeQuests: [],
});
