import { Worker } from 'bullmq';

const redisConfig = { connection: { host: 'localhost', port: 6379 } };

export const marketDataWorker = new Worker(
  'market-data',
  async (job) => {
    const { symbol } = job.data;
    return { symbol, fetched: true };
  },
  redisConfig,
);
