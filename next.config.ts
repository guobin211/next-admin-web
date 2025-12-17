import type { NextConfig } from 'next';

const serverExternalPackages = [
    '@ai-sdk/anthropic',
    '@ai-sdk/openai',
    '@langchain/anthropic',
    '@langchain/core',
    '@langchain/openai',
    '@napi-rs/canvas',
    '@node-rs/bcrypt',
    '@node-rs/jieba',
    '@node-rs/jsonwebtoken',
    '@qdrant/js-client-rest',
    'ai',
    'ali-oss',
    'bullmq',
    'cos-nodejs-sdk-v5',
    'csv-parser',
    'dotenv',
    'drizzle-orm',
    'esbuild',
    'ioredis',
    'langchain',
    'lru-cache',
    'mime',
    'mongoose',
    'mysql2',
    'next-auth',
    'next-rate-limit',
    'ollama',
    'p-queue',
    'pino',
    'pino-pretty',
    'pngjs',
    'sharp',
    'smol-toml',
    'thread-stream',
    'uuid'
];

const nextConfig: NextConfig = {
    reactCompiler: true,
    reactStrictMode: true,
    poweredByHeader: false,
    devIndicators: false,
    serverExternalPackages: [...serverExternalPackages],
    transpilePackages: [],
    images: {
        unoptimized: true
    },
    output: 'standalone'
};

export default nextConfig;
