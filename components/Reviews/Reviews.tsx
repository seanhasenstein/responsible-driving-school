import { ArrowTopRightOnSquareIcon, StarIcon } from '@heroicons/react/20/solid';

import { googleRating, googleReviewsLink, googleWriteReviewLink } from '@/constants';

import { reviews, sampleReviews } from './pageContent';

import styles from './Reviews.module.css';

function Stars() {
  return (
    <span className={styles.stars} aria-hidden="true">
      {[1, 2, 3, 4, 5].map(star => (
        <StarIcon key={star} className={styles.star} />
      ))}
    </span>
  );
}

export default function Reviews() {
  const isDevelopment = process.env.NODE_ENV === 'development';
  const items = reviews.length > 0 ? reviews : isDevelopment ? sampleReviews : [];

  if (items.length === 0) {
    return null;
  }

  return (
    <div className={styles.reviews}>
      <h2 className={styles.title}>What families are saying</h2>
      <a
        href={googleReviewsLink}
        target="_blank"
        rel="noopener noreferrer"
        className={styles.rating}
        aria-label={`Rated ${googleRating} out of 5 on Google. Read all of our reviews.`}
      >
        <span className={styles.score}>{googleRating}</span>
        <span className={styles.summary}>
          <Stars />
          <span className={styles.source}>Rated {googleRating} out of 5 on Google</span>
        </span>
        <span className={styles.readAll}>
          Read all reviews
          <ArrowTopRightOnSquareIcon className={styles.icon} aria-hidden="true" />
        </span>
      </a>
      <div className={styles.grid}>
        {items.map(review => (
          <figure key={review.name} className={styles.review}>
            <Stars />
            <blockquote className={styles.quote}>“{review.quote}”</blockquote>
            <figcaption className={styles.name}>{review.name}</figcaption>
          </figure>
        ))}
      </div>
      <p className={styles.leaveReview}>
        Had a great experience with us?{' '}
        <a
          href={googleWriteReviewLink}
          target="_blank"
          rel="noopener noreferrer"
          className={styles.link}
        >
          Leave a review
        </a>
      </p>
    </div>
  );
}
