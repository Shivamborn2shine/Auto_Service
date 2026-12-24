/**
 * Merchant configuration. Every empty string = "not confirmed by the owner yet" and the UI
 * hides or disables that action. Fill these ONLY with owner-confirmed values (see README checklist).
 */
const NAME = 'Doon Auto Service';
const QUERY = `${NAME}, Gandhi Road, Tehsil Chowk, Dehradun 248001`;
/** Verified Google Business Profile (Dec 2026): CID 13377834220557073940 · Business Profile ID 12587249321169770261 */
const PLACE_ID = 'ChIJQ1pjh4wpCTkRFH5eRFidp7k';
const CID = '13377834220557073940';

export const business = {
  name: NAME,
  nameHi: 'दून ऑटो सर्विस',
  category: 'Auto Accessories Store',
  tagline: { en: 'Built for Riders. Driven by Passion.', hi: 'राइडर्स के लिए बना। जुनून से चलता।', hinglish: 'Built for Riders. Driven by Passion.' },
  lines: { en: 'Accessories • Customization • Repairs', hi: 'एक्सेसरीज़ • कस्टमाइज़ेशन • रिपेयर', hinglish: 'Accessories • Customization • Repairs' },
  address: 'Gandhi Road, Tehsil Chowk, Race Course, Dehradun, Uttarakhand 248001',
  addressHi: 'गांधी रोड, तहसील चौक, रेस कोर्स, देहरादून, उत्तराखंड 248001',
  addressShort: 'Gandhi Road, Tehsil Chowk, Dehradun',
  /** Google Place ID — review links go straight to the "write a review" dialog. */
  placeId: PLACE_ID,
  cid: CID,
  /** Opens this exact listing (the Maps apps understand the CID link). */
  mapsPlaceUrl: `https://www.google.com/maps?cid=${CID}`,
  mapsSearchUrl: `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(QUERY)}&query_place_id=${PLACE_ID}`,
  directionsUrl: `https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(QUERY)}&destination_place_id=${PLACE_ID}`,
  /** Plain Google Search for the shop — shows the knowledge panel with "Write a review". */
  googleSearchUrl: `https://www.google.com/search?q=${encodeURIComponent(`${NAME} Gandhi Road Dehradun`)}`,
  /** Embed pinned to the exact listing (CID), not a text search that also shows similar shops. */
  mapEmbedUrl: `https://maps.google.com/maps?cid=${CID}&z=16&output=embed`,
  phone: '+918445114082', // confirmed by the user, Dec 2026
  whatsapp: '918445114082', // same number — assumed to be on WhatsApp
  hours: '', // e.g. 'Mon–Sat 10:00–20:00' — hidden until confirmed
  instagram: '',
  /** true while catalogue / gallery are proposals, not the owner's real inventory or work. */
  sampleCatalogue: true,
  sampleGallery: true,
};

export const googleReviewUrl = () =>
  business.placeId ? `https://search.google.com/local/writereview?placeid=${business.placeId}` : '';
