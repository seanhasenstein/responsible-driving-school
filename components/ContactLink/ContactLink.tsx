'use client';

import { useContactModal } from '@/components/ContactModalProvider';

import { ContactTopic } from '@/constants/contactTopics';

type Props = {
  className?: string;
  children: React.ReactNode;
  // Opens the form with this topic already chosen.
  topic?: ContactTopic;
};

// Inline text button that opens the contact modal.
export default function ContactLink({ className, children, topic }: Props) {
  const { open } = useContactModal();

  return (
    <button type="button" onClick={() => open(topic)} className={className}>
      {children}
    </button>
  );
}
