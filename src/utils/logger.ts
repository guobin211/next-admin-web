import pino from 'pino';
import pretty from 'pino-pretty';

const isDev = process.env.NODE_ENV !== 'production';

const stream = isDev
    ? pretty({
          colorize: true,
          translateTime: 'SYS:standard',
          ignore: 'pid,hostname',
          singleLine: false
      })
    : undefined;

export const logger = pino(
    {
        level: process.env.LOG_LEVEL || (isDev ? 'debug' : 'info'),
        formatters: {
            level: (label) => ({ level: label })
        },
        timestamp: pino.stdTimeFunctions.isoTime,
        base: {
            env: process.env.NODE_ENV || 'development'
        }
    },
    stream
);

export const createChildLogger = (name: string) => {
    return logger.child({ name });
};
