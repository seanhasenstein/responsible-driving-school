'use client';

import Image from 'next/image';
import Link from 'next/link';

import ContactLink from '@/components/ContactLink';

import {
  email,
  formattedPhone,
  googleReviewsLink,
  grantProgramLink,
  loginLink,
  rawPhone
} from '@/constants';

import styles from './Footer.module.css';

export default function Footer() {
  return (
    <footer className={styles.footer} id="footer">
      <div className={styles.contactCta}>
        <h2 className={styles.title}>Do you still have questions?</h2>
        <p className={styles.description}>
          Call us at{' '}
          <a href={`tel:${rawPhone}`} className={styles.phoneLink}>
            {formattedPhone}
          </a>{' '}
          or send us a message. We are happy to help.
        </p>
        <div className={styles.actions}>
          <Link href="/#getStarted" className={styles.primaryButtonLink}>
            Get started
          </Link>
          <ContactLink className={styles.secondaryButtonLink}>Contact us</ContactLink>
        </div>
      </div>
      <div className={styles.columns}>
        <div className={styles.brand}>
          <Image
            src="/logo.webp"
            height={121}
            width={224}
            alt="Responsible Driving School LLC"
            className={styles.logo}
          />
          <p className={styles.tagline}>
            Online driver education instruction and behind-the-wheel training in Sheboygan County,
            Wisconsin.
          </p>
        </div>
        <nav className={styles.column} aria-label="Explore">
          <h3 className={styles.columnTitle}>Explore</h3>
          <Link href="/#getStarted" className={styles.link}>
            Program and pricing
          </Link>
          <Link href="/#faqs" className={styles.link}>
            FAQs
          </Link>
          <a
            href={googleReviewsLink}
            target="_blank"
            rel="noopener noreferrer"
            className={styles.link}
          >
            Reviews on Google
          </a>
        </nav>
        <nav className={styles.column} aria-label="Students">
          <h3 className={styles.columnTitle}>Students</h3>
          <a href={loginLink} target="_blank" rel="noopener noreferrer" className={styles.link}>
            Student login
          </a>
          <a
            href={grantProgramLink}
            target="_blank"
            rel="noopener noreferrer"
            className={styles.link}
          >
            Grant program access
          </a>
        </nav>
        <div className={`${styles.column} ${styles.contactColumn}`}>
          <h3 className={styles.columnTitle}>Contact</h3>
          <a href={`tel:${rawPhone}`} className={styles.link}>
            {formattedPhone}
          </a>
          <a href={`mailto:${email}`} className={styles.link}>
            {email}
          </a>
          <ContactLink className={styles.link}>Send us a message</ContactLink>
        </div>
      </div>
      <div className={styles.legal}>
        <p className={styles.copyright}>
          Copyright © {new Date().getFullYear()} Responsible Driving School LLC.
        </p>
        <Link href="/privacy" className={styles.legalLink}>
          Privacy Policy
        </Link>
      </div>
    </footer>
  );
}
