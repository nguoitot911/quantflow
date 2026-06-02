import { FastifyInstance } from 'fastify';

export async function marketRoutes(app: FastifyInstance) {
  app.get('/market/:symbol', async (req) => {
    const { symbol } = req.params as { symbol: string };
    return { symbol, message: 'market data endpoint' };
  });
}
