import { Modal } from '@/widgets/modal/ui/Modal';
import { fireEvent, render, screen } from '@testing-library/react';
import { describe, expect, test, vi } from 'vitest';

describe('Modal', () => {
  test('should not render when isOpen equals false', () => {
    render(
      <Modal isOpen={false} onClose={vi.fn()}>
        <div>Child</div>
      </Modal>
    );

    const content = screen.queryByText(/child/i);

    expect(content).not.toBeInTheDocument();
  });

  test('should render when isOpen equals true', () => {
    render(
      <Modal isOpen={true} onClose={vi.fn()}>
        <div>Child</div>
      </Modal>
    );

    const content = screen.queryByText(/child/i);

    expect(content).toBeInTheDocument();
  });

  test('should close on pressing ESC', () => {
    const onClose = vi.fn();

    render(
      <Modal isOpen={true} onClose={onClose}>
        <div>Child</div>
      </Modal>
    );

    fireEvent.keyDown(document.body, { key: 'Escape' });

    expect(onClose).toHaveBeenCalledTimes(1);
  });

  test('should close when clicking on overlay', () => {
    const onClose = vi.fn();

    render(
      <Modal isOpen={true} onClose={onClose}>
        <div>Child</div>
      </Modal>
    );

    const overlay = screen.getByTestId('modal-overlay');

    fireEvent.mouseDown(overlay);

    expect(onClose).toHaveBeenCalledTimes(1);
  });

  test('should not close when clicking inside a form', () => {
    const onClose = vi.fn();

    render(
      <Modal isOpen={true} onClose={onClose}>
        <div>Child</div>
      </Modal>
    );

    const childElement = screen.getByText(/child/i);
    fireEvent.mouseDown(childElement);

    expect(onClose).not.toHaveBeenCalled();
  });
});
