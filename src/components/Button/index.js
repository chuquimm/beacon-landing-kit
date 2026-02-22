import './style.css';

/**
 * Button Component
 * @param {Object} props
 * @param {string} props.text - Label text
 * @param {'primary'|'secondary'} [props.variant='primary'] - Visual style
 * @param {'sm'|'md'|'lg'} [props.size='md'] - Button size
 * @param {string} [props.action] - Data-action for event delegation
 * @returns {string} HTML String
 */
export const Button = ({ text, variant = 'primary', size = 'md', action }) => {
  return `
    <button 
      class="btn btn--${variant} btn--${size}" 
      ${action ? `data-action="${action}"` : ''}
    >
      ${text}
    </button>
  `;
};
