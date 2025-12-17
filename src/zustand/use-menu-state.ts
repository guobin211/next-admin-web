import { create } from 'zustand';
import { devtools } from 'zustand/middleware';
import type { Menu } from '../server/models/menu';

export interface MenuState {
    menus: Menu[];
    currentMenu: Partial<Menu> | null;
    setMenus: (menus: Menu[]) => void;
    setCurrentMenu: (menu: Partial<Menu> | null) => void;
    addMenu: (menu: Menu) => void;
    updateMenu: (id: string, menu: Partial<Menu>) => void;
    removeMenu: (id: string) => void;
}

export const useMenuStore = create<MenuState>()(
    devtools(
        (set) => ({
            menus: [],
            currentMenu: null,
            setMenus: (menus) => set({ menus }),
            setCurrentMenu: (menu) => set({ currentMenu: menu }),
            addMenu: (menu) => set((state) => ({ menus: [...state.menus, menu] })),
            updateMenu: (id, menu) =>
                set((state) => ({
                    menus: state.menus.map((m) => (m.id === id ? { ...m, ...menu } : m))
                })),
            removeMenu: (id) =>
                set((state) => ({
                    menus: state.menus.filter((m) => m.id !== id)
                }))
        }),
        { name: 'MenuStore' }
    )
);

export const useMenus = () => useMenuStore((state) => state.menus);
export const useCurrentMenu = () => useMenuStore((state) => state.currentMenu);
export const setMenus = (menus: Menu[]) => useMenuStore.setState({ menus });
export const setCurrentMenu = (menu: Partial<Menu> | null) => useMenuStore.setState({ currentMenu: menu });
