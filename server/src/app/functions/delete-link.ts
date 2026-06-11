import { makeLeft, makeRight, type Either } from "@/shared/either";
import { db } from "@/infra/db";
import z from "zod";
import { linksTable } from "@/infra/db/schemas/schema";
import { eq } from "drizzle-orm";
import { NotFoundLink } from "../errors/not-found-link";

const deleteLinkSchema = z.object({
  id: z.uuidv7(),
});

type DeleteLinkRequest = z.input<typeof deleteLinkSchema>;

export async function deleteLink(
  request: DeleteLinkRequest,
): Promise<Either<NotFoundLink, {}>> {
  const data = deleteLinkSchema.parse(request);

  const [deletedLink] = await db
    .delete(linksTable)
    .where(eq(linksTable.id, data.id))
    .returning({
      id: linksTable.id,
    });

  if (!deletedLink) {
    return makeLeft(new NotFoundLink());
  }

  return makeRight({});
}
