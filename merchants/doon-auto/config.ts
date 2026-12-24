import type { MerchantConfig } from '../../src/core/merchant';
import { business } from './data/business';
export const config = { slug: 'doon-auto', storagePrefix: 'da.v1.', business } satisfies MerchantConfig;
