import { FastifyInstance } from 'fastify';

export async function portfolioRoutes(app: FastifyInstance) {
  app.get('/portfolio', async () => {
    return { message: 'get portfolio' };
  });

  app.post('/portfolio', async () => {
    return { message: 'create portfolio' };
  });
}
