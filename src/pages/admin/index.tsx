import { GetServerSideProps } from 'next';

export default function Home() {
    return (
        <div className={`flex min-h-screen items-center justify-center bg-zinc-50 font-sans dark:bg-black`}>
            hello admin
        </div>
    );
}

export const getServerSideProps: GetServerSideProps = async (ctx) => {
    const { req } = ctx;
    const { cookies } = req;
    const token = cookies.token;
    if (!token) {
        console.log('token is empty');
    }
    return {
        props: {}
    };
};
