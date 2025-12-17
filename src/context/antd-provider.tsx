import React, { useMemo } from 'react';
import { ConfigProvider, theme } from 'antd';
import { useThemeStore } from '../zustand/use-theme-state';

export const AntdProvider: React.FC<{
    children?: React.ReactNode;
}> = (props) => {
    const { mode, compact, borderRadius, motion } = useThemeStore();

    const algorithms = useMemo(() => {
        const algs = [];
        if (mode === 'dark') algs.push(theme.darkAlgorithm);
        if (compact === 'compact') algs.push(theme.compactAlgorithm);
        return algs.length > 0 ? algs : undefined;
    }, [mode, compact]);

    const themeConfig = useMemo(
        () => ({
            algorithm: algorithms,
            zeroRuntime: true,
            hashed: false,
            token: {
                motion,
                borderRadius
            }
        }),
        [algorithms, motion, borderRadius]
    );

    return <ConfigProvider theme={themeConfig}>{props.children}</ConfigProvider>;
};
