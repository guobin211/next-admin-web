import { create } from 'zustand';
import { devtools } from 'zustand/middleware';
import type { Role } from '../server/models/role';

export interface RoleState {
    roles: Role[];
    currentRole: Partial<Role> | null;
    setRoles: (roles: Role[]) => void;
    setCurrentRole: (role: Partial<Role> | null) => void;
    addRole: (role: Role) => void;
    updateRole: (id: string, role: Partial<Role>) => void;
    removeRole: (id: string) => void;
}

export const useRoleStore = create<RoleState>()(
    devtools(
        (set) => ({
            roles: [],
            currentRole: null,
            setRoles: (roles) => set({ roles }),
            setCurrentRole: (role) => set({ currentRole: role }),
            addRole: (role) => set((state) => ({ roles: [...state.roles, role] })),
            updateRole: (id, role) =>
                set((state) => ({
                    roles: state.roles.map((r) => (r.id === id ? { ...r, ...role } : r))
                })),
            removeRole: (id) =>
                set((state) => ({
                    roles: state.roles.filter((r) => r.id !== id)
                }))
        }),
        { name: 'RoleStore' }
    )
);

export const useRoles = () => useRoleStore((state) => state.roles);
export const useCurrentRole = () => useRoleStore((state) => state.currentRole);
export const setRoles = (roles: Role[]) => useRoleStore.setState({ roles });
export const setCurrentRole = (role: Partial<Role> | null) => useRoleStore.setState({ currentRole: role });
