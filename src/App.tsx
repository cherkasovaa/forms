import { useUserStore } from '@/app/store';
import { ControlledForm } from '@/features/forms/controlled-form';
import { Button } from '@/shared/ui';
import { Tile } from '@/shared/ui/Tile/Tile';
import { Modal } from '@/widgets/modal';
import { useState } from 'react';
import './App.css';

function App() {
  const [isOpen, setIsOpen] = useState(false);
  const users = useUserStore((state) => state.users);

  return (
    <div className="app-wrapper">
      <div className="button-bar">
        <Button onClick={() => setIsOpen(true)}>Open controlled form</Button>
      </div>

      <div className="tiles">
        {users.map((u, idx) => (
          <Tile key={idx} user={u} />
        ))}
      </div>

      <Modal isOpen={isOpen} onClose={() => setIsOpen(false)}>
        <ControlledForm onSuccess={() => setIsOpen(false)} />
      </Modal>
    </div>
  );
}

export default App;
