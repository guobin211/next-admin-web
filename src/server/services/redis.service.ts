import redisClient from '../database/redis';
import { logger } from '@/utils/logger';

const redisLogger = logger.child({ module: 'service/redis' });

export const KEY_PREFIX = {
    USER_TOKEN: 'user_token',
    USER_SESSION: 'user_session',
    USER_ONLINE: 'user_online',
    EMAIL_CODE: 'email_code',
    PHONE_CODE: 'phone_code',
    USER_INFO: 'user_info',
    REFRESH_TOKEN: 'refresh_token'
} as const;

export const TTL = {
    TOKEN: 24 * 60 * 60,
    SESSION: 24 * 60 * 60,
    ONLINE: 30 * 60,
    VERIFICATION_CODE: 5 * 60,
    USER_INFO: 60 * 60,
    REFRESH_TOKEN: 7 * 24 * 60 * 60
} as const;

export interface UserSession {
    userId: string;
    username: string;
    token: string;
    loginTime: number;
    loginIp?: string;
    deviceId?: string;
}

export interface UserOnlineStatus {
    userId: string;
    isOnline: boolean;
    lastActive: number;
}

export class RedisService {
    private buildKey(prefix: string, id: string): string {
        return `${prefix}:${id}`;
    }

    async setToken(token: string, userId: string, ttl: number = TTL.TOKEN): Promise<void> {
        const key = this.buildKey(KEY_PREFIX.USER_TOKEN, token);
        await redisClient.setex(key, ttl, userId);
        redisLogger.debug({ token, userId }, 'Token set');
    }

    async getToken(token: string): Promise<string | null> {
        const key = this.buildKey(KEY_PREFIX.USER_TOKEN, token);
        return await redisClient.get(key);
    }

    async deleteToken(token: string): Promise<void> {
        const key = this.buildKey(KEY_PREFIX.USER_TOKEN, token);
        await redisClient.del(key);
        redisLogger.debug({ token }, 'Token deleted');
    }

    async setSession(userId: string, session: UserSession, ttl: number = TTL.SESSION): Promise<void> {
        const key = this.buildKey(KEY_PREFIX.USER_SESSION, userId);
        await redisClient.setex(key, ttl, JSON.stringify(session));
        redisLogger.debug({ userId }, 'Session set');
    }

    async getSession(userId: string): Promise<UserSession | null> {
        const key = this.buildKey(KEY_PREFIX.USER_SESSION, userId);
        const data = await redisClient.get(key);
        return data ? JSON.parse(data) : null;
    }

    async deleteSession(userId: string): Promise<void> {
        const key = this.buildKey(KEY_PREFIX.USER_SESSION, userId);
        await redisClient.del(key);
        redisLogger.debug({ userId }, 'Session deleted');
    }

    async setOnlineStatus(userId: string, status: UserOnlineStatus, ttl: number = TTL.ONLINE): Promise<void> {
        const key = this.buildKey(KEY_PREFIX.USER_ONLINE, userId);
        await redisClient.setex(key, ttl, JSON.stringify(status));
    }

    async getOnlineStatus(userId: string): Promise<UserOnlineStatus | null> {
        const key = this.buildKey(KEY_PREFIX.USER_ONLINE, userId);
        const data = await redisClient.get(key);
        return data ? JSON.parse(data) : null;
    }

    async deleteOnlineStatus(userId: string): Promise<void> {
        const key = this.buildKey(KEY_PREFIX.USER_ONLINE, userId);
        await redisClient.del(key);
    }

    async setEmailCode(email: string, code: string, ttl: number = TTL.VERIFICATION_CODE): Promise<void> {
        const key = this.buildKey(KEY_PREFIX.EMAIL_CODE, email);
        await redisClient.setex(key, ttl, code);
        redisLogger.info({ email }, 'Email code set');
    }

    async getEmailCode(email: string): Promise<string | null> {
        const key = this.buildKey(KEY_PREFIX.EMAIL_CODE, email);
        return await redisClient.get(key);
    }

    async deleteEmailCode(email: string): Promise<void> {
        const key = this.buildKey(KEY_PREFIX.EMAIL_CODE, email);
        await redisClient.del(key);
    }

    async setPhoneCode(phone: string, code: string, ttl: number = TTL.VERIFICATION_CODE): Promise<void> {
        const key = this.buildKey(KEY_PREFIX.PHONE_CODE, phone);
        await redisClient.setex(key, ttl, code);
        redisLogger.info({ phone }, 'Phone code set');
    }

    async getPhoneCode(phone: string): Promise<string | null> {
        const key = this.buildKey(KEY_PREFIX.PHONE_CODE, phone);
        return await redisClient.get(key);
    }

    async deletePhoneCode(phone: string): Promise<void> {
        const key = this.buildKey(KEY_PREFIX.PHONE_CODE, phone);
        await redisClient.del(key);
    }

    async setUserInfo(userId: string, userInfo: any, ttl: number = TTL.USER_INFO): Promise<void> {
        const key = this.buildKey(KEY_PREFIX.USER_INFO, userId);
        await redisClient.setex(key, ttl, JSON.stringify(userInfo));
    }

    async getUserInfo(userId: string): Promise<any | null> {
        const key = this.buildKey(KEY_PREFIX.USER_INFO, userId);
        const data = await redisClient.get(key);
        return data ? JSON.parse(data) : null;
    }

    async deleteUserInfo(userId: string): Promise<void> {
        const key = this.buildKey(KEY_PREFIX.USER_INFO, userId);
        await redisClient.del(key);
    }

    async setRefreshToken(refreshToken: string, userId: string, ttl: number = TTL.REFRESH_TOKEN): Promise<void> {
        const key = this.buildKey(KEY_PREFIX.REFRESH_TOKEN, refreshToken);
        await redisClient.setex(key, ttl, userId);
    }

    async getRefreshToken(refreshToken: string): Promise<string | null> {
        const key = this.buildKey(KEY_PREFIX.REFRESH_TOKEN, refreshToken);
        return await redisClient.get(key);
    }

    async deleteRefreshToken(refreshToken: string): Promise<void> {
        const key = this.buildKey(KEY_PREFIX.REFRESH_TOKEN, refreshToken);
        await redisClient.del(key);
    }

    async exists(key: string): Promise<boolean> {
        const result = await redisClient.exists(key);
        return result === 1;
    }

    async expire(key: string, ttl: number): Promise<void> {
        await redisClient.expire(key, ttl);
    }

    async ttl(key: string): Promise<number> {
        return await redisClient.ttl(key);
    }

    async deletePattern(pattern: string): Promise<number> {
        const keys = await redisClient.keys(pattern);
        if (keys.length === 0) return 0;

        const result = await redisClient.del(...keys);
        redisLogger.info({ pattern, count: result }, 'Keys deleted by pattern');
        return result;
    }
}

export const redisService = new RedisService();
