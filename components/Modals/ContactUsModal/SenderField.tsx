import classNames from 'classnames';
import { Field, useFormikContext } from 'formik';

import { Sender, senderChoices } from '@/constants/contactTopics';

import styles from './ContactUsModal.module.css';

type Values = { sender: Sender | ''; studentName: string; studentPhone: string };

// Asks whether the sender is the student, so that the school knows who the message is about.
export default function SenderField() {
  const { values, touched, errors, handleChange, setFieldTouched } = useFormikContext<Values>();
  const error = touched.sender ? errors.sender : undefined;

  return (
    <fieldset className={styles.senderField} aria-describedby={error ? 'senderError' : undefined}>
      <legend className={styles.label}>Who is this for?</legend>
      <div className={styles.senderOptions}>
        {senderChoices.map(({ value, label }, index) => (
          <label
            key={value}
            className={classNames(styles.senderOption, {
              [styles.selected]: values.sender === value,
              [styles.invalid]: !!error
            })}
          >
            <Field
              type="radio"
              // The first choice has the field's own name, to be found when it has an error.
              id={index === 0 ? 'sender' : `sender-${value}`}
              name="sender"
              value={value}
              aria-invalid={!!error}
              className={styles.radio}
              onChange={(e: React.ChangeEvent<HTMLInputElement>) => {
                // These are about to be shown, so start them without errors from an earlier submit.
                setFieldTouched('studentName', false, false);
                setFieldTouched('studentPhone', false, false);
                handleChange(e);
              }}
            />
            {label}
          </label>
        ))}
      </div>
      {error && (
        <p id="senderError" className={styles.validationError}>
          {error}
        </p>
      )}
    </fieldset>
  );
}
