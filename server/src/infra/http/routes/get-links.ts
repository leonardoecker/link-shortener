import { getLinks } from "@/app/functions/get-links";
import { unwrapEither } from "@/shared/either";
import type { FastifyPluginAsyncZod } from "fastify-type-provider-zod";
import z from "zod";

export const getLinksRoute: FastifyPluginAsyncZod = async (server) => {
  server.get(
    "/links",
    {
      schema: {
        summary: "Get links",
        tags: ["links"],
        response: {
          200: {
            description: "Get links",
            content: {
              "application/json": {
                schema: z.object({
                  links: z.array(
                    z.object({
                      id: z.uuidv7().meta({
                        description: "ID do link",
                        example: "019758d7-c6d1-7d2d-9cb5-9aaf9b0c4a9b",
                      }),

                      originalUrl: z.string().meta({
                        description: "URL original",
                        example: "https://google.com",
                      }),

                      shortUrl: z.string().meta({
                        description: "Slug do link",
                        example: "google",
                      }),

                      accessCount: z.number().meta({
                        description: "Quantidade de acessos",
                        example: 152,
                      }),

                      createdAt: z.string().meta({
                        description: "Data de criação",
                        example: "2026-06-04T17:30:00.000Z",
                      }),
                    }),
                  ),
                }),
                example: {
                  links: [
                    {
                      id: "019758d7-c6d1-7d2d-9cb5-9aaf9b0c4a9b",
                      originalUrl: "https://google.com",
                      shortUrl: "google",
                      accessCount: 152,
                      createdAt: "2026-06-04T17:30:00.000Z",
                    },
                  ],
                },
              },
            },
          },
        },
      },
    },
    async (_, reply) => {
      const result = await getLinks();

      const { links } = unwrapEither(result);

      return reply.status(200).send({ links });
    },
  );
};
