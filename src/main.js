import './styles/main.css';
import { Button } from './components/Button';

// 1. Estado Inicial (Dark Mode Preference)
const savedTheme = localStorage.getItem('theme') || 'light';
document.documentElement.setAttribute('data-theme', savedTheme);

// 2. Renderizado de la App (Hero Section Simple)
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
      background-color: var(--bg-page); /* Token Semántico */
      color: var(--text-main);           /* Token Semántico */
    ">
      <h1 style="
        font-size: var(--font-3xl); 
        margin-bottom: var(--space-4);
        font-weight: 800;
        letter-spacing: -0.02em;
      ">
        Landing Page Architecture <br/>
        <span style="color: var(--slate-400)">2026 Edition</span>
      </h1>
      
      <p style="
        font-size: var(--font-lg); 
        color: var(--text-muted); /* Token Semántico */
        max-width: 600px;
        margin-bottom: var(--space-8);
        line-height: 1.6;
      ">
        Una estructura robusta con <strong>Vite + Vanilla JS</strong>. 
        Diseñada para escalar desde prototipos rápidos hasta implementaciones Pixel-Perfect.
        <br/>
        Soporta Design Tokens, Dark Mode nativo y componentes funcionales.
      </p>

      <div style="display: flex; gap: var(--space-4);">
        ${Button({ 
          text: 'Get Started', 
          variant: 'primary', 
          size: 'lg', 
          action: 'start-onboarding' 
        })}
        ${Button({ 
          text: 'Toggle Theme 🌗', 
          variant: 'secondary', 
          size: 'lg', 
          action: 'toggle-theme' 
        })}
      </div>
    </section>
  `;
};

// Inyectar HTML
app.innerHTML = HeroSection();

// 3. Lógica de Interacción (Event Delegation)
document.addEventListener('click', (e) => {
  const target = e.target.closest('[data-action]'); // Busca el atributo data-action
  if (!target) return;

  const action = target.dataset.action;

  if (action === 'toggle-theme') {
    const current = document.documentElement.getAttribute('data-theme');
    const next = current === 'light' ? 'dark' : 'light';
    
    document.documentElement.setAttribute('data-theme', next);
    localStorage.setItem('theme', next);
    console.log(`Theme switched to: ${next}`);
  }

  if (action === 'start-onboarding') {
    alert('¡Acción de Onboarding iniciada! (Sin Frameworks)');
  }
});
