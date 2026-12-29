import { Request, Response, NextFunction } from 'express';
import { RateLimiterRedis } from 'rate-limiter-flexible';
import Redis from 'ioredis';
import cacheConfig from '@config/cache';
import AppError from '@shared/errors/AppError';

const redisClient = new Redis(cacheConfig.config.redis);

const limiter = new RateLimiterRedis({
  keyPrefix: 'rateLimt',
  points: 5,
  duration: 1,
  storeClient: redisClient,
});

const rateLimiter = async (
  request: Request,
  response: Response,
  next: NextFunction,
): Promise<void> => {
  try {
    await limiter.consume(String(request.ip));
    return next();
  } catch {
    throw new AppError('Too many request', 429);
  }
};

export default rateLimiter;
