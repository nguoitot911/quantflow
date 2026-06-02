import Fastify from 'fastify';
import cors from '@fastify/cors';
import { config } from 'dotenv';

config();

const server = Fastify({ logger: true });

async function start() {
  await server.register(cors, { origin: '*' });

  server.get('/health', async () => ({ status: 'ok', timestamp: new Date().toISOString() }));

  try {
    await server.listen({ port: Number(process.env.PORT) || 3000, host: '0.0.0.0' });
  } catch (err) {
    server.log.error(err);
    process.exit(1);
  }
}

start();
