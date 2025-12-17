import mongoose, { ConnectOptions } from 'mongoose';
import { createChildLogger } from '../../utils/logger';

const logger = createChildLogger('database/mongodb');

const getMongoUrl = () => {
    const { MONGODB_HOST, MONGODB_PORT, MONGODB_USER, MONGODB_PASSWORD } = process.env;
    if (MONGODB_USER && MONGODB_PASSWORD) {
        return `mongodb://${MONGODB_USER}:${MONGODB_PASSWORD}@${MONGODB_HOST}:${MONGODB_PORT}`;
    }
    return `mongodb://${MONGODB_HOST}:${MONGODB_PORT}`;
};

const mongoOptions: ConnectOptions = {
    maxPoolSize: parseInt(process.env.MONGODB_POOL_MAX || '10'),
    connectTimeoutMS: parseInt(process.env.MONGODB_CONNECT_TIMEOUT || '10000'),
    serverSelectionTimeoutMS: parseInt(process.env.MONGODB_SERVER_TIMEOUT || '5000')
};

declare global {
    var mongoClient: mongoose.Connection | undefined;
}

let mongoClient: mongoose.Connection | undefined;

async function connectMongo() {
    const url = getMongoUrl();
    logger.info({ url }, 'MongoDB connection url');
    if (!mongoClient) {
        let retries = 0;
        const maxRetries = 1;

        while (retries <= maxRetries) {
            try {
                await mongoose.connect(url, mongoOptions);
                mongoClient = mongoose.connection;
                logger.info('MongoDB connected successfully');
                break;
            } catch (error) {
                retries++;
                if (retries > maxRetries) {
                    logger.error({ error, retries }, 'MongoDB connection failed after retries');
                    throw error;
                }
                logger.warn({ error, retries }, 'MongoDB connection failed, retrying...');
                await new Promise((resolve) => setTimeout(resolve, 1000));
            }
        }
    }
    return mongoose.connection;
}

if (!global.mongoClient) {
    global.mongoClient = await connectMongo();
}

mongoClient = global.mongoClient;

export default mongoClient;
