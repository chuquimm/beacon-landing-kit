# 📡 Beacon Landing Kit

> **Deploy your presence in minutes.**
> 
> The definitive high-performance boilerplate for modern landing pages. From rapid prototyping to pixel-perfect production, without the framework fatigue.

![Badge Node](https://img.shields.io/badge/Node-v22%2B-green?style=flat&logo=node.js)
![Badge Vite](https://img.shields.io/badge/Vite-6-purple?style=flat&logo=vite)
![Badge pnpm](https://img.shields.io/badge/pnpm-fast-orange?style=flat&logo=pnpm)
![Badge Vanilla](https://img.shields.io/badge/100%25-Vanilla_JS-yellow?style=flat&logo=javascript)

## ⚡ Why Beacon?

In 2026, landing pages need to be **instant**. Frameworks like React or Vue are often overkill for static content, adding unnecessary JS bloat that hurts SEO and conversion rates.

**Beacon is different.** It uses modern web standards to deliver:
- 🚀 **100/100 Lighthouse Scores** out of the box.
- 🎨 **Dual-Mode Architecture:** Switch from *Prototyping* (Grayscale) to *Branded* (Client Colors) in one file.
- 🛠 **Developer Experience:** Hot Module Replacement (HMR), Auto-Routing, and Scoped CSS.

---

## 🏗 Architecture

We use a **"Component-Based Vanilla"** approach. No compilation step for components, just pure ES Modules and CSS Variables.

```text
src/
├── components/      # Functional Components (Zero-Runtime Overhead)
│   └── Button/      # Encapsulated Logic & Styles
├── styles/          # The Core Design System
│   ├── primitives.css  # 🎨 The Palette (Slate, Blue, Spacing)
│   ├── semantics.css   # 🧠 The Brain (Where you define the Theme)
│   └── main.css        # Global Reset & Composition
├── main.js          # App Entry Point (Event Delegation & Logic)
└── vite.config.js   # Production Optimization Settings
```

---

## 🚀 Quick Start

**Prerequisites:** Node.js v22+ (Managed via `nvm`).

1.  **Clone & Setup:**
    ```bash
    nvm use          # Switches to Node v22.22.0 automatically
    pnpm install     # Installs dependencies fast
    ```

2.  **Start Development:**
    ```bash
    pnpm dev         # Starts dev server at http://localhost:3000
    ```

3.  **Build for Production:**
    ```bash
    pnpm build       # Generates optimized /dist folder
    pnpm preview     # Test the production build locally
    ```

---

## 🎨 The "Dual-Mode" Workflow

Beacon is designed for two distinct phases of development. You don't need to rewrite code to move between them.

### Phase 1: Prototyping (The "Wireframe" Mode)
*   **Context:** You have an idea but no design. Speed is key.
*   **Action:** Use the default semantic tokens. They map to a neutral **Slate** scale.
*   **Result:** A clean, professional "Black & White" look that focuses on layout and copy.

### Phase 2: Production (The "Pixel-Perfect" Mode)
*   **Context:** You have a Figma file or strict brand guidelines.
*   **Action:** Open `src/styles/semantics.css` and update the variables.
    ```css
    :root {
      /* BEFORE (Prototype) */
      --action-primary-bg: var(--slate-900);
      
      /* AFTER (Brand) */
      --action-primary-bg: #FF5733; /* The exact hex code from Figma */
    }
    ```
*   **Result:** The entire site updates instantly to match the brand identity. **Zero HTML changes required.**

---

## 🌍 Native i18n System

We built a custom, lightweight (1KB) internationalization engine optimized for speed and SEO.

**Key Features:**
*   **Zero Dependencies:** No heavy libraries like `i18next`. Pure Vanilla JS.
*   **Lazy Loading:** Only downloads the necessary language JSON (`es.json`, `en.json`).
*   **SEO Friendly:** Initial HTML render contains fallback content (English) for crawlers.
*   **Smart Detection:** URL (`?lang=es`) > LocalStorage > Browser > Default.

**Adding a New Language:**
1.  Create `src/locales/fr.json`.
2.  Add `'fr'` to `SUPPORTED_LOCALES` in `src/utils/i18n.js`.
3.  Use `data-i18n` in your HTML:

```html
<h1 data-i18n="hero.title">Default English Title</h1>
```

---

## 🧩 Components & Interactivity

We ditch complex state management for the robust **Event Delegation Pattern**.

**Creating a Component:**
```javascript
// src/components/Card.js
export const Card = ({ title, action }) => `
  <div class="card">
    <h2>${title}</h2>
    <button data-action="${action}">Click Me</button>
  </div>
`;
```

**Handling Interactions (`main.js`):**
```javascript
document.addEventListener('click', (e) => {
  const action = e.target.dataset.action;
  if (action === 'open-modal') {
    // Handle logic here. One listener to rule them all.
  }
});
```

---

## 🛠 Configuration

Customize your environment via `.env`:

| Variable | Default | Description |
| :--- | :--- | :--- |
| `VITE_PORT` | `3000` | Dev server port |
| `VITE_OPEN_BROWSER` | `true` | Open browser on start |

---

## 📄 License

MIT © [chuquimm](https://github.com/chuquimm)

Created with ❤️ for builders who ship.
