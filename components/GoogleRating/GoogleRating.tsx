import classNames from 'classnames';
import { StarIcon } from '@heroicons/react/20/solid';

import { googleRating, googleReviewsLink } from '@/constants';

import styles from './GoogleRating.module.css';

type Props = {
  className?: string;
};

export default function GoogleRating({ className }: Props) {
  return (
    <a
      href={googleReviewsLink}
      target="_blank"
      rel="noopener noreferrer"
      className={classNames(styles.rating, className)}
      aria-label={`Rated ${googleRating} out of 5 on Google. Read our reviews.`}
    >
      <span className={styles.stars} aria-hidden="true">
        {[1, 2, 3, 4, 5].map(star => (
          <StarIcon key={star} className={styles.star} />
        ))}
      </span>
      <span className={styles.text}>{googleRating} on Google</span>
    </a>
  );
}
