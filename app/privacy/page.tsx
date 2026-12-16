import type { Metadata } from 'next';
import Link from 'next/link';
import { ArrowLeftIcon } from '@heroicons/react/20/solid';

import ContactModalProvider from '@/components/ContactModalProvider';
import Header from '@/components/Header';
import Footer from '@/components/Footer';

import { email, formattedPhone, rawPhone } from '@/constants';

import styles from './page.module.css';

export const metadata: Metadata = {
  title: 'Privacy Policy | Responsible Driving School',
  description:
    'How Responsible Driving School collects, uses and protects the information you share through this website.',
  alternates: {
    canonical: '/privacy'
  }
};

const effectiveDate = 'December 14, 2026';

export default function PrivacyPolicy() {
  return (
    <ContactModalProvider>
      <Header />
      <main className={styles.privacy}>
        <Link href="/" className={styles.homeLink}>
          <ArrowLeftIcon className={styles.icon} aria-hidden="true" />
          Back to home
        </Link>
        <h1 className={styles.title}>Privacy Policy</h1>
        <p className={styles.effectiveDate}>Effective {effectiveDate}</p>

        <p className={styles.paragraph}>
          Responsible Driving School LLC (“we”, “us”) operates this website. This policy explains
          what information we collect through the website, how we use it, and the choices you have.
        </p>

        <h2 className={styles.heading}>Information we collect</h2>
        <p className={styles.paragraph}>
          <b className={styles.bold}>Information you give us.</b> When you send us a message through
          the contact form we collect your name, email address, phone number, the reason you are
          contacting us and the message you write. We may also ask whether you are the student, for
          the student’s name and, depending on that reason, the student’s age, your city or town,
          the student’s high school, their instructor or the date their permit was issued. To
          schedule a first drive, we may ask for the student’s cell phone number so that the
          instructor can schedule drives with the student.
        </p>
        <p className={styles.paragraph}>
          <b className={styles.bold}>Technical information.</b> The company that hosts this
          website automatically processes basic technical details about each visit, such as your IP
          address and browser type, in order to deliver the website and protect it from attacks. If
          a contact form submission is rejected as spam or invalid, we also log those details to
          keep the form secure. We do not use them to identify you.
        </p>
        <p className={styles.paragraph}>
          We do not use advertising or analytics cookies, and we do not track you across other
          websites.
        </p>

        <h2 className={styles.heading}>How we use your information</h2>
        <ul className={styles.list}>
          <li className={styles.listItem}>To respond to your message and answer your questions.</li>
          <li className={styles.listItem}>
            To contact you about driver education at the email address or phone number you provide.
          </li>
          <li className={styles.listItem}>To keep a record of the inquiries we receive.</li>
          <li className={styles.listItem}>To protect the website against spam and misuse.</li>
        </ul>
        <p className={styles.paragraph}>
          We do not sell your information, and we do not add you to a marketing list.
        </p>

        <h2 className={styles.heading}>Who we share it with</h2>
        <p className={styles.paragraph}>
          We share information only with the service providers that help us run this website, such
          as the companies that host it, store the messages we receive and deliver our email. They
          may use the information only to provide those services to us. We may also disclose
          information when the law requires it.
        </p>

        <h2 className={styles.heading}>Registration, student accounts and payments</h2>
        <p className={styles.paragraph}>
          Registering for a program, logging in to a student account and paying for a program all
          take place on a separate driving school management system run by another company. The
          information you enter there, including payment details, is covered by that system’s own
          terms and privacy policy. We never ask for payment details on this website.
        </p>

        <h2 className={styles.heading}>Links to other websites</h2>
        <p className={styles.paragraph}>
          This website links to other websites, such as Google and the Wisconsin Department of
          Transportation. We are not responsible for the content or privacy practices of those
          websites.
        </p>

        <h2 className={styles.heading}>Children’s privacy</h2>
        <p className={styles.paragraph}>
          This website is intended for teen drivers and their parents or guardians. It is not
          directed to children under 13, and we do not knowingly collect information from them. If
          you are under 18, please ask a parent or guardian before contacting us.
        </p>

        <h2 className={styles.heading}>How long we keep your information</h2>
        <p className={styles.paragraph}>
          We keep the messages we receive for as long as we need them to respond to you and to
          maintain our business records.
        </p>

        <h2 className={styles.heading}>Your choices</h2>
        <p className={styles.paragraph}>
          You can ask us to show you, correct or delete the information you have sent us through
          this website by contacting us using the details below.
        </p>

        <h2 className={styles.heading}>Changes to this policy</h2>
        <p className={styles.paragraph}>
          If we change this policy we will post the updated version on this page and update the
          effective date above.
        </p>

        <h2 className={styles.heading}>Contact us</h2>
        <p className={styles.paragraph}>
          If you have questions about this policy, call us at{' '}
          <a href={`tel:${rawPhone}`} className={styles.link}>
            {formattedPhone}
          </a>{' '}
          or email{' '}
          <a href={`mailto:${email}`} className={styles.link}>
            {email}
          </a>
          .
        </p>
      </main>
      <Footer />
    </ContactModalProvider>
  );
}
