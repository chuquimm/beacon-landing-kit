import logoSvg from '../../assets/logo.svg?raw';

export const Logo = ({ size = 64, className = '' }) => {
  return `
    <div class="${className} logo-container" style="width: ${size}px; height: ${size}px; margin: 0 auto; display: flex; align-items: center; justify-content: center;">
      ${logoSvg}
    </div>
  `;
};
