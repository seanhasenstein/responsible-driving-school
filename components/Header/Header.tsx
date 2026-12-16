import Image from 'next/image';
import Link from 'next/link';

import { loginLink } from '@/constants';

import styles from './Header.module.css';

export default function Header() {
  return (
    <header className={styles.header}>
      <Link href="/">
        <Image
          src="/logo.webp"
          height={121}
          width={224}
          priority={true}
          alt="Responsible Driving School LLC"
          className={styles.logo}
        />
      </Link>
      <nav className={styles.nav}>
        <Link href="/#faqs" className={styles.faqsLink}>
          FAQs
        </Link>
        <a
          href={loginLink}
          target="_blank"
          rel="noopener noreferrer"
          className={styles.loginLink}
        >
          Login
        </a>
      </nav>
    </header>
  );
}
