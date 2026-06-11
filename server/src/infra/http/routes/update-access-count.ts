import { updateAccessCount } from "@/app/functions/update-access-count";
import { isRight, unwrapEither } from "@/shared/either";
import type { FastifyPluginAsyncZod } from "fastify-type-provider-zod";
import z from "zod";

export const updateAccessCountRoute: FastifyPluginAsyncZod = async (server) => {
  server.patch(
    "/links/:shortUrl/access",
    {
      schema: {
        summary: "Updated access count",
        tags: ["links"],
        params: z.object({
          shortUrl: z.string(),
        }),
        response: {
          200: z.object({
            accessCount: z.number(),
          }),
          404: z.object({
            message: z.string(),
          }),
        },
      },
    },
    async (request, reply) => {
      const { shortUrl } = request.params;

      const result = await updateAccessCount({
        shortUrl,
      });

      if (isRight(result)) {
        return reply
          .status(200)
          .send({ accessCount: result.right.accessCount });
      }

      const error = unwrapEither(result);

      switch (error.constructor.name) {
        case "NotFoundLink":
          return reply.status(404).send({ message: error.message });
      }
    },
  );
};
