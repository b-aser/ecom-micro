import Fastify from "fastify";

const fastify = Fastify();

const start = async () => {
  try {
    await fastify.listen({ port: 4002 });
    console.log('Order Service is running on http://localhost:4002');
  } catch (err) {
    fastify.log.error(err);
    process.exit(1);
  }
};
start();
