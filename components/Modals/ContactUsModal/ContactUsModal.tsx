'use client';

import React from 'react';
import classNames from 'classnames';
import { ArrowLeftIcon, XMarkIcon } from '@heroicons/react/20/solid';
import { Formik, Form, Field, useFormikContext, FormikErrors } from 'formik';
import * as Yup from 'yup';

import Modal from '../Modal';
import FormField from './FormField';
import SenderField from './SenderField';
import TopicStep from './TopicStep';
import ContactUsSuccess from '@/components/ContactUsSuccess';
import ContactUsError from '@/components/ContactUsError';
import { FaqGroups } from '@/components/Faqs';
import OutOfCountyNotice from '@/components/OutOfCountyNotice';
import LoadingSpinner from '@/components/UI/LoadingSpinner';

import { email, formattedPhone, rawPhone } from '@/constants';
import {
  ContactTopic,
  contactTopics,
  getContactTopic,
  getStudentQuestions,
  instructorChoices,
  Sender,
  senderChoices,
  studentAges,
  TopicField
} from '@/constants/contactTopics';
import { formatPhoneNumberOnChange, removeNonDigits } from '@/utils';

import { ContactMessage } from '@/types';

import styles from './ContactUsModal.module.css';

type ContactFormValues = Omit<ContactMessage, 'topic' | 'sender'> & {
  topic: ContactTopic | '';
  sender: Sender | '';
  studentName: string;
  studentPhone: string;
  studentAge: string;
  city: string;
  highSchool: string;
  instructor: string;
  permitDate: string;
  hpField: string;
};

// In the order shown, to find the first one with an error.
const FIELD_ORDER: (keyof ContactFormValues)[] = [
  'sender',
  'name',
  'studentName',
  'email',
  'phone',
  'studentAge',
  'city',
  'highSchool',
  'instructor',
  'permitDate',
  'studentPhone',
  'message'
];

const TOPIC_FIELD_PROPS: Record<
  TopicField,
  Omit<React.ComponentProps<typeof FormField>, 'name'>
> = {
  studentAge: {
    label: 'Student’s age',
    as: 'select',
    children: (
      <>
        <option value="" disabled>
          Choose an age
        </option>
        {studentAges.map(age => (
          <option key={age} value={age}>
            {age}
          </option>
        ))}
      </>
    )
  },
  city: { label: 'City or town', autoComplete: 'address-level2' },
  highSchool: { label: 'High school' },
  instructor: {
    label: 'Assigned instructor',
    labelNote: '(if you have one)',
    as: 'select',
    children: (
      <>
        <option value="" disabled>
          Choose an instructor
        </option>
        {instructorChoices.map(choice => (
          <option key={choice} value={choice}>
            {choice}
          </option>
        ))}
      </>
    )
  },
  permitDate: {
    label: 'Date the permit was issued',
    placeholder: `For example, January 5, ${new Date().getFullYear()}`
  }
};

// For onInput, to format a phone number as it is typed.
function formatPhoneInput(e: React.FormEvent<HTMLInputElement>) {
  e.currentTarget.value = formatPhoneNumberOnChange(e.currentTarget.value);
}

function isRequiredFor(topic: unknown, field: TopicField) {
  return !!getContactTopic(topic)?.requiredFields.includes(field);
}

