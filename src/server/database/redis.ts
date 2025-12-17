import Redis, { RedisOptions } from 'ioredis';
import { createChildLogger } from '../../utils/logger';

const logger = createChildLogger('redis');

const getRedisUrl = () => {
    const { REDIS_HOST, REDIS_PORT, REDIS_PASSWORD, REDIS_DB } = process.env;
    return {
        host: REDIS_HOST || 'localhost',
        port: parseInt(REDIS_PORT || '6379'),
        password: REDIS_PASSWORD || undefined,
        db: parseInt(REDIS_DB || '0')
    };
};

const redisOptions: RedisOptions = {
    ...getRedisUrl(),
    maxRetriesPerRequest: parseInt(process.env.REDIS_MAX_RETRIES || '3'),
    enableReadyCheck: true,
    lazyConnect: false,
    retryStrategy(times) {
        const delay = Math.min(times * 50, 2000);
        return delay;
    }
};

declare global {
    var redisClient: Redis | undefined;
}

let redisClient: Redis;

function createRedisClient() {
    if (!redisClient) {
        redisClient = new Redis(redisOptions);

        redisClient.on('error', (err) => {
            logger.error({ err }, 'Redis connection error');
        });

        redisClient.on('connect', () => {
            logger.info(`Redis connected successfully ${redisOptions.host}:${redisOptions.port}`);
        });
    }
    return redisClient;
}

if (!global.redisClient) {
    global.redisClient = createRedisClient();
}

redisClient = global.redisClient;

export async function closeRedisClient() {
    await redisClient.quit();
    logger.info('Redis connection closed');
}

export default redisClient;
