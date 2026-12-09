import type { Lang } from '../data/types';

const en = {
  // shell
  nav_home: 'Home', nav_products: 'Products', nav_review: 'Review', nav_visit: 'Visit', nav_garage: 'My Garage', nav_build: 'Build', nav_quote: 'Quote', nav_gallery: 'Gallery',
  lang_label: 'Language', skip: 'Skip', back: 'Back', close: 'Close', powered: 'Powered by', get_onescan: 'Get OneScan360 for your shop', privacy: 'Privacy',
  not_found: 'Wrong turn. This road doesn’t exist.', go_home: 'Back to the garage',
  sample: 'Sample', sample_note: 'Sample catalogue — the shop will confirm what’s in stock.', price_enquiry: 'Price on enquiry',
  fit_note: 'Ask the shop to confirm fit for your vehicle.',
  // review prompt
  rp_ready: 'Ready…', rp_go: 'Lights out · Go!', rp_eyebrow: 'Pit stop · 60 seconds', rp_title: 'How was your ride with us?', rp_sub: 'Tell other riders in Doon how it went — the good and the not-so-good. Honest beats perfect.', rp_how: 'How it works', rp_p1: 'About a minute', rp_p2: 'Your own words', rp_p3: 'You pick the stars', rp_cta: 'Start my review', rp_later: 'Maybe later',
  // intro
  ignite: 'Ignite your ride', replay: 'Replay intro', sound_on: 'Sound on', sound_off: 'Sound off', tap_skip: 'Tap anywhere to skip',
  // simple shop
  ask_wa: 'Ask on WhatsApp', ask_short: 'Ask', call_us: 'Call the shop', see_products: 'See products', simple_sub: 'Bike accessories, fitting and repairs on Gandhi Road. Ask us anything on WhatsApp or drop by.',
  // home
  hero_eyebrow: 'Gandhi Road · Tehsil Chowk · Dehradun', hero_cta_build: 'Build your ride', hero_cta_garage: 'Open my garage',
  quick_title: 'Your digital garage', q_garage: 'My Garage', q_garage_d: 'Pick your bike, see ideas', q_build: 'Build Your Ride', q_build_d: 'Try seats, lights, guards', q_quote: 'Get a quote', q_quote_d: 'Send a list on WhatsApp', q_review: 'Rate your visit', q_review_d: 'Takes about a minute',
  cats_title: 'What we can help with', cats_sub: 'Proposed sections — tell the shop what you need.', all_products: 'All products',
  ba_title: 'Stock vs styled', ba_sub: 'Drag to compare — an illustration, not a customer bike.', ba_before: 'Stock', ba_after: 'Styled',
  review_title: 'Rode in recently?', review_sub: 'Tell other riders how it went. Honest is better than perfect.', review_cta: 'Write a quick review',
  visit_title: 'Find the shop', directions: 'Directions', open_maps: 'Open in Google Maps', call: 'Call', whatsapp: 'WhatsApp', hours: 'Hours', hours_tbc: 'Hours not listed yet — check Google Maps before you ride over.',
  your_ride: 'Your ride', set_ride: 'Set your ride', change: 'Change',
  // products
  products_title: 'Parts & accessories', products_sub: 'Tap Ask to check price and stock on WhatsApp.', in_quote: 'In quote', add_quote: 'Add to quote', ideas_for: 'Ideas for', all: 'All', service: 'Service',
  // garage
  g_brand: 'Which brand do you ride?', g_brand_sub: 'Pick one — you can change it any time.', g_model: 'Which model?', g_model_sub: 'Tap yours — or type it below.', g_type: 'Not listed? Type it in.', g_model_ph: 'e.g. Pulsar 220F', g_other_ph: 'Brand and model, e.g. Jawa 42',
  g_ready: 'Your garage', g_ready_sub: 'Ideas riders with this kind of bike often ask about.', g_ideas: 'Ideas to explore', g_open: 'See items', g_reset: 'Change vehicle', cont: 'Continue', scooter: 'Scooter', motorcycle: 'Motorcycle',
  // build
  b_title: 'Build your ride', b_sub: 'Try parts on a sample bike. Tap the headlight to switch it on.', b_paint: 'Paint', b_save: 'Save to wishlist', b_saved: 'Saved!', b_send: 'Get a quote for this', b_wishlist: 'Your wishlist', b_empty: 'Nothing saved yet.', b_remove: 'Remove', b_load: 'Load', b_reset: 'Reset', b_illustration: 'Illustration — your bike will look different.', b_parts: 'parts',
  // quote
  qt_title: 'Smart quote request', qt_sub: 'Build a list, then send it to the shop on WhatsApp. Prices and fit are confirmed by the shop.',
  qt_vehicle: 'Your vehicle', qt_items: 'What you’re interested in', qt_none: 'Nothing added yet.', qt_browse: 'Browse products', qt_extra: 'Anything else?', qt_note: 'Notes & photo', qt_note_ph: 'Anything the shop should know? e.g. best time to call, budget…', qt_extra_ph: 'e.g. horn not working, want a tank pad…', qt_add: 'Add',
  qt_photo: 'I’ll attach a photo of my bike in WhatsApp', qt_photo_d: 'Photos help the shop check fit and condition.', qt_name: 'Your name (optional)', qt_preview: 'Message preview', qt_send: 'Send on WhatsApp', qt_copy: 'Copy message', qt_copied: 'Copied!', qt_clear: 'Clear list',
  qt_wa_missing: 'WhatsApp quotes switch on once the shop confirms its number. For now, copy this message or visit the shop.', qt_privacy: 'Nothing is sent until you press send in WhatsApp.',
  // gallery
  gal_title: 'Garage gallery', gal_sub: 'Real work photos will appear here once the shop shares them.', gal_placeholder: 'Photo coming soon',
  // review
  q_mood: 'How was your visit?', q_mood_sub: 'Just tap one — there’s no wrong answer.',
  q_vehicle: 'What do you ride?', q_vehicle_sub: 'Optional — makes your review useful to other riders.',
  q_got: 'What did you get done?', q_got_sub: 'Pick everything that applies.',
  q_love: 'What was great?', q_love_meh: 'Anything good?', q_love_sub: 'Only pick what’s true for you.',
  q_better: 'What could be better?', q_better_sub: 'Optional — honest feedback keeps the shop sharp.', all_good: 'Nothing, all good',
  q_words: 'Add a line in your own words?', q_words_sub: 'Optional — one personal line makes a review real.', words_ph: 'e.g. Got my Classic ready for a Chakrata ride…',
  q_ready: 'Your review is ready', q_ready_sub: 'Read it, change anything, then post it on Google.',
  auto_skip_hint: 'Tap the box to write — otherwise we’ll move on in a moment.',
  skip_step: 'Skip', more_opts: 'More options', fewer_opts: 'Fewer options', write_own: 'Or write your own on Google',
  mood_loved: 'Loved it', mood_good: 'Good', mood_mixed: 'Mixed', mood_meh: 'Not great',
  generating: 'Tuning your words…', regenerate: 'New version', your_review: 'Your review', edit: 'Edit', done: 'Done',
  copy_open: 'Copy & open Google', copy: 'Copy', copied: 'Copied!', copy_fail: 'Couldn’t copy automatically — select the text and copy it.', stars_note: 'You choose the star rating yourself on Google.',
  ai_badge: 'AI polished', smart_badge: 'Smart draft', len_short: 'Short', len_detailed: 'Detailed',
  // google handoff
  gh_copied: 'Review copied ✓', gh_opening: 'Opening Google…', gh_not_copied: 'Couldn’t copy automatically — long-press the review below and copy it.',
  gh_app1: 'The Google app opens Doon Auto Service', gh_s1: 'Google opens the review box for Doon Auto Service', gh_s1_search: 'Tap Doon Auto Service in the Google results', gh_s2: 'Tap the stars to pick your rating', gh_s2_search: 'Tap “Write a review”, then the stars', gh_s3: 'Long-press the text box → Paste → Post', gh_again: 'Open Google again', gh_web: 'Open in browser', gh_maps: 'Use the Google Maps app instead', gh_login_hint: 'Asked to sign in? The Maps app is usually already signed in.',
  // privacy
  privacy_title: 'Privacy', privacy_body: 'This site keeps your vehicle, quote list and wishlist only on your device. Nothing is sent to the shop until you send a WhatsApp message yourself. If you use the review assistant, your selections are sent to our server to draft text and are not stored.',
};
export type Key = keyof typeof en;
type Dict = Partial<Record<Key, string>>;

