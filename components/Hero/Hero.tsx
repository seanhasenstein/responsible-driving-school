'use client';

import { ArrowRightIcon, ArrowTopRightOnSquareIcon } from '@heroicons/react/20/solid';

import { grantProgramLink } from '@/constants';
import { useContactModal } from '@/components/ContactModalProvider';

import styles from './Hero.module.css';

export default function Hero() {
  const { open } = useContactModal();
  const handleContactUsClick = () => open();

  const handleGetStartedClick = () => {
    const getStartedSection = document.getElementById('getStarted');
    if (getStartedSection) {
      getStartedSection.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div className={styles.hero}>
      <h1 className={styles.primaryTitle}>
        Teaching Safe Habits for
        <br />
        <span className={styles.italic}>Responsible Driving</span>
      </h1>
      <h2 className={styles.secondaryTitle}>
        Welcome to one of Sheboygan County's <br className={styles.lineBreak} />
        top driver education programs, with 25+ years
        <br className={styles.lineBreak} /> of{' '}
        <a href="#getStarted" className={styles.link}>
          online drivers education instruction
        </a> and{' '}
        <a href="#getStarted" className={styles.link}>
          behind-the-wheel training
        </a>.
      </h2>
      <div className={styles.actions}>
        <button type="button" className={styles.primaryButton} onClick={handleGetStartedClick}>
          Get started
        </button>
        <button type="button" onClick={handleContactUsClick} className={styles.secondaryButton}>
          Contact us
          <ArrowRightIcon className={styles.icon} />
        </button>
      </div>
      <div className={styles.grantProgram}>
        <p className={styles.text}>Do you have a grant program code?</p>
        <a
          href={grantProgramLink}
          target="_blank"
          rel="noopener noreferrer"
          className={styles.link}
        >
          Access your program
          <ArrowTopRightOnSquareIcon className={styles.icon} />
        </a>
      </div>
    </div>
  );
}
