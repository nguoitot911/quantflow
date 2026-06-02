import { FastifyInstance } from 'fastify';

export async function authRoutes(app: FastifyInstance) {
  app.post('/auth/login', async () => {
    return { message: 'login endpoint' };
  });

  app.post('/auth/register', async () => {
    return { message: 'register endpoint' };
  });
}
