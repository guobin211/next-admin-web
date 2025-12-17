import { drizzle } from 'drizzle-orm/mysql2';
import mysql from 'mysql2/promise';
import { logger } from '@/utils/logger';
import type { MySql2Database } from 'drizzle-orm/mysql2';

const mysqlLogger = logger.child({ module: 'database/mysql' });

const getMysqlConfig = () => {
    const { MYSQL_HOST, MYSQL_PORT, MYSQL_USER, MYSQL_PASSWORD, MYSQL_DB } = process.env;
    return {
        host: MYSQL_HOST || 'localhost',
        port: parseInt(MYSQL_PORT || '3306'),
        user: MYSQL_USER || 'root',
        password: MYSQL_PASSWORD || '',
        database: MYSQL_DB || 'admin',
        waitForConnections: true,
        connectionLimit: parseInt(process.env.MYSQL_POOL_MAX || '10'),
        queueLimit: 0,
        timezone: 'Z'
    };
};

declare global {
    var mysqlPool: MySql2Database | undefined;
}

let mysqlPool: MySql2Database;

function createMysqlPool() {
    if (!mysqlPool) {
        const config = getMysqlConfig();
        const poolConnection = mysql.createPool(config);
        mysqlPool = drizzle({ client: poolConnection });
        mysqlLogger.info(`MySQL pool created ${config.host}:${config.port}`);
    }
    return mysqlPool;
}

if (!global.mysqlPool) {
    global.mysqlPool = createMysqlPool();
}

mysqlPool = global.mysqlPool;

export default mysqlPool;
