import type { CatId } from './catalogue';

export type Segment = 'commuter' | 'cruiser' | 'sport' | 'adventure' | 'scooter';
export interface Model { id: string; name: string; seg: Segment }
export interface Brand { id: string; name: string; models: Model[] }

const m = (brand: string, list: [string, Segment][]): Model[] => list.map(([name, seg]) => ({ id: `${brand}-${name.toLowerCase().replace(/[^a-z0-9]+/g, '-')}`, name, seg }));

export const brands: Brand[] = [
  { id: 're', name: 'Royal Enfield', models: m('re', [['Classic 350', 'cruiser'], ['Bullet 350', 'cruiser'], ['Hunter 350', 'commuter'], ['Meteor 350', 'cruiser'], ['Himalayan 450', 'adventure'], ['Scram 411', 'adventure'], ['Guerrilla 450', 'sport'], ['Interceptor 650', 'cruiser'], ['Continental GT 650', 'sport'], ['Super Meteor 650', 'cruiser']]) },
  { id: 'hero', name: 'Hero', models: m('hero', [['Splendor Plus', 'commuter'], ['HF Deluxe', 'commuter'], ['Passion', 'commuter'], ['Glamour', 'commuter'], ['Xtreme 160R', 'sport'], ['Xpulse 200', 'adventure'], ['Destini 125', 'scooter'], ['Pleasure+', 'scooter']]) },
  { id: 'honda', name: 'Honda', models: m('honda', [['Activa', 'scooter'], ['Dio', 'scooter'], ['Shine', 'commuter'], ['SP 125', 'commuter'], ['Unicorn', 'commuter'], ['Hornet 2.0', 'sport'], ['H’ness CB350', 'cruiser'], ['CB350RS', 'cruiser']]) },
  { id: 'bajaj', name: 'Bajaj', models: m('bajaj', [['Pulsar 150', 'commuter'], ['Pulsar N160', 'sport'], ['Pulsar NS200', 'sport'], ['Platina', 'commuter'], ['CT 110', 'commuter'], ['Avenger', 'cruiser'], ['Dominar 400', 'adventure']]) },
  { id: 'tvs', name: 'TVS', models: m('tvs', [['Apache RTR 160', 'sport'], ['Apache RTR 200', 'sport'], ['Raider 125', 'commuter'], ['Ronin', 'cruiser'], ['Star City+', 'commuter'], ['Jupiter', 'scooter'], ['Ntorq 125', 'scooter']]) },
  { id: 'yamaha', name: 'Yamaha', models: m('yamaha', [['FZ-S', 'commuter'], ['MT-15', 'sport'], ['R15', 'sport'], ['Aerox 155', 'scooter'], ['Fascino', 'scooter'], ['RayZR', 'scooter']]) },
  { id: 'ktm', name: 'KTM', models: m('ktm', [['Duke 200', 'sport'], ['Duke 250', 'sport'], ['Duke 390', 'sport'], ['RC 200', 'sport'], ['RC 390', 'sport'], ['Adventure 390', 'adventure']]) },
  { id: 'suzuki', name: 'Suzuki', models: m('suzuki', [['Access 125', 'scooter'], ['Burgman Street', 'scooter'], ['Gixxer', 'sport'], ['Gixxer SF', 'sport'], ['V-Strom SX', 'adventure']]) },
  { id: 'other', name: 'Other', models: [] },
];

/**
 * IDEAS by riding style, not fitment. These are what riders of each style commonly ask about;
 * whether a part fits a specific model is ALWAYS for the shop to confirm.
 */
export const IDEAS: Record<Segment | 'any', CatId[]> = {
  cruiser: ['comfort', 'lighting', 'protection', 'custom', 'handlebar', 'maintenance', 'smart', 'repair', 'spares'],
  adventure: ['protection', 'lighting', 'smart', 'handlebar', 'comfort', 'maintenance', 'repair', 'spares', 'custom'],
  sport: ['protection', 'custom', 'lighting', 'handlebar', 'smart', 'maintenance', 'repair', 'spares', 'comfort'],
  commuter: ['maintenance', 'comfort', 'lighting', 'smart', 'protection', 'repair', 'spares', 'handlebar', 'custom'],
  scooter: ['comfort', 'maintenance', 'smart', 'lighting', 'protection', 'repair', 'spares', 'handlebar', 'custom'],
  any: ['lighting', 'protection', 'comfort', 'maintenance', 'repair', 'smart', 'handlebar', 'custom', 'spares'],
};

export interface Vehicle { brandId: string; modelId?: string; custom?: string }

export const brandById = (id: string) => brands.find((b) => b.id === id);
export const modelOf = (v: Vehicle) => brandById(v.brandId)?.models.find((x) => x.id === v.modelId);
export function vehicleLabel(v: Vehicle | null | undefined): string {
  if (!v) return '';
  const b = brandById(v.brandId);
  if (!b) return '';
  const model = modelOf(v)?.name ?? v.custom?.trim();
  if (b.id === 'other') return model || '';
  return model ? `${b.name} ${model}` : b.name;
}
export const ideasFor = (v: Vehicle | null | undefined): CatId[] => IDEAS[(v && modelOf(v)?.seg) || 'any'];
