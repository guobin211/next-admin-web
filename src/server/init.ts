import mongoClient from './database/mongo';
import mysqlPool from './database/mysql';
import qdrantClient from './database/qdrant';
import redisClient from './database/redis';

let isInitialized = false;
export async function initDatabase() {
    if (isInitialized) {
        return;
    }
    const dbs = [mongoClient, mysqlPool, qdrantClient, redisClient];
    console.log(`initDatabase ${dbs.length}`);
    isInitialized = true;
}
