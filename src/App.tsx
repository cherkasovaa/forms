import { ControlledForm } from '@/features/forms/controlled-form';
import { Button } from '@/shared/ui';
import { Modal } from '@/widgets/modal';
import { useState } from 'react';
import './App.css';

function App() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div style={{ display: 'flex', gap: '0.5rem' }}>
      <Button onClick={() => setIsOpen(true)}>Open controlled form</Button>

      <Modal onClose={() => setIsOpen(false)} isOpen={isOpen}>
        <ControlledForm />
      </Modal>
    </div>
  );
}

export default App;
