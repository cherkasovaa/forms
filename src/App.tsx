import { useUserStore } from '@/app/store';
import { ControlledForm } from '@/features/forms/controlled-form';
import { UncontrolledForm } from '@/features/forms/uncontrolled-form';
import { Button } from '@/shared/ui';
import { Tile } from '@/shared/ui/Tile/Tile';
import { Modal } from '@/widgets/modal';
import { useState } from 'react';
import './App.css';

function App() {
  const [isOpen, setIsOpen] = useState(false);
  const [uncontrolledOpen, setUncontrolledOpen] = useState(false);

  const users = useUserStore((state) => state.users);

  return (
    <div className="app-wrapper">
      <div className="button-bar">
        <Button onClick={() => setIsOpen(true)}>Open controlled form</Button>
        <Button onClick={() => setUncontrolledOpen(true)}>
          Open uncontrolled form
        </Button>
      </div>

      <div className="tiles">
        {users.map((user, index) => (
          <Tile key={index} user={user} isLast={users.length - 1 === index} />
        ))}
      </div>

      <Modal isOpen={isOpen} onClose={() => setIsOpen(false)}>
        <ControlledForm onSuccess={() => setIsOpen(false)} />
      </Modal>

      <Modal
        isOpen={uncontrolledOpen}
        onClose={() => setUncontrolledOpen(false)}
      >
        <UncontrolledForm onSuccess={() => setUncontrolledOpen(false)} />
      </Modal>
    </div>
  );
}

export default App;
