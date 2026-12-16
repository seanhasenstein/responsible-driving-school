import Program from '../Program/Program';

import styles from './Programs.module.css';

export default function Programs() {
  return (
    <div className={styles.programs} id="getStarted">
      <Program />
    </div>
  );
}
