import { Button } from 'antd';

export default function Home() {
    return (
        <div className={`flex min-h-screen items-center justify-center bg-zinc-50 font-sans dark:bg-black`}>
            hello world
            <Button>hello</Button>
            <Button type="primary">primary</Button>
            <Button type="dashed">dashed</Button>
            <Button type="text">text</Button>
            <Button type="link">link</Button>
        </div>
    );
}
