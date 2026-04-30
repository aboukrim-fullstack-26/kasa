import Image from 'next/image';
import s from './Footer.module.css';
export default function Footer() {
  return (
    <footer className={s.footer} role="contentinfo">
      <Image src="/logo-footer.svg" alt="Kasa" width={40} height={40} />
      <p>© {new Date().getFullYear()} Kasa. All rights reserved</p>
    </footer>
  );
}
