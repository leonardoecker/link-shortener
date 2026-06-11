import { makeLeft, makeRight, type Either } from "@/shared/either";
import { db } from "@/infra/db";
import z from "zod";
import { linksTable } from "@/infra/db/schemas/schema";
import { eq, sql } from "drizzle-orm";
import { InternalServerError } from "../errors/internal-server-error";
import { NotFoundLink } from "../errors/not-found-link";

const updateAccessCountSchema = z.object({
  shortUrl: z.string(),
});

type UpdateAccessCountResponse = {
  accessCount: number;
};

type UpdateAccessCountRequest = z.input<typeof updateAccessCountSchema>;

export async function updateAccessCount(
  request: UpdateAccessCountRequest,
): Promise<Either<NotFoundLink, UpdateAccessCountResponse>> {
  const data = updateAccessCountSchema.parse(request);

  const [updated] = await db
    .update(linksTable)
    .set({
      accessCount: sql`${linksTable.accessCount} + 1`,
    })
    .where(eq(linksTable.shortUrl, data.shortUrl))
    .returning({
      accessCount: linksTable.accessCount,
    });

  if (!updated) {
    return makeLeft(new NotFoundLink());
  }

  return makeRight({ accessCount: updated.accessCount });
}
