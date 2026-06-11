import { getOriginalUrl } from "@/app/functions/get-original-url";
import { isRight, unwrapEither } from "@/shared/either";
import type { FastifyPluginAsyncZod } from "fastify-type-provider-zod";
import z from "zod";

export const getOriginalUrlRoute: FastifyPluginAsyncZod = async (server) => {
  server.get(
    "/links/:shortUrl",
    {
      schema: {
        summary: "Get original url",
        tags: ["links"],
        params: z.object({
          shortUrl: z.string(),
        }),
        response: {
          200: {
            description: "Get original Url",
            content: {
              "application/json": {
                schema: z.object({
                  originalUrl: z.string(),
                }),
                example: {
                  originalUrl: "https://google.com",
                },
              },
            },
          },
          404: z.object({
            message: z.string(),
          }),
        },
      },
    },
    async (request, reply) => {
      const { shortUrl } = request.params;

      const result = await getOriginalUrl({
        shortUrl,
      });

      if (isRight(result)) {
        return reply
          .status(200)
          .send({ originalUrl: result.right.originalUrl });
      }

      const error = unwrapEither(result);

      switch (error.constructor.name) {
        case "NotFoundLink":
          return reply.status(404).send({ message: error.message });
      }
    },
  );
};
