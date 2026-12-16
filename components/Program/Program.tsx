import { ArrowTopRightOnSquareIcon, CheckCircleIcon } from '@heroicons/react/20/solid';

import GoogleRating from '@/components/GoogleRating';

import OutOfCountyNotice from '@/components/OutOfCountyNotice';

import { loginLink } from '@/constants';

import { program } from './pageContent';

import styles from './Program.module.css';

export default function Program() {
  const { title, price, registrationUrl, parts } = program;

  return (
    <div className={styles.program}>
      <div className={styles.header}>
        <h2 className={styles.title}>{title}</h2>
        <p className={styles.price}>${price}</p>
      </div>
      <div className={styles.includes}>
        {parts.map(part => (
          <div key={part.name}>
            <h3 className={styles.partTitle}>{part.name} includes:</h3>
            <ul className={styles.list}>
              {part.details.map(detail => (
                <li key={detail} className={styles.item}>
                  <CheckCircleIcon className={styles.icon} aria-hidden="true" />
                  <span>{detail}</span>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
      <div className={styles.action}>
        <p className={styles.panelPrice}>${price}</p>
        <GoogleRating className={styles.rating} />
        <OutOfCountyNotice className={styles.notice} />
        <a
          href={registrationUrl}
          target="_blank"
          rel="noopener noreferrer"
          className={styles.primaryLink}
        >
          Register now
          <ArrowTopRightOnSquareIcon className={styles.icon} aria-hidden="true" />
        </a>
        <p className={styles.login}>
          Already registered?{' '}
          <a href={loginLink} target="_blank" rel="noopener noreferrer" className={styles.loginLink}>
            Log in
          </a>
        </p>
      </div>
      <div className={styles.requirements}>
        <h3 className={styles.requirementsTitle}>Requirements</h3>
        <div className={styles.requirementsGrid}>
          {parts.map(part => (
            <div key={part.name}>
              <p className={styles.partTitle}>{part.name}:</p>
              <ul className={styles.requirementsList}>
                {part.requirements.map(requirement => (
                  <li key={requirement} className={styles.requirement}>
                    *<span>{requirement}</span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