const hi: Dict = {
  nav_home: 'होम', nav_products: 'प्रोडक्ट्स', nav_review: 'रिव्यू', nav_visit: 'पता', nav_garage: 'मेरा गैराज', nav_build: 'बिल्ड', nav_quote: 'कोटेशन', nav_gallery: 'गैलरी',
  lang_label: 'भाषा', skip: 'स्किप', back: 'पीछे', close: 'बंद करें', powered: 'द्वारा संचालित', get_onescan: 'अपनी दुकान के लिए OneScan360 लें', privacy: 'प्राइवेसी',
  not_found: 'ग़लत मोड़। यह रास्ता मौजूद नहीं है।', go_home: 'गैराज पर वापस',
  sample: 'सैंपल', sample_note: 'सैंपल कैटलॉग — स्टॉक की पुष्टि दुकान करेगी।', price_enquiry: 'दाम पूछें', fit_note: 'अपने वाहन पर फ़िट होगा या नहीं, दुकान से पुष्टि करें।',
  rp_ready: 'तैयार…', rp_go: 'लाइट्स आउट · चलो!', rp_eyebrow: 'पिट स्टॉप · 60 सेकंड', rp_title: 'हमारे साथ आपकी राइड कैसी रही?', rp_sub: 'दून के दूसरे राइडर्स को बताएँ कैसा रहा — अच्छा भी, कमी भी। सच्चाई सबसे बढ़िया है।', rp_how: 'कैसे काम करता है', rp_p1: 'लगभग एक मिनट', rp_p2: 'आपके अपने शब्द', rp_p3: 'स्टार आप चुनेंगे', rp_cta: 'मेरा रिव्यू शुरू करें', rp_later: 'बाद में',
  ignite: 'अपनी राइड स्टार्ट करें', replay: 'इंट्रो दोबारा देखें', sound_on: 'आवाज़ चालू', sound_off: 'आवाज़ बंद', tap_skip: 'स्किप करने के लिए कहीं भी टैप करें',
  ask_wa: 'WhatsApp पर पूछें', ask_short: 'पूछें', call_us: 'दुकान पर कॉल करें', see_products: 'प्रोडक्ट्स देखें', simple_sub: 'गांधी रोड पर बाइक एक्सेसरीज़, फ़िटिंग और रिपेयर। WhatsApp पर कुछ भी पूछें या दुकान पर आएँ।',
  hero_eyebrow: 'गांधी रोड · तहसील चौक · देहरादून', hero_cta_build: 'अपनी राइड बनाएँ', hero_cta_garage: 'मेरा गैराज खोलें',
  quick_title: 'आपका डिजिटल गैराज', q_garage: 'मेरा गैराज', q_garage_d: 'बाइक चुनें, आइडिया देखें', q_build: 'राइड बनाएँ', q_build_d: 'सीट, लाइट, गार्ड आज़माएँ', q_quote: 'कोटेशन लें', q_quote_d: 'WhatsApp पर लिस्ट भेजें', q_review: 'रिव्यू दें', q_review_d: 'लगभग एक मिनट',
  cats_title: 'हम किसमें मदद कर सकते हैं', cats_sub: 'प्रस्तावित सेक्शन — दुकान को बताएँ आपको क्या चाहिए।', all_products: 'सभी प्रोडक्ट्स',
  ba_title: 'स्टॉक बनाम स्टाइल्ड', ba_sub: 'तुलना के लिए खींचें — यह एक चित्र है, ग्राहक की बाइक नहीं।', ba_before: 'स्टॉक', ba_after: 'स्टाइल्ड',
  review_title: 'हाल ही में आए थे?', review_sub: 'दूसरे राइडर्स को बताएँ अनुभव कैसा रहा। सच्चाई सबसे अच्छी है।', review_cta: 'जल्दी से रिव्यू लिखें',
  visit_title: 'दुकान तक पहुँचें', directions: 'रास्ता देखें', open_maps: 'Google Maps में खोलें', call: 'कॉल', whatsapp: 'WhatsApp', hours: 'समय', hours_tbc: 'समय अभी लिस्ट नहीं है — आने से पहले Google Maps देख लें।',
  your_ride: 'आपकी राइड', set_ride: 'अपनी राइड चुनें', change: 'बदलें',
  products_title: 'पार्ट्स और एक्सेसरीज़', products_sub: 'दाम और स्टॉक जानने के लिए “पूछें” दबाएँ — WhatsApp पर।', in_quote: 'लिस्ट में', add_quote: 'लिस्ट में जोड़ें', ideas_for: 'आइडिया:', all: 'सभी', service: 'सर्विस',
  g_brand: 'आप कौन-सी कंपनी की बाइक चलाते हैं?', g_brand_sub: 'एक चुनें — बाद में बदल सकते हैं।', g_model: 'कौन-सा मॉडल?', g_model_sub: 'अपना चुनें — या नीचे टाइप करें।', g_type: 'लिस्ट में नहीं? टाइप करें।', g_model_ph: 'जैसे Pulsar 220F', g_other_ph: 'कंपनी और मॉडल, जैसे Jawa 42',
  g_ready: 'आपका गैराज', g_ready_sub: 'ऐसी बाइक वाले राइडर्स अक्सर इनके बारे में पूछते हैं।', g_ideas: 'देखने लायक आइडिया', g_open: 'आइटम देखें', g_reset: 'वाहन बदलें', cont: 'आगे बढ़ें', scooter: 'स्कूटर', motorcycle: 'मोटरसाइकिल',
  b_title: 'अपनी राइड बनाएँ', b_sub: 'सैंपल बाइक पर पार्ट्स आज़माएँ। हेडलाइट पर टैप करके जलाएँ।', b_paint: 'रंग', b_save: 'विशलिस्ट में सेव करें', b_saved: 'सेव हो गया!', b_send: 'इसका कोटेशन लें', b_wishlist: 'आपकी विशलिस्ट', b_empty: 'अभी कुछ सेव नहीं है।', b_remove: 'हटाएँ', b_load: 'खोलें', b_reset: 'रीसेट', b_illustration: 'चित्र — आपकी बाइक अलग दिखेगी।', b_parts: 'पार्ट्स',
  qt_title: 'स्मार्ट कोटेशन', qt_sub: 'लिस्ट बनाएँ और WhatsApp पर दुकान को भेजें। दाम और फ़िटिंग दुकान बताएगी।',
  qt_vehicle: 'आपका वाहन', qt_items: 'आपको क्या चाहिए', qt_none: 'अभी कुछ नहीं जोड़ा।', qt_browse: 'प्रोडक्ट्स देखें', qt_extra: 'और कुछ?', qt_note: 'नोट और फ़ोटो', qt_note_ph: 'दुकान को कुछ बताना है? जैसे कॉल का सही समय, बजट…', qt_extra_ph: 'जैसे हॉर्न नहीं बज रहा, टैंक पैड चाहिए…', qt_add: 'जोड़ें',
  qt_photo: 'मैं WhatsApp में बाइक की फ़ोटो भेजूँगा/भेजूँगी', qt_photo_d: 'फ़ोटो से दुकान फ़िटिंग और हालत देख पाती है।', qt_name: 'आपका नाम (वैकल्पिक)', qt_preview: 'मैसेज', qt_send: 'WhatsApp पर भेजें', qt_copy: 'मैसेज कॉपी करें', qt_copied: 'कॉपी हो गया!', qt_clear: 'लिस्ट खाली करें',
  qt_wa_missing: 'दुकान का नंबर पक्का होते ही WhatsApp कोटेशन चालू होगा। अभी यह मैसेज कॉपी करें या दुकान पर आएँ।', qt_privacy: 'जब तक आप WhatsApp में भेजें नहीं दबाते, कुछ नहीं जाता।',
  gal_title: 'गैराज गैलरी', gal_sub: 'दुकान के असली काम की फ़ोटो जल्द यहाँ होंगी।', gal_placeholder: 'फ़ोटो जल्द',
  q_mood: 'आपका अनुभव कैसा रहा?', q_mood_sub: 'बस एक पर टैप करें — कोई ग़लत जवाब नहीं।',
  q_vehicle: 'आप क्या चलाते हैं?', q_vehicle_sub: 'वैकल्पिक — इससे रिव्यू दूसरे राइडर्स के काम आता है।',
  q_got: 'क्या काम करवाया?', q_got_sub: 'जो भी लागू हो, सब चुनें।',
  q_love: 'क्या बढ़िया था?', q_love_meh: 'कुछ अच्छा लगा?', q_love_sub: 'जो सच हो, वही चुनें।',
  q_better: 'क्या बेहतर हो सकता था?', q_better_sub: 'वैकल्पिक — सच्चा फ़ीडबैक दुकान को बेहतर बनाता है।', all_good: 'कुछ नहीं, सब बढ़िया',
  q_words: 'अपने शब्दों में एक लाइन?', q_words_sub: 'वैकल्पिक — एक निजी लाइन रिव्यू को असली बनाती है।', words_ph: 'जैसे: चकराता राइड के लिए बाइक तैयार करवाई…',
  q_ready: 'आपका रिव्यू तैयार है', q_ready_sub: 'पढ़ें, चाहें तो बदलें, फिर Google पर पोस्ट करें।',
  auto_skip_hint: 'लिखना है तो बॉक्स पर टैप करें — वरना हम कुछ ही पल में आगे बढ़ेंगे।',
  skip_step: 'स्किप', more_opts: 'और विकल्प', fewer_opts: 'कम विकल्प', write_own: 'या Google पर खुद लिखें',
  mood_loved: 'बहुत पसंद आया', mood_good: 'अच्छा', mood_mixed: 'मिला-जुला', mood_meh: 'ठीक नहीं',
  generating: 'शब्द तैयार हो रहे हैं…', regenerate: 'नया वर्ज़न', your_review: 'आपका रिव्यू', edit: 'बदलें', done: 'हो गया',
  copy_open: 'कॉपी करें और Google खोलें', copy: 'कॉपी', copied: 'कॉपी हो गया!', copy_fail: 'अपने-आप कॉपी नहीं हुआ — टेक्स्ट चुनकर कॉपी करें।', stars_note: 'स्टार रेटिंग आप Google पर खुद चुनेंगे।',
  ai_badge: 'AI से निखारा', smart_badge: 'स्मार्ट ड्राफ़्ट', len_short: 'छोटा', len_detailed: 'विस्तार से',
  gh_copied: 'रिव्यू कॉपी हो गया ✓', gh_opening: 'Google खुल रहा है…', gh_not_copied: 'अपने-आप कॉपी नहीं हुआ — नीचे रिव्यू पर देर तक दबाएँ और Copy करें।',
  gh_app1: 'Google ऐप में Doon Auto Service खुलेगा', gh_s1: 'Google पर Doon Auto Service का रिव्यू बॉक्स खुलेगा', gh_s1_search: 'Google नतीजों में Doon Auto Service पर टैप करें', gh_s2: 'स्टार पर टैप करके रेटिंग चुनें', gh_s2_search: '“Write a review” पर टैप करें, फिर स्टार चुनें', gh_s3: 'टेक्स्ट बॉक्स पर देर तक दबाएँ → Paste → Post', gh_again: 'Google दोबारा खोलें', gh_web: 'ब्राउज़र में खोलें', gh_maps: 'इसके बजाय Google Maps ऐप इस्तेमाल करें', gh_login_hint: 'साइन इन माँगे? Maps ऐप में आमतौर पर पहले से साइन इन होता है।',
  privacy_title: 'प्राइवेसी', privacy_body: 'आपका वाहन, कोटेशन लिस्ट और विशलिस्ट सिर्फ़ आपके डिवाइस पर रहते हैं। जब तक आप खुद WhatsApp पर नहीं भेजते, दुकान तक कुछ नहीं जाता। रिव्यू असिस्टेंट में आपकी पसंद ड्राफ़्ट बनाने के लिए सर्वर पर जाती है और सेव नहीं होती।',
};

