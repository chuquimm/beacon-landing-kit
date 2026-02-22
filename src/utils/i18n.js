/**
 * Beacon i18n - High Performance Translation Engine
 * 
 * Strategy: "HTML First"
 * - Default language is defined by <html lang="..."> in index.html.
 * - If user language matches HTML language -> Zero work (Instant Load).
 * - If user language differs -> Lazy load JSON and swap text.
 * 
 * API mimics i18next for future compatibility.
 */

const STATE = {
  locale: document.documentElement.lang || 'en', // Source of Truth
  translations: {}, // Cache
};

// Supported locales (Update this list as you add JSON files)
const SUPPORTED_LOCALES = ['en', 'es'];

/**
 * Detect user preference with hierarchy:
 * 1. URL (?lang=xx)
 * 2. LocalStorage
 * 3. Browser Language
 * 4. Default (HTML lang)
 */
function detectLanguage() {
  const url = new URLSearchParams(window.location.search).get('lang');
  if (url && SUPPORTED_LOCALES.includes(url)) return url;

  const stored = localStorage.getItem('beacon_lang');
  if (stored && SUPPORTED_LOCALES.includes(stored)) return stored;

  const browser = navigator.language.slice(0, 2);
  if (SUPPORTED_LOCALES.includes(browser)) return browser;

  return STATE.locale;
}

/**
 * Fetch translations lazily using Vite's dynamic import
 */
async function loadTranslations(lang) {
  if (STATE.translations[lang]) return; // Cache hit

  try {
    // Vite compiles this into separate chunks (e.g., assets/es.a8f2.js)
    const module = await import(`../locales/${lang}.json`);
    STATE.translations[lang] = module.default;
  } catch (e) {
    console.error(`i18n Error: Failed to load translations for '${lang}'`, e);
  }
}

/**
 * Update all elements with [data-i18n] attribute
 */
function updateDOM() {
  const elements = document.querySelectorAll('[data-i18n]');
  console.log(`i18n: Updating DOM for locale '${STATE.locale}' with ${elements.length} elements.`);
  
  elements.forEach(el => {
    const key = el.dataset.i18n;
    const translation = getNestedTranslation(STATE.translations[STATE.locale], key);
    
    if (translation) {
      // If element has children (like icons), only replace text node if possible,
      // but for simplicity in this version, we replace innerText.
      // To preserve HTML inside translations, use innerHTML (be careful with XSS).
      // Here we use textContent for safety and performance.
      el.textContent = translation;
    }
  });
  
  // Update HTML lang attribute
  document.documentElement.lang = STATE.locale;
}

/**
 * Helper to get nested keys "hero.title"
 */
function getNestedTranslation(obj, path) {
  return path.split('.').reduce((prev, curr) => {
    return prev ? prev[curr] : null;
  }, obj);
}

// --- Public API (Mimics i18next) ---

export const i18n = {
  /**
   * Initialize the engine.
   * Checks if translation is needed (User Lang != HTML Lang).
   */
  async init() {
    const targetLang = detectLanguage();
    // Always load the target language to ensure consistency with JSON files
    // even if it matches the default HTML lang.
    await this.changeLanguage(targetLang);
  },

  /**
   * Switch language dynamically
   */
  async changeLanguage(lang) {
    if (!SUPPORTED_LOCALES.includes(lang)) return;

    await loadTranslations(lang);
    STATE.locale = lang;
    localStorage.setItem('beacon_lang', lang);
    updateDOM();
    
    // URL stays clean. Only initial load respects ?lang=
  },

  /**
   * Get translation for a key (e.g. inside JS logic)
   */
  t(key) {
    // If we haven't loaded translations yet (because we are on default lang),
    // we might not have the JSON. In a real app, you might want to bundle
    // default strings or fetch them. 
    // For this boilerplate: We assume if you use t() in JS, you should have loaded it.
    // Fallback: Returns the key if not found.
    const val = getNestedTranslation(STATE.translations[STATE.locale], key);
    return val || key;
  },
  
  get language() {
    return STATE.locale;
  },

  updateDOM // Expose for manual trigger after render
};
