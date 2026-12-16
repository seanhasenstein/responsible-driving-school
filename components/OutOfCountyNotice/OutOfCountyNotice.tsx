import classNames from 'classnames';
import { MapPinIcon } from '@heroicons/react/20/solid';

import ContactLink from '@/components/ContactLink';

import styles from './OutOfCountyNotice.module.css';

type Props = {
  className?: string;
  // Off inside the contact modal, where a link that opens the modal is moot.
  linkToContact?: boolean;
  // Puts the request on its own line under the question.
  stacked?: boolean;
};

export default function OutOfCountyNotice({
  className,
  linkToContact = true,
  stacked = false
}: Props) {
  return (
    <div
      className={classNames(styles.notice, { [styles.stacked]: stacked }, className)}
      role="note"
    >
      <MapPinIcon className={styles.icon} aria-hidden="true" />
      <p className={styles.text}>
        <b className={styles.bold}>Live outside Sheboygan County?</b> Please{' '}
        {linkToContact ? (
          <ContactLink className={styles.link} topic="outside-county">
            contact us
          </ContactLink>
        ) : (
          'contact us'
        )}{' '}
        before registering.
      </p>
    </div>
  );
}
