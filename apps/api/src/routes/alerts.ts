import { FastifyInstance } from 'fastify';

export async function alertRoutes(app: FastifyInstance) {
  app.get('/alerts', async () => {
    return { message: 'list alerts' };
  });

  app.post('/alerts', async () => {
    return { message: 'create alert' };
  });

  app.delete('/alerts/:id', async (req) => {
    const { id } = req.params as { id: string };
    return { id, message: 'delete alert' };
  });
}
