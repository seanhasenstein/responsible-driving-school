'use client';

import { QuestionMarkCircleIcon } from '@heroicons/react/20/solid';

import { useContactModal } from '@/components/ContactModalProvider';

import FaqGroups from './FaqGroups';

import styles from './Faqs.module.css';

export default function Faqs() {
  const { open } = useContactModal();
  const handleContactUsClick = () => open();

  return (
    <div className={styles.faqs} id="faqs">
      <QuestionMarkCircleIcon className={styles.questionIcon} />
      <h2 className={styles.title}>Frequently asked questions</h2>
      <div className={styles.description}>
        Here are some questions that we get asked often. If you don't see what you're looking for,
        please don't hesitate to{' '}
        <button type="button" onClick={handleContactUsClick} className={styles.contactBtn}>
          contact us
        </button>
        .
      </div>
      <FaqGroups />
    </div>
  );
}
