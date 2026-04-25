/**
 * @module components/Button
 * @description Bouton réutilisable avec variantes visuelles.
 * Encapsule les classes CSS du design system Kasa (.primary-btn, .submit-btn, etc.)
 * pour garantir la cohérence visuelle dans toute l'application.
 *
 * @example
 * <Button variant="primary" onClick={handleClick}>Contacter</Button>
 * <Button variant="submit" type="submit">Envoyer</Button>
 */

/**
 * @param {{ variant?: 'primary' | 'submit', children: React.ReactNode, className?: string, [key: string]: any }} props
 * @returns {JSX.Element}
 */
export default function Button({ variant = 'primary', children, className = '', ...rest }) {
  const base = variant === 'submit' ? 'submit-btn' : 'primary-btn';
  return (
    <button className={`${base} ${className}`.trim()} {...rest}>
      {children}
    </button>
  );
}
