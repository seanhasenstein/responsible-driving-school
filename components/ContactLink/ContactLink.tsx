'use client';

import { useContactModal } from '@/components/ContactModalProvider';

type Props = {
  className?: string;
  children: React.ReactNode;
};

// Inline text button that opens the contact modal.
export default function ContactLink({ className, children }: Props) {
  const { open } = useContactModal();

  return (
    <button type="button" onClick={open} className={className}>
      {children}
    </button>
  );
}
