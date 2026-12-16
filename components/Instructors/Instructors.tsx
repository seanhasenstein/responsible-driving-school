import { instructors } from './pageContent';

import styles from './Instructors.module.css';


function getInitials(name: string) {
  return name
    .split(' ')
    .map(part => part[0])
    .join('');
}

export default function Instructors() {
  return (
    <div className={styles.instructors}>
      <h2 className={styles.title}>Meet our instructors</h2>
      <p className={styles.description}>
        Certified instructors with decades of teaching experience.
      </p>
      <div className={styles.grid}>
        {instructors.map(instructor => (
          <div key={instructor.name} className={styles.instructor}>
            <div className={styles.details}>
              <span className={styles.initials} aria-hidden="true">
                {getInitials(instructor.name)}
              </span>
              <div>
                <h3 className={styles.name}>{instructor.name}</h3>
                <p className={styles.title}>{instructor.title}</p>
              </div>
            </div>
            <p className={styles.bio}>{instructor.bio}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
