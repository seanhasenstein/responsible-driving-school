import React from 'react';
import classNames from 'classnames';
import { Field, useField } from 'formik';

import styles from './ContactUsModal.module.css';

type Props = React.InputHTMLAttributes<HTMLInputElement> & {
  name: string;
  label: string;
  // Shown after the label in a lighter weight, such as "(optional)".
  labelNote?: string;
  // Shown between the label and the input.
  hint?: string;
  as?: 'input' | 'select' | 'textarea';
};

export default function FormField({ name, label, labelNote, hint, as = 'input', ...rest }: Props) {
  const [field, meta] = useField<string>(name);
  const error = meta.touched ? meta.error : undefined;

  const hintId = `${name}Hint`;
  const errorId = `${name}Error`;
  const describedBy = [hint && hintId, error && errorId].filter(Boolean).join(' ');

  return (
    <div className={styles.formItem}>
      <label htmlFor={name} className={styles.label}>
        {label}
        {labelNote && <span className={styles.optional}> {labelNote}</span>}
      </label>
      {hint && (
        <p id={hintId} className={styles.hint}>
          {hint}
        </p>
      )}
      <Field
        id={name}
        name={name}
        as={as}
        aria-invalid={!!error}
        aria-describedby={describedBy || undefined}
        className={classNames({
          [styles.textInput]: as === 'input',
          [styles.textArea]: as === 'textarea',
          [styles.select]: as === 'select',
          [styles.placeholder]: as === 'select' && !field.value
        })}
        {...rest}
      />
      {error && (
        <p id={errorId} className={styles.validationError}>
          {error}
        </p>
      )}
    </div>
  );
}
