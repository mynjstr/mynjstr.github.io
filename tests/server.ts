import { preview } from 'astro';

export default async function setup() {
  const server = await preview({ server: { host: '127.0.0.1', port: 4387 } });
  if (server.port !== 4387) {
    await server.stop();
    throw new Error('Port 4387 is busy. Close the other preview before running the tests.');
  }
  return () => server.stop();
}
