import * as chips from './data/reviewChips.js';
import { business } from './data/business.js';
import { categories } from './data/catalogue.js';
import { ids, clean, redact, type ReviewDomain } from '../../src/core/server/reviewHandler.js';
export const domain: ReviewDomain = {
  chips,
  domain: 'a real customer of a motorcycle accessories and repair shop',
  doNotInvent: 'parts, brands, prices, staff names, warranty, fitment/compatibility claims, or intent to return',
  highlightField: 'highlights',
  canDescribeWork: ({ work_or_products }) => Array.isArray(work_or_products) && work_or_products.length > 0,
  facts(body) {
    const cats = ids(body.cats, new Set(categories.map((c) => c.id)), 9);
    return {
      shop: business.name,
      vehicle: redact(clean(body.vehicle, 40)) || null,
      work_or_products: cats.map((id) => categories.find((c) => c.id === id)!.name.en),
    };
  },
};
