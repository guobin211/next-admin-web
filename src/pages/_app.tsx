import 'antd/dist/antd.css';
import '@/global.css';
import type { AppProps } from 'next/app';
import { AntdProvider } from '@/context/antd-provider';

export default function App({ Component, pageProps }: AppProps) {
    return (
        <AntdProvider>
            <Component {...pageProps} />
        </AntdProvider>
    );
}
