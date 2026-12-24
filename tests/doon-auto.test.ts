import { afterEach, beforeEach, describe, expect, it } from 'vitest';
import { composeReview } from '../merchants/doon-auto/lib/composeReview';
import { domain } from '../merchants/doon-auto/server';
import { request, sentPayload, useMockProvider } from './helpers/handler';

it('never assigns praise to a work selection', () => {
  for (let seed = 0; seed < 100; seed++) {
    const draft = composeReview(
      { cats: ['lighting'], vehicle: '', lang: 'en', mood: null, bad: [], good: [], highlights: [], note: '', length: 'short' },
      seed,
    );
    expect(draft).toMatch(/light/i);
    expect(draft).not.toMatch(/good|satisfied|great|happy|smooth|nice|pleasant/i);
  }
});

describe('Doon Auto review facts', () => {
  useMockProvider({ beforeEach, afterEach });
  it('keeps only catalogue work ids and cleans the vehicle field', async () => {
    await request(domain, { cats: ['lighting', 'unknown'], bad: ['wait'], vehicle: '<Bike>' });
    const payload = sentPayload();
    expect(payload).toContain('Lighting');
    expect(payload).not.toMatch(/unknown|<Bike>/);
  });
  it('allows neutral work descriptions without inferring a mood', async () => {
    await request(domain, { cats: ['lighting'] });
    expect(sentPayload()).toContain('not stated');
  });
});
