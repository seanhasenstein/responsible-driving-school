'use client';

import React from 'react';
import classNames from 'classnames';
import { PlusIcon, XMarkIcon } from '@heroicons/react/20/solid';

import { faqGroups, questionsAndAnswers } from './pageContent';

import styles from './Faqs.module.css';

// The questions and answers, shown on the page and in the contact modal.
export default function FaqGroups() {
  const id = React.useId();
  const [openedIndex, setOpenedIndex] = React.useState(-1);

  const handleClick = (index: number) => {
    if (openedIndex === index) {
      setOpenedIndex(-1);
    } else {
      setOpenedIndex(index);
    }
  };

  return (
    <div className={styles.groups}>
      {faqGroups.map((group, index) => (
        <section key={group} className={styles.group}>
          <h3 className={styles.groupTitle}>
            <span className={styles.groupNumber} aria-hidden="true">
              {index + 1}
            </span>
            {group}
          </h3>
          <dl className={styles.questionsAndAnswers}>
            {questionsAndAnswers
              .filter(item => item.group === group)
              .map(item => (
                <div
                  key={item.id}
                  className={classNames(styles.faqItem, {
                    [styles.opened]: openedIndex === item.id
                  })}
                >
                  <dt className={styles.question}>
                    <button
                      type="button"
                      aria-expanded={openedIndex === item.id}
                      aria-controls={`${id}-panel-${item.id}`}
                      id={`${id}-item-${item.id}`}
                      className={styles.questionButton}
                      onClick={() => handleClick(item.id)}
                    >
                      <span className={styles.content}>{item.question}</span>
                      <span className={styles.iconWrapper}>
                        {openedIndex === item.id ? (
                          <XMarkIcon className={styles.xIcon} />
                        ) : (
                          <PlusIcon className={styles.plusIcon} />
                        )}
                      </span>
                    </button>
                  </dt>
                  <dd
                    className={classNames(styles.answerWrapper, {
                      [styles.opened]: openedIndex === item.id
                    })}
                    id={`${id}-panel-${item.id}`}
                    role="region"
                    aria-labelledby={`${id}-item-${item.id}`}
                    hidden={openedIndex !== item.id}
                  >
                    <div className={styles.content}>{item.answer}</div>
                  </dd>
                </div>
              ))}
          </dl>
        </section>
      ))}
    </div>
  );
}
