import { FastifyInstance } from 'fastify';

export function setupPriceStream(app: FastifyInstance) {
  app.get('/ws/price', { websocket: true }, (socket) => {
    socket.on('message', (data) => {
      socket.send(JSON.stringify({ type: 'pong', data: data.toString() }));
    });
  });
}
