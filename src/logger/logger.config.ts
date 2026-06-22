import { utilities as nestWinstonUtilities, WinstonModuleOptions } from 'nest-winston';
import * as winston from 'winston';

const { combine, timestamp, json, errors } = winston.format;

const isDev = process.env.NODE_ENV !== 'production';

export const winstonConfig: WinstonModuleOptions = {
  level: isDev ? 'debug' : 'info',
  format: combine(
    errors({ stack: true }),
    timestamp({ format: 'YYYY-MM-DD HH:mm:ss' }),
    isDev
      ? nestWinstonUtilities.format.nestLike('App', {
          prettyPrint: true,
          colors: true,
        })
      : json(),
  ),
  transports: [
    new winston.transports.Console(),

    // In production, also write to files
    ...(!isDev
      ? [
          new winston.transports.File({
            filename: 'logs/error.log',
            level: 'error',
          }),
          new winston.transports.File({
            filename: 'logs/combined.log',
          }),
        ]
      : []),
  ],
};
