'use client';

import React from 'react';
import classNames from 'classnames';

import { program } from '@/components/Program/pageContent';

import styles from './StickyGetStarted.module.css';

// A bar pinned to the bottom of small screens once the program card has been scrolled past.
// It steps aside when the footer, which has its own "Get started" button, comes into view.
export default function StickyGetStarted() {
  const [isPastProgram, setIsPastProgram] = React.useState(false);
  const [isFooterVisible, setIsFooterVisible] = React.useState(false);

  React.useEffect(() => {
    const programSection = document.getElementById('getStarted');
    const footer = document.getElementById('footer');
    if (!programSection || !footer) return;

    const programObserver = new IntersectionObserver(([entry]) => {
      setIsPastProgram(!entry.isIntersecting && entry.boundingClientRect.bottom <= 0);
    });
    const footerObserver = new IntersectionObserver(([entry]) => {
      setIsFooterVisible(entry.isIntersecting);
    });

    programObserver.observe(programSection);
    footerObserver.observe(footer);

    return () => {
      programObserver.disconnect();
      footerObserver.disconnect();
    };
  }, []);

  const handleGetStartedClick = () => {
    document.getElementById('getStarted')?.scrollIntoView({ behavior: 'smooth' });
  };

  const isVisible = isPastProgram && !isFooterVisible;

  return (
    <div className={classNames(styles.bar, { [styles.isVisible]: isVisible })}>
      <div className={styles.summary}>
        <p className={styles.title}>{program.title}</p>
        <p className={styles.price}>${program.price}</p>
      </div>
      <button type="button" onClick={handleGetStartedClick} className={styles.button}>
        Get started
      </button>
    </div>
  );
}
