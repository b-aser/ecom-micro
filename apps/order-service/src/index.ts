import Fastify from "fastify";

const fastify = Fastify();

fastify.get("/health-status", (request,reply) => {
  return reply.status(200).send({
    status : "OK",
    uptime: process.uptime(),
    timestamp: Date.now(),
    message: "Order Service is running"
  })
})

const start = async () => {
  try {
    await fastify.listen({ port: 8002 });
    console.log('Order Service is running on http://localhost:8002');
  } catch (err) {
    fastify.log.error(err);
    process.exit(1);
  }
};
start();
