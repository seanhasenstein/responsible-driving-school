import React from 'react';
import { ChevronRightIcon } from '@heroicons/react/20/solid';
import { useFormikContext } from 'formik';

import { program } from '@/components/Program/pageContent';

import { ContactTopic, contactTopics, getContactTopic } from '@/constants/contactTopics';

import styles from './ContactUsModal.module.css';

// Step one lists the topics. Once one is chosen it collapses to that topic and a button to
// change it, and the rest of the form is shown.
export default function TopicStep() {
  const { values, setFieldValue, setTouched } = useFormikContext<{ topic: ContactTopic | '' }>();
  const [focusTopic, setFocusTopic] = React.useState<ContactTopic>(contactTopics[0].value);

  const stepRef = React.useRef<HTMLDivElement>(null);
  const focusRef = React.useRef<HTMLButtonElement>(null);
  const hasSwitchedStep = React.useRef(false);

  const topic = getContactTopic(values.topic);

  const handleChoose = (value: ContactTopic) => {
    hasSwitchedStep.current = true;
    setFocusTopic(value);
    // Start the new topic without the last one's errors. They are checked again on submit.
    setTouched({}, false);
    setFieldValue('topic', value);
  };

  const handleChange = () => {
    hasSwitchedStep.current = true;
    if (topic) setFocusTopic(topic.value);
    setFieldValue('topic', '');
  };

  // The button that was pressed is gone after a switch, so move the focus to its counterpart.
  React.useEffect(() => {
    if (!hasSwitchedStep.current) return;
    hasSwitchedStep.current = false;
    focusRef.current?.focus({ preventScroll: true });
    stepRef.current?.scrollIntoView({ block: 'nearest' });
  }, [values.topic]);

  if (!topic) {
    return (
      <div
        key="choose"
        ref={stepRef}
        className={styles.topicStep}
        role="group"
        aria-labelledby="topicQuestion"
      >
        <p id="topicQuestion" className={styles.question}>
          What can we help with?
        </p>
        <div className={styles.topicOptions}>
          {contactTopics.map(option => (
            <button
              key={option.value}
              ref={option.value === focusTopic ? focusRef : undefined}
              type="button"
              onClick={() => handleChoose(option.value)}
              className={styles.topicOption}
            >
              <span className={styles.topicText}>
                <span className={styles.topicLabel}>{option.label}</span>
                {option.note && <span className={styles.topicNote}>{option.note}</span>}
              </span>
              <ChevronRightIcon className={styles.chevron} aria-hidden="true" />
            </button>
          ))}
        </div>
      </div>
    );
  }

  return (
    <div key="chosen" ref={stepRef} className={styles.topicStep}>
      <p className={styles.question}>What can we help with?</p>
      <div className={styles.chosenTopic}>
        <span className={styles.topicText}>
          <span className={styles.topicLabel}>{topic.label}</span>
          {topic.note && <span className={styles.topicNote}>{topic.note}</span>}
        </span>
        <button
          ref={focusRef}
          type="button"
          onClick={handleChange}
          aria-label={`Change topic. Current topic: ${topic.label}`}
          className={styles.changeButton}
        >
          Change
        </button>
      </div>
      {topic.value === 'new-student' && (
        <p className={styles.topicTip}>
          Ready to sign up? You can{' '}
          <a
            href={program.registrationUrl}
            target="_blank"
            rel="noopener noreferrer"
            className={styles.tipLink}
          >
            register online
          </a>{' '}
          at any time.
        </p>
      )}
      {topic.value === 'behind-the-wheel' && (
        <p className={styles.topicTip}>
          <b className={styles.tipBold}>Already have an instructor?</b> Please contact them directly
          to schedule your next drive. If this is your first drive, send us this form. First drives
          must be scheduled within 60 days of getting your permit.
        </p>
      )}
    </div>
  );
}
