import { NextRequest, NextResponse } from 'next/server';
import { initDatabase } from './server/init';

const API_PREFIX = '/api';
const ADMIN_PREFIX = '/admin';

async function proxy(request: NextRequest) {
    await initDatabase();
    const { pathname } = request.nextUrl;
    if (pathname.startsWith(API_PREFIX) || pathname.startsWith(ADMIN_PREFIX)) {
        console.log('proxy', pathname, '需要鉴权');
    }
    return NextResponse.next();
}

export default proxy;
