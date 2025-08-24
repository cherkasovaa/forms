import type { User } from '@/app/store';
import './Tile.css';

export const Tile = ({ user }: { user: User }) => {
  return (
    <div className="tile">
      {user.picture && <img src={user.picture} alt={user.name} />}
      <h3>{user.name}</h3>
      <p>Age: {user.age}</p>
      <p>Email: {user.email}</p>
      <p>Gender: {user.gender}</p>
      <p>
        Country: {user.country.charAt(0).toUpperCase() + user.country.slice(1)}
      </p>
      <p>Source: {user.source} form</p>
    </div>
  );
};
