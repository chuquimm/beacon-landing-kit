import './styles/main.css';
import { Button } from './components/Button';
import { Logo } from './components/Logo';
import { i18n } from './utils/i18n';

// 1. Initialize i18n Engine (Wait for lang detection)
await i18n.init();


// Helper: Update Active Button State
const updateLanguageUI = () => {
  const currentLang = i18n.language;
  document.querySelectorAll('[data-action^="set-lang-"]').forEach(btn => {
    const lang = btn.dataset.action.replace('set-lang-', '');
    if (lang === currentLang) {
      btn.classList.add('is-active');
    } else {
      btn.classList.remove('is-active');
    }
  });
};

// 2. Initial State (Theme)
const savedTheme = localStorage.getItem('theme') || 'light';
document.documentElement.setAttribute('data-theme', savedTheme);

// 3. App Renderer
const app = document.querySelector('#app');

const HeroSection = () => {
  return `
    <section class="hero" style="
      display: flex; 
      flex-direction: column; 
      align-items: center; 
      justify-content: center; 
      min-height: 100vh; 
      text-align: center;
      padding: var(--space-4);
      background-color: var(--bg-page);
      color: var(--text-main);
      position: relative;
    ">
      
      <!-- Main Content (Perfectly Centered) -->
      <div style="max-width: 800px; width: 100%; display: flex; flex-direction: column; align-items: center;">
        
        <div style="margin-bottom: var(--space-6);">
          ${Logo({ size: 80 })}
        </div>

        <h1 style="
          font-size: var(--font-3xl); 
          margin-bottom: var(--space-4);
          font-weight: 800;
          letter-spacing: -0.02em;
          line-height: 1.2;
        ">
          <span data-i18n="hero.title">Landing Page Architecture</span>
          <br/>
          <span style="color: var(--slate-400)">2026 Edition</span>
        </h1>
        
        <p 
          data-i18n="hero.subtitle"
          style="
            font-size: var(--font-lg); 
            color: var(--text-muted);
            max-width: 500px; /* Reduced for better reading line length */
            margin-bottom: var(--space-8);
            line-height: 1.6;
          "
        >
          The definitive high-performance boilerplate for modern landing pages.
        </p>

        <!-- Primary Actions Row -->
        <div style="
          display: flex; 
          gap: var(--space-4); 
          margin-bottom: var(--space-12);
          flex-wrap: wrap;
          justify-content: center;
        ">
          ${Button({ 
            text: 'Get Started', 
            variant: 'primary', 
            size: 'lg', 
            action: 'start-onboarding',
            i18n: 'hero.cta_primary' 
          })}
          ${Button({ 
            text: 'View on GitHub', 
            variant: 'secondary', 
            size: 'lg', 
            action: 'view-github',
            i18n: 'hero.cta_secondary' 
          })}
        </div>

        <!-- Utilities Row (Symmetrical & Discrete) -->
        <div style="
          display: flex; 
          gap: var(--space-6); 
          align-items: center;
          padding-top: var(--space-8);
          border-top: 1px solid var(--slate-200); /* Visual separator */
        ">
          <div style="display: flex; gap: var(--space-2);">
            ${Button({ text: 'EN', variant: 'secondary', size: 'sm', action: 'set-lang-en' })}
            ${Button({ text: 'ES', variant: 'secondary', size: 'sm', action: 'set-lang-es' })}
          </div>
          
          <div style="width: 1px; height: 20px; background-color: var(--slate-300);"></div>
          
          ${Button({ 
            text: 'Theme', 
            variant: 'secondary', 
            size: 'sm', 
            action: 'toggle-theme',
            i18n: 'theme.toggle_label'
          })}
        </div>

      </div>
    </section>
  `;
};

app.innerHTML = HeroSection();

// Apply translations if needed (since HTML is rendered in EN by default)
i18n.updateDOM();

// Initialize UI State (Active Language Button)
updateLanguageUI();

// 4. Event Delegation
document.addEventListener('click', async (e) => {
  const target = e.target.closest('[data-action]');
  if (!target) return;

  const action = target.dataset.action;

  // Theme Toggle
  if (action === 'toggle-theme') {
    const current = document.documentElement.getAttribute('data-theme');
    const next = current === 'light' ? 'dark' : 'light';
    document.documentElement.setAttribute('data-theme', next);
    localStorage.setItem('theme', next);
  }

  // Language Switching
  if (action === 'set-lang-en') {
    await i18n.changeLanguage('en');
    updateLanguageUI();
  }
  if (action === 'set-lang-es') {
    await i18n.changeLanguage('es');
    updateLanguageUI();
  }

  // Other Actions
  if (action === 'start-onboarding') {
    const msg = i18n.language === 'es' ? 'Iniciando...' : 'Starting...';
    alert(msg);
  }
});
