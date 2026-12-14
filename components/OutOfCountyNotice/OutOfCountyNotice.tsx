import classNames from 'classnames';
import { MapPinIcon } from '@heroicons/react/20/solid';

import ContactLink from '@/components/ContactLink';

import styles from './OutOfCountyNotice.module.css';

type Props = {
  className?: string;
  // Off inside the contact modal, where a link that opens the modal is moot.
  linkToContact?: boolean;
};

export default function OutOfCountyNotice({ className, linkToContact = true }: Props) {
  return (
    <div className={classNames(styles.notice, className)} role="note">
      <MapPinIcon className={styles.icon} aria-hidden="true" />
      <p className={styles.text}>
        <b className={styles.bold}>Live outside Sheboygan County?</b> Please{' '}
        {linkToContact ? (
          <ContactLink className={styles.link}>contact us</ContactLink>
        ) : (
          'contact us'
        )}{' '}
        before registering.
      </p>
    </div>
  );
}
