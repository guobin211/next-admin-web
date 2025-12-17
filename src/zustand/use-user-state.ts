import { create } from 'zustand';
import { devtools, persist } from 'zustand/middleware';
import type { User } from '../server/models/user';

export interface UserState {
    user: Partial<User> | null;
    setUser: (user: Partial<User> | null) => void;
}

export const useState = create<UserState>()(
    devtools(
        persist(
            (set) => ({
                user: null,
                setUser: (user) => set({ user })
            }),
            {
                name: 'user-storage'
            }
        ),
        { name: 'UserStore' }
    )
);

export const useUserState = () => useState((state) => state.user);

export const setUserState = (user: Partial<User> | null) => useState.setState({ user });
