import { createContext, useCallback, useContext, useEffect, useMemo, useState, type ReactNode } from 'react';
import { store } from './storage';
import { itemById } from '../data/catalogue';
import { isValidBuild, type Build } from '../data/build';
import type { Vehicle } from '../data/vehicles';
import { brandById } from '../data/vehicles';

/** Everything the rider is planning, kept only on this device (localStorage). */
export interface SavedBuild { id: string; at: number; build: Build }
interface Ctx {
  vehicle: Vehicle | null; setVehicle: (v: Vehicle | null) => void;
  quote: string[]; toggleQuote: (id: string) => void; addQuote: (ids: string[]) => void; clearQuote: () => void; pulse: number;
  wishlist: SavedBuild[]; saveBuild: (b: Build) => void; removeBuild: (id: string) => void;
}
const RideCtx = createContext<Ctx>(null!);

const loadVehicle = (): Vehicle | null => { const v = store.get<Vehicle>('vehicle'); return v && brandById(v.brandId) ? v : null; };
const loadQuote = () => (store.get<string[]>('quote') ?? []).filter((id) => typeof id === 'string' && !!itemById(id));
const loadWish = () => (store.get<SavedBuild[]>('wishlist') ?? []).filter((w) => w && typeof w.id === 'string' && isValidBuild(w.build)).slice(0, 12);

export function RideProvider({ children }: { children: ReactNode }) {
  const [vehicle, setVehicle] = useState<Vehicle | null>(loadVehicle);
  const [quote, setQuote] = useState<string[]>(loadQuote);
  const [wishlist, setWish] = useState<SavedBuild[]>(loadWish);
  const [pulse, setPulse] = useState(0);
  useEffect(() => { if (vehicle) store.set('vehicle', vehicle); else store.del('vehicle'); }, [vehicle]);
  useEffect(() => { store.set('quote', quote); }, [quote]);
  useEffect(() => { store.set('wishlist', wishlist); }, [wishlist]);

  const toggleQuote = useCallback((id: string) => { setQuote((q) => (q.includes(id) ? q.filter((x) => x !== id) : [...q, id])); setPulse((p) => p + 1); }, []);
  const addQuote = useCallback((ids: string[]) => { setQuote((q) => [...new Set([...q, ...ids.filter((i) => !!itemById(i))])]); setPulse((p) => p + 1); }, []);
  const clearQuote = useCallback(() => setQuote([]), []);
  const saveBuild = useCallback((build: Build) => setWish((w) => [{ id: Math.random().toString(36).slice(2, 9), at: Date.now(), build }, ...w].slice(0, 12)), []);
  const removeBuild = useCallback((id: string) => setWish((w) => w.filter((x) => x.id !== id)), []);

  const value = useMemo(() => ({ vehicle, setVehicle, quote, toggleQuote, addQuote, clearQuote, pulse, wishlist, saveBuild, removeBuild }),
    [vehicle, quote, toggleQuote, addQuote, clearQuote, pulse, wishlist, saveBuild, removeBuild]);
  return <RideCtx.Provider value={value}>{children}</RideCtx.Provider>;
}
export const useRide = () => useContext(RideCtx);
