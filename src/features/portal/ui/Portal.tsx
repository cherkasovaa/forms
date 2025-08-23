import type { PortalProps } from '@/features/portal/model/types';
import { useEffect, useState } from 'react';
import { createPortal } from 'react-dom';

export const Portal = ({ children }: PortalProps) => {
  const [container, setContainer] = useState<HTMLElement | null>(null);

  useEffect(() => {
    setContainer(document.body);
  }, []);

  if (!container) {
    return null;
  }

  return createPortal(children, container);
};
