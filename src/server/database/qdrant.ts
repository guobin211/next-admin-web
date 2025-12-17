import { QdrantClient } from '@qdrant/js-client-rest';
import { logger } from '@/utils/logger';

const qdrantLogger = logger.child({ module: 'database/qdrant' });

const getQdrantUrl = () => {
    const { QDRANT_HOST, QDRANT_PORT, QDRANT_USE_HTTPS } = process.env;
    const protocol = QDRANT_USE_HTTPS === 'true' ? 'https' : 'http';
    const host = QDRANT_HOST || 'localhost';
    const port = QDRANT_PORT || '6333';
    return `${protocol}://${host}:${port}`;
};

declare global {
    var qdrantClient: QdrantClient | undefined;
}

let qdrantClient: QdrantClient;

function createQdrantClient() {
    if (!qdrantClient) {
        qdrantClient = new QdrantClient({
            url: getQdrantUrl(),
            apiKey: process.env.QDRANT_API_KEY || undefined
        });
        qdrantLogger.info({ url: getQdrantUrl() }, 'Qdrant client created');
    }
    return qdrantClient;
}

if (!global.qdrantClient) {
    global.qdrantClient = createQdrantClient();
}

qdrantClient = global.qdrantClient;

export async function testQdrantConnection() {
    try {
        const collections = await qdrantClient.getCollections();
        qdrantLogger.info({ collections: collections.collections.length }, 'Qdrant connection successful');
        return true;
    } catch (error) {
        qdrantLogger.error({ error }, 'Qdrant connection error');
        return false;
    }
}

export default qdrantClient;
