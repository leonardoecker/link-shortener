import "dotenv/config";
import Fastify from "fastify";
import cors from "@fastify/cors";
import scalarUI from "@scalar/fastify-api-reference";
import { env } from "./infra/config/env.ts";
import FastifySwagger from "@fastify/swagger";
import { routes } from "./infra/http/routes/index.ts";
import {
  hasZodFastifySchemaValidationErrors,
  serializerCompiler,
  validatorCompiler,
} from "fastify-type-provider-zod";

const server = Fastify({
  logger: true,
});

server.setValidatorCompiler(validatorCompiler);
server.setSerializerCompiler(serializerCompiler);

server.setErrorHandler((error, request, reply) => {
  if (hasZodFastifySchemaValidationErrors(error)) {
    return reply.status(400).send({
      message: "Validation error",
      issues: error.validation,
    });
  }

  request.log.error({ err: error }, "Unhandled server error");

  return reply.status(500).send({ message: "Internal server error" });
});

server.register(cors, {
  origin: [env.FRONTEND_URL],
  methods: ["GET", "POST", "PATCH", "PUT", "DELETE"],
});

server.register(FastifySwagger, {
  openapi: {
    info: {
      title: "Link Shortener",
      version: "1.0.0",
    },
  },
});

server.get("/health", async () => {
  return { status: "ok", timestamp: new Date() };
});

server.get("/openapi.json", () => server.swagger());
server.register(scalarUI, {
  routePrefix: "/docs",
  configuration: {
    title: "Our API Reference",
    url: "/openapi.json",
    layout: "modern",
  },
});

await server.register(routes);

const start = async () => {
  try {
    await server.listen({ port: env.PORT, host: "0.0.0.0" });
  } catch (err) {
    server.log.error(err);
    process.exit(1);
  }
};

start();