const hinglish: Dict = {
  nav_products: 'Products', nav_visit: 'Visit', nav_garage: 'Mera Garage',
  not_found: 'Galat mod. Ye raasta exist nahi karta.', go_home: 'Garage pe wapas',
  sample_note: 'Sample catalogue — stock shop confirm karegi.', price_enquiry: 'Price poochho', fit_note: 'Apni gaadi pe fit hoga ya nahi, shop se confirm karo.',
  rp_ready: 'Ready…', rp_go: 'Lights out · Chalo!', rp_title: 'Humare saath ride kaisi rahi?', rp_sub: 'Doon ke dusre riders ko batao kaisa raha — achha bhi, kami bhi. Honest best hai.', rp_p1: 'Bas ek minute', rp_p2: 'Apne words mein', rp_p3: 'Stars aap chunoge', rp_cta: 'Review shuru karo', rp_later: 'Baad mein',
  ignite: 'Ride start karo', tap_skip: 'Skip karne ke liye kahin bhi tap karo',
  ask_wa: 'WhatsApp pe poochho', ask_short: 'Poochho', call_us: 'Shop ko call karo', see_products: 'Products dekho', simple_sub: 'Gandhi Road pe bike accessories, fitting aur repair. WhatsApp pe kuch bhi poochho ya shop pe aao.',
  hero_cta_build: 'Apni ride banao', hero_cta_garage: 'Mera garage kholo',
  quick_title: 'Aapka digital garage', q_garage: 'Mera Garage', q_garage_d: 'Bike chuno, ideas dekho', q_build: 'Ride Banao', q_build_d: 'Seat, light, guard try karo', q_quote: 'Quote lo', q_quote_d: 'WhatsApp pe list bhejo', q_review: 'Review do', q_review_d: 'Bas ek minute',
  cats_title: 'Kis cheez mein help chahiye', cats_sub: 'Proposed sections — shop ko batao kya chahiye.',
  ba_sub: 'Compare karne ke liye drag karo — ye illustration hai, customer bike nahi.',
  review_title: 'Haal hi mein aaye the?', review_sub: 'Dusre riders ko batao kaisa raha. Honest best hai.', review_cta: 'Jaldi se review likho',
  visit_title: 'Shop tak pahuncho', directions: 'Raasta dekho', open_maps: 'Google Maps mein kholo', hours: 'Timing', hours_tbc: 'Timing abhi listed nahi — aane se pehle Google Maps check kar lo.',
  your_ride: 'Aapki ride', set_ride: 'Apni ride set karo', change: 'Badlo',
  products_title: 'Parts & accessories', products_sub: 'Price aur stock ke liye Poochho dabao — WhatsApp pe.', in_quote: 'List mein', add_quote: 'List mein daalo', ideas_for: 'Ideas:',
  g_brand: 'Kaunsi company ki bike chalate ho?', g_brand_sub: 'Ek chuno — baad mein badal sakte ho.', g_model: 'Kaunsa model?', g_model_sub: 'Apna chuno — ya neeche type karo.', g_type: 'List mein nahi? Type karo.', g_model_ph: 'jaise Pulsar 220F', g_other_ph: 'Company aur model, jaise Jawa 42',
  g_ready: 'Aapka garage', g_ready_sub: 'Aisi bike wale riders aksar ye poochte hain.', g_ideas: 'Explore karne layak ideas', g_open: 'Items dekho', g_reset: 'Gaadi badlo', cont: 'Aage chalo',
  b_title: 'Apni ride banao', b_sub: 'Sample bike pe parts try karo. Headlight pe tap karke jalao.', b_save: 'Wishlist mein save karo', b_saved: 'Save ho gaya!', b_send: 'Iska quote lo', b_wishlist: 'Aapki wishlist', b_empty: 'Abhi kuch save nahi.', b_remove: 'Hatao', b_load: 'Kholo', b_illustration: 'Illustration — aapki bike alag dikhegi.',
  qt_title: 'Smart quote request', qt_sub: 'List banao, phir WhatsApp pe shop ko bhejo. Price aur fit shop confirm karegi.',
  qt_vehicle: 'Aapki gaadi', qt_items: 'Kya chahiye', qt_none: 'Abhi kuch add nahi kiya.', qt_browse: 'Products dekho', qt_extra: 'Aur kuch?', qt_note: 'Note & photo', qt_note_ph: 'Shop ko kuch batana hai? jaise call ka time, budget…', qt_extra_ph: 'jaise horn nahi baj raha, tank pad chahiye…', qt_add: 'Add',
  qt_photo: 'WhatsApp mein bike ki photo bhejunga', qt_photo_d: 'Photo se shop fit aur condition check kar paati hai.', qt_name: 'Aapka naam (optional)', qt_send: 'WhatsApp pe bhejo', qt_copy: 'Message copy karo', qt_copied: 'Copy ho gaya!', qt_clear: 'List clear karo',
  qt_wa_missing: 'Shop ka number confirm hote hi WhatsApp quote chalu hoga. Abhi ye message copy karo ya shop pe aao.', qt_privacy: 'Jab tak aap WhatsApp mein send nahi dabate, kuch nahi jaata.',
  gal_sub: 'Shop ke real kaam ki photos jaldi yahan hongi.', gal_placeholder: 'Photo jaldi aayegi',
  q_mood: 'Visit kaisa raha?', q_mood_sub: 'Bas ek tap karo — koi galat jawab nahi.',
  q_vehicle: 'Kya chalate ho?', q_vehicle_sub: 'Optional — isse review dusre riders ke kaam aata hai.',
  q_got: 'Kya kaam karwaya?', q_got_sub: 'Jo bhi hua, sab chuno.',
  q_love: 'Kya badhiya tha?', q_love_meh: 'Kuch achha laga?', q_love_sub: 'Jo sach ho, wahi chuno.',
  q_better: 'Kya better ho sakta tha?', q_better_sub: 'Optional — honest feedback se shop aur sharp hoti hai.', all_good: 'Kuch nahi, sab badhiya',
  q_words: 'Apni taraf se ek line?', q_words_sub: 'Optional — ek personal line review ko real banati hai.', words_ph: 'Jaise: Chakrata ride ke liye Classic ready karwayi…',
  q_ready: 'Aapka review ready hai', q_ready_sub: 'Padho, kuch bhi badlo, phir Google pe post karo.',
  auto_skip_hint: 'Likhna hai to box pe tap karo — warna thodi der mein aage badh jayenge.',
  more_opts: 'Aur options', fewer_opts: 'Kam options', write_own: 'Ya Google pe khud likho',
  mood_loved: 'Bahut pasand aaya', mood_good: 'Achha', mood_meh: 'Theek nahi',
  generating: 'Words tune ho rahe hain…', regenerate: 'Naya version', your_review: 'Aapka review',
  copy_open: 'Copy karo & Google kholo', copied: 'Copy ho gaya!', copy_fail: 'Auto copy nahi hua — text select karke copy karo.', stars_note: 'Star rating aap Google pe khud chunoge.',
  gh_copied: 'Review copy ho gaya ✓', gh_opening: 'Google khul raha hai…', gh_not_copied: 'Auto copy nahi hua — neeche review pe long-press karke Copy karo.',
  gh_app1: 'Google app mein Doon Auto Service khulega', gh_s1: 'Google pe Doon Auto Service ka review box khulega', gh_s1_search: 'Google results mein Doon Auto Service pe tap karo', gh_s2: 'Stars pe tap karke rating chuno', gh_s2_search: '“Write a review” pe tap karo, phir stars', gh_s3: 'Text box pe long-press → Paste → Post', gh_again: 'Google phir se kholo', gh_web: 'Browser mein kholo', gh_maps: 'Iski jagah Google Maps app use karo', gh_login_hint: 'Sign in maang raha hai? Maps app mein aksar pehle se sign in hota hai.',
};

export const enDict: Record<Key, string> = en;
export const dict: Record<Lang, Dict> = { en, hi, hinglish };
