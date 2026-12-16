'use client';

import React from 'react';
import dynamic from 'next/dynamic';

import { ContactTopic, getContactTopic } from '@/constants/contactTopics';

const ContactUsModal = dynamic(() => import('../Modals/ContactUsModal'));

type ContactModalContextValue = {
  // Pass a topic to open the form with it already chosen.
  open: (topic?: ContactTopic) => void;
};

const ContactModalContext = React.createContext<ContactModalContextValue | null>(null);

export function useContactModal(): ContactModalContextValue {
  const ctx = React.useContext(ContactModalContext);
  if (!ctx) {
    throw new Error('useContactModal must be used inside ContactModalProvider');
  }
  return ctx;
}

type Props = {
  children: React.ReactNode;
};

export default function ContactModalProvider({ children }: Props) {
  const [isVisible, setIsVisible] = React.useState(false);
  const [initialTopic, setInitialTopic] = React.useState<ContactTopic | ''>('');
  const [openCount, setOpenCount] = React.useState(0);
  const open = React.useCallback((topic?: ContactTopic) => {
    setInitialTopic(getContactTopic(topic)?.value ?? '');
    setOpenCount(count => count + 1);
    setIsVisible(true);
  }, []);
  const value = React.useMemo(() => ({ open }), [open]);

  return (
    <ContactModalContext.Provider value={value}>
      {children}
      <ContactUsModal
        isVisible={isVisible}
        setIsVisible={setIsVisible}
        initialTopic={initialTopic}
        openCount={openCount}
      />
    </ContactModalContext.Provider>
  );
}
