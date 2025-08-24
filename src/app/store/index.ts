import { create } from 'zustand';

export interface User {
  name: string;
  age: number;
  email: string;
  password: string;
  confirmPassword: string;
  gender: 'female' | 'male';
  country: string;
  terms: boolean;
  picture: string;
  source: 'controlled' | 'uncontrolled';
}

export interface UserStore {
  users: User[];
  addUser: (state: User) => void;
}

export const useUserStore = create<UserStore>((set) => ({
  users: [],
  addUser: (user) => set((state) => ({ users: [...state.users, user] })),
}));
