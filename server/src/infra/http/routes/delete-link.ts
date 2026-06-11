import { deleteLink } from "@/app/functions/delete-link";
import { isRight, unwrapEither } from "@/shared/either";
import type { FastifyPluginAsyncZod } from "fastify-type-provider-zod";
import z from "zod";

export const deleteLinkRoute: FastifyPluginAsyncZod = async (server) => {
  server.delete(
    "/links/:id",
    {
      schema: {
        summary: "Delete link",
        tags: ["links"],
        params: z.object({
          id: z.uuidv7(),
        }),
        response: {
          204: z.null(),
          404: z.object({
            message: z.string(),
          }),
        },
      },
    },
    async (request, reply) => {
      const { id } = request.params;

      const result = await deleteLink({
        id,
      });

      if (isRight(result)) {
        return reply.code(204).send(null);
      }

      const error = unwrapEither(result);

      switch (error.constructor.name) {
        case "NotFoundLink":
          return reply.status(404).send({ message: error.message });
      }
    },
  );
};
