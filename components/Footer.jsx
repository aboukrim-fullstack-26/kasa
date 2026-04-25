/**
 * @module components/Footer
 * @description Pied de page du site Kasa.
 * Server Component pur – aucun état client ni interaction.
 * Affiche le logo compact et le copyright.
 */
import Image from 'next/image';

/**
 * Footer affiché sur toutes les pages.
 * @returns {JSX.Element}
 */
export default function Footer() {
  return (
    <footer className="site-footer" role="contentinfo">
      <Image src="/logo-footer.svg" alt="Kasa" width={40} height={40} />
      <p>© {new Date().getFullYear()} Kasa. All rights reserved</p>
    </footer>
  );
}
