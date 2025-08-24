import { Portal } from '@/features/portal';
import type { ModalProps } from '@/widgets/modal/model/types';
import { useEffect, useRef } from 'react';
import './Modal.css';

export const Modal = ({ children, isOpen, onClose }: ModalProps) => {
  const contentRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!isOpen) return;

    const closeOnEscapeKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };

    document.body.addEventListener('keydown', closeOnEscapeKey);

    return () => {
      document.body.removeEventListener('keydown', closeOnEscapeKey);
    };
  }, [isOpen, onClose]);

  useEffect(() => {
    if (!isOpen) return;

    const handleClickOutside = (event: MouseEvent) => {
      const target = event.target as Node;

      const isInsideClick = contentRef.current?.contains(target);

      if (!isInsideClick) onClose();
    };

    document.addEventListener('mousedown', handleClickOutside);

    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, [isOpen, onClose]);

  if (!isOpen) return;

  return (
    <Portal>
      <div
        className="modal-overlay"
        onClick={onClose}
        data-testid="modal-overlay"
      >
        <div className="modal" onClick={(e) => e.stopPropagation()}>
          <div ref={contentRef}>{children}</div>
        </div>
      </div>
    </Portal>
  );
};
