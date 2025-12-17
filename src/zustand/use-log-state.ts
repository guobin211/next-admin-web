import { create } from 'zustand';
import { devtools } from 'zustand/middleware';
import type { LoginLog, OperLog } from '../server/models/log';

export interface LogState {
    loginLogs: LoginLog[];
    operLogs: OperLog[];
    setLoginLogs: (logs: LoginLog[]) => void;
    setOperLogs: (logs: OperLog[]) => void;
    addLoginLog: (log: LoginLog) => void;
    addOperLog: (log: OperLog) => void;
}

export const useLogStore = create<LogState>()(
    devtools(
        (set) => ({
            loginLogs: [],
            operLogs: [],
            setLoginLogs: (logs) => set({ loginLogs: logs }),
            setOperLogs: (logs) => set({ operLogs: logs }),
            addLoginLog: (log) => set((state) => ({ loginLogs: [...state.loginLogs, log] })),
            addOperLog: (log) => set((state) => ({ operLogs: [...state.operLogs, log] }))
        }),
        { name: 'LogStore' }
    )
);

export const useLoginLogs = () => useLogStore((state) => state.loginLogs);
export const useOperLogs = () => useLogStore((state) => state.operLogs);
export const setLoginLogs = (logs: LoginLog[]) => useLogStore.setState({ loginLogs: logs });
export const setOperLogs = (logs: OperLog[]) => useLogStore.setState({ operLogs: logs });
