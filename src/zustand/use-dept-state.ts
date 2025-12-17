import { create } from 'zustand';
import { devtools } from 'zustand/middleware';
import type { Dept } from '../server/models/dept';

export interface DeptState {
    depts: Dept[];
    currentDept: Partial<Dept> | null;
    setDepts: (depts: Dept[]) => void;
    setCurrentDept: (dept: Partial<Dept> | null) => void;
    addDept: (dept: Dept) => void;
    updateDept: (id: string, dept: Partial<Dept>) => void;
    removeDept: (id: string) => void;
}

export const useDeptStore = create<DeptState>()(
    devtools(
        (set) => ({
            depts: [],
            currentDept: null,
            setDepts: (depts) => set({ depts }),
            setCurrentDept: (dept) => set({ currentDept: dept }),
            addDept: (dept) => set((state) => ({ depts: [...state.depts, dept] })),
            updateDept: (id, dept) =>
                set((state) => ({
                    depts: state.depts.map((d) => (d.id === id ? { ...d, ...dept } : d))
                })),
            removeDept: (id) =>
                set((state) => ({
                    depts: state.depts.filter((d) => d.id !== id)
                }))
        }),
        { name: 'DeptStore' }
    )
);

export const useDepts = () => useDeptStore((state) => state.depts);
export const useCurrentDept = () => useDeptStore((state) => state.currentDept);
export const setDepts = (depts: Dept[]) => useDeptStore.setState({ depts });
export const setCurrentDept = (dept: Partial<Dept> | null) => useDeptStore.setState({ currentDept: dept });