// Chooses the topic when the modal is opened from a link that names one.
function PreselectTopic({ topic, openCount }: { topic: ContactTopic | ''; openCount: number }) {
  const { setFieldValue, setTouched } = useFormikContext<ContactFormValues>();

  React.useEffect(() => {
    if (topic) {
      setTouched({}, false);
      setFieldValue('topic', topic, false);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [topic, openCount]);

  return null;
}

function ScrollToFirstError() {
  const { errors, submitCount, isValidating } = useFormikContext<ContactFormValues>();
  const lastHandledSubmitCount = React.useRef(0);

  React.useEffect(() => {
    if (submitCount === 0 || isValidating) return;
    if (submitCount === lastHandledSubmitCount.current) return;
    lastHandledSubmitCount.current = submitCount;

    const firstErrorField = FIELD_ORDER.find(
      field => (errors as FormikErrors<ContactFormValues>)[field]
    );
    if (!firstErrorField) return;

    const el = document.getElementById(firstErrorField);
    if (!el) return;

    el.scrollIntoView({ behavior: 'smooth', block: 'center' });
    el.focus({ preventScroll: true });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [submitCount, isValidating]);

  return null;
}

type Props = {
  isVisible: boolean;
  setIsVisible: (isVisible: boolean) => void;
  initialTopic?: ContactTopic | '';
  // Goes up each time something asks for the form, even while the modal is already open.
  openCount?: number;
};

export default function ContactUsModal({
  isVisible,
  setIsVisible,
  initialTopic = '',
  openCount = 0
}: Props) {
  const [status, setStatus] = React.useState<'idle' | 'loading' | 'success' | 'error'>('idle');
  const [referenceId, setReferenceId] = React.useState<string | null>(null);
  const [isFaqsShown, setIsFaqsShown] = React.useState(false);

  const faqButtonRef = React.useRef<HTMLButtonElement>(null);
  const backButtonRef = React.useRef<HTMLButtonElement>(null);
  const contactFormRef = React.useRef<HTMLDivElement>(null);
  const faqsViewRef = React.useRef<HTMLDivElement>(null);
  // What to focus once the modal has switched between the form and the FAQs.
  const switchFocusRef = React.useRef<React.RefObject<HTMLElement | null> | null>(null);

  const validationSchema = Yup.object().shape({
    topic: Yup.string()
      .oneOf(
        contactTopics.map(topic => topic.value),
        'Please choose an option'
      )
      .required('Please choose an option'),
    sender: Yup.string().when('topic', ([topic], schema) =>
      getStudentQuestions({ topic }).asksSender
        ? schema
            .oneOf(
              senderChoices.map(choice => choice.value),
              'Please choose one'
            )
            .required('Please choose one')
        : schema
    ),
    // Questions that are not being asked are not checked, since their errors could not be seen.
    studentName: Yup.string().when(['topic', 'sender'], ([topic, sender], schema) => {
      const { asksStudentName, requiresStudentName } = getStudentQuestions({ topic, sender });
      if (!asksStudentName) return schema;
      const nameSchema = schema.trim().max(100, 'Name is too long');
      return requiresStudentName ? nameSchema.required('Student’s name is required') : nameSchema;
    }),
    studentPhone: Yup.string().when(
      ['topic', 'sender', 'instructor'],
      ([topic, sender, instructor], schema) =>
        getStudentQuestions({ topic, sender, instructor }).asksStudentPhone
          ? schema
              .transform(v => removeNonDigits(v))
              .matches(/^\d{10}$/, { excludeEmptyString: true, message: 'Invalid phone number' })
          : schema
    ),
    studentAge: Yup.string().when('topic', ([topic], schema) =>
      isRequiredFor(topic, 'studentAge') ? schema.required('Student’s age is required') : schema
    ),
    name: Yup.string()
      .trim()
      .min(2, 'Name is too short')
      .max(100, 'Name is too long')
      .required('Your name is required'),
    email: Yup.string()
      .trim()
      .email('Invalid email')
      .max(254, 'Email is too long')
      .required('Email is required'),
    phone: Yup.string()
      .transform(v => removeNonDigits(v))
      .matches(new RegExp(/^\d{10}$/), {
        excludeEmptyString: true,
        message: 'Invalid phone number'
      })
      .required('Phone is required'),
    city: Yup.string()
      .trim()
      .max(100, 'City or town is too long')
      .when('topic', ([topic], schema) =>
        isRequiredFor(topic, 'city') ? schema.required('City or town is required') : schema
      ),
    highSchool: Yup.string().trim().max(100, 'High school is too long'),
    permitDate: Yup.string().trim().max(100, 'Date is too long'),
    message: Yup.string()
      .trim()
      .max(2000, 'Message is too long')
      .test(
        'two-words',
        'Please enter a complete message',
        value => !!value && value.trim().split(/\s+/).filter(Boolean).length >= 2
      )
      .required('Message is required'),
    hpField: Yup.string()
  });

  const handleSubmit = (values: ContactFormValues) => {
    setStatus('loading');

    // Send only the answers to the questions the chosen topic asks.
    const topicFields = getContactTopic(values.topic)?.fields ?? [];
    const { asksSender, asksStudentName, asksStudentPhone } = getStudentQuestions(values);
    const payload = {
      topic: values.topic,
      name: values.name,
      email: values.email,
      phone: values.phone,
      message: values.message,
      ...(asksSender && { sender: values.sender }),
      ...(asksStudentName && { studentName: values.studentName }),
      ...(asksStudentPhone && { studentPhone: values.studentPhone }),
      hpField: values.hpField,
      ...Object.fromEntries(topicFields.map(field => [field, values[field]]))
    };

    fetch('/api/contact', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json'
      },
      body: JSON.stringify(payload)
    })
      .then(async response => {
        if (!response.ok) {
          setStatus('error');
          throw new Error('Failed to send message');
        }
        const data = await response.json().catch(() => ({}));
        setReferenceId(typeof data?.id === 'string' ? data.id : null);
        setStatus('success');
      })
      .catch(error => {
        console.log(error);
        setStatus('error');
      });
  };

  const closeModal = () => {
    setIsVisible(false);
  };

  const switchView = (showFaqs: boolean, focusRef: React.RefObject<HTMLElement | null>) => {
    switchFocusRef.current = focusRef;
    setIsFaqsShown(showFaqs);
  };

  // After a message is sent there is no form to come back to, so go to the FAQs on the page.
  const handleFaqClick = () => {
    const faqsSection = document.getElementById('faqs');
    if (faqsSection) {
      closeModal();
      faqsSection.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const disableOutsideClick = status === 'success' || status === 'error';

  React.useEffect(() => {
    if (!isVisible) {
      setStatus('idle');
      setReferenceId(null);
      setIsFaqsShown(false);
    }
  }, [isVisible]);

  // A contact link inside the FAQs asks for the form while the modal is open.
  React.useEffect(() => {
    if (isFaqsShown) switchView(false, contactFormRef);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [openCount]);

  React.useEffect(() => {
    const el = switchFocusRef.current?.current;
    switchFocusRef.current = null;
    if (!el) return;
    el.focus({ preventScroll: true });
    // The scroll position carries over from the other view.
    if (isFaqsShown) {
      faqsViewRef.current?.scrollIntoView({ block: 'start' });
    } else {
      el.scrollIntoView({ block: el === contactFormRef.current ? 'start' : 'center' });
    }
  }, [isFaqsShown]);

  const contactInfo = (
    <div className={styles.contactInfo}>
      <h3 className={styles.sectionTitle}>
        <span className={styles.span}>Contact us directly</span>
      </h3>
      <p className={styles.name}>Al Holzheimer</p>
      <div className={styles.row}>
        <div>
          <p className={styles.phone}>
            <a href={`tel:${rawPhone}`} className={styles.link}>
              {formattedPhone}
            </a>
          </p>
          <p className={styles.email}>
            <a href={`mailto:${email}`} className={styles.link}>
              {email}
            </a>
          </p>
        </div>
        <div>
          <p className={styles.address}>
            525 N 6th Street
            <br />
            Oostburg, WI 53070
          </p>
        </div>
      </div>
    </div>
  );

  return (
    <Modal
      {...{ isVisible, closeModal, disableOutsideClick }}
      label={isFaqsShown ? 'Frequently asked questions' : 'Contact us'}
      customModalClassName={classNames(styles.modal, {
        [styles.narrow]: status === 'success' || status === 'error'
      })}
    >
      {status === 'success' ? (
        <ContactUsSuccess {...{ closeModal, referenceId, onFaqClick: handleFaqClick }} />
      ) : null}
      {status === 'error' ? (
        <ContactUsError {...{ closeModal, onRetry: () => setStatus('idle') }} />
      ) : null}
      {isFaqsShown ? (
        <div ref={faqsViewRef} className={styles.contactUsModal}>
          <div className={styles.header}>
            <div>
              <button
                ref={backButtonRef}
                type="button"
                className={styles.backButton}
                onClick={() => switchView(false, faqButtonRef)}
              >
                <ArrowLeftIcon className={styles.arrowIcon} aria-hidden="true" />
                Back to contact form
              </button>
              <h3 className={styles.title}>Frequently asked questions</h3>
            </div>
            <button
              type="button"
              className={styles.closeButton}
              onClick={closeModal}
              aria-label="Close"
            >
              <XMarkIcon className={styles.xIcon} aria-hidden="true" />
            </button>
          </div>
          <div className={styles.body}>
            <div className={styles.faqsIntro}>
              <div className={styles.description}>
                Here are some questions that we get asked often. If you don't see what you're
                looking for, please don't hesitate to{' '}
                <button
                  type="button"
                  onClick={() => switchView(false, contactFormRef)}
                  className={styles.faqButton}
                >
                  contact us
                </button>
                .
              </div>
              {contactInfo}
            </div>
            <div className={styles.faqs}>
              <FaqGroups />
            </div>
          </div>
        </div>
      ) : null}
      {/* Only hidden by the FAQs or an error, so that what was typed is kept. */}
      {status !== 'success' ? (
        <div className={styles.contactUsModal} hidden={status === 'error' || isFaqsShown}>
          <div className={styles.header}>
            <div>
              <p className={styles.schoolName}>Responsible Driving School</p>
              <h3 className={styles.title}>Contact us</h3>
            </div>
            <button
              type="button"
              className={styles.closeButton}
              onClick={closeModal}
              aria-label="Close"
            >
              <XMarkIcon className={styles.xIcon} aria-hidden="true" />
            </button>
          </div>
          <div className={styles.body}>
            <div className={styles.intro}>
              <div className={styles.description}>
                You might find what you're looking for in our{' '}
                <button
                  ref={faqButtonRef}
                  type="button"
                  onClick={() => switchView(true, backButtonRef)}
                  className={styles.faqButton}
                >
                  frequently asked questions
                </button>
                . Otherwise, send us a message or contact us directly.
              </div>
              <OutOfCountyNotice className={styles.notice} linkToContact={false} stacked />
              {contactInfo}
            </div>
            <div ref={contactFormRef} tabIndex={-1} className={styles.contactForm}>
              <h3 className={styles.sectionTitle}>
                <span className={styles.span}>Send us a message</span>
              </h3>
              <Formik<ContactFormValues>
                initialValues={{
                  topic: initialTopic,
                  sender: '',
                  studentName: '',
                  studentPhone: '',
                  studentAge: '',
                  city: '',
                  highSchool: '',
                  instructor: '',
                  permitDate: '',
                  name: '',
                  email: '',
                  phone: '',
                  message: '',
                  hpField: ''
                }}
                validationSchema={validationSchema}
                onSubmit={handleSubmit}
              >
                {({ values }) => {
                  const topic = getContactTopic(values.topic);
                  const questions = getStudentQuestions(values);

                  return (
                    <Form noValidate>
                      <PreselectTopic topic={initialTopic} openCount={openCount} />
                      <ScrollToFirstError />
                      <TopicStep />
                      {topic && (
                        <>
                          {questions.asksSender && <SenderField />}
                          <div
                            className={classNames({ [styles.formRow]: questions.asksStudentName })}
                          >
                            <FormField name="name" label="Your name" autoComplete="name" />
                            {questions.asksStudentName && (
                              <FormField
                                name="studentName"
                                label="Student’s name"
                                labelNote={questions.requiresStudentName ? undefined : '(optional)'}
                                autoComplete="off"
                              />
                            )}
                          </div>
                          <div className={styles.formRow}>
                            <FormField
                              name="email"
                              label="Your email"
                              type="email"
                              autoComplete="email"
                            />
                            <FormField
                              name="phone"
                              label="Your phone"
                              type="tel"
                              autoComplete="tel-national"
                              onInput={formatPhoneInput}
                            />
                          </div>
                          <div
                            className={classNames({
                              [styles.formRow]: topic.fields.length > 1,
                              [styles.three]: topic.fields.length === 3
                            })}
                          >
                            {topic.fields.map(field => (
                              <FormField
                                key={field}
                                name={field}
                                labelNote={
                                  topic.requiredFields.includes(field) ? undefined : '(optional)'
                                }
                                {...TOPIC_FIELD_PROPS[field]}
                              />
                            ))}
                          </div>
                          {questions.asksStudentPhone && (
                            <FormField
                              name="studentPhone"
                              label="Student’s cell phone"
                              labelNote="(optional)"
                              hint="So the instructor can schedule drives with the student."
                              type="tel"
                              autoComplete="off"
                              onInput={formatPhoneInput}
                            />
                          )}
                          <FormField
                            name="message"
                            label="Message"
                            hint={topic.messageHint}
                            as="textarea"
                          />
                          <div aria-hidden="true" className={styles.hpField}>
                            <label htmlFor="hpField">Do not fill this out</label>
                            <Field
                              id="hpField"
                              name="hpField"
                              type="text"
                              tabIndex={-1}
                              autoComplete="off"
                            />
                          </div>
                          <button
                            type="submit"
                            disabled={status === 'loading'}
                            aria-label={status === 'loading' ? 'Sending your message' : undefined}
                            className={styles.submitButton}
                          >
                            {status === 'loading' ? <LoadingSpinner /> : 'Send your message'}
                          </button>
                          <div className={styles.disclaimers}>
                            <p className={styles.p}>
                              For urgent matters about a scheduled drive, please contact your
                              instructor or call us at {formattedPhone}. Otherwise, we will respond
                              to your message as soon as we can.
                            </p>
                            <p className={styles.p}>
                              We respect your privacy and data. The information you provide is used
                              solely to respond to your message. By clicking “Send your message” you
                              provide authorization to Responsible Driving School LLC to contact you
                              at the email or phone number you provide. See our{' '}
                              <a
                                href="/privacy"
                                target="_blank"
                                rel="noopener noreferrer"
                                className={styles.privacyLink}
                              >
                                Privacy Policy
                              </a>
                              .
                            </p>
                          </div>
                        </>
                      )}
                    </Form>
                  );
                }}
              </Formik>
            </div>
          </div>
        </div>
      ) : null}
    </Modal>
  );
}
