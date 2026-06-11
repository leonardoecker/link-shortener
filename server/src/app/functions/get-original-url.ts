import { makeLeft, makeRight, type Either } from "@/shared/either";
import { db } from "@/infra/db";
import z from "zod";
import { linksTable } from "@/infra/db/schemas/schema";
import { eq } from "drizzle-orm";
import { NotFoundLink } from "../errors/not-found-link";

const getOriginalUrlSchema = z.object({
  shortUrl: z.string(),
});

type GetOriginalUrlRequest = z.input<typeof getOriginalUrlSchema>;

type GetOriginalUrlResponse = {
  originalUrl: string;
};

export async function getOriginalUrl(
  request: GetOriginalUrlRequest,
): Promise<Either<NotFoundLink, GetOriginalUrlResponse>> {
  const data = getOriginalUrlSchema.parse(request);
  const [targetLink] = await db
    .select({
      originalUrl: linksTable.originalUrl,
    })
    .from(linksTable)
    .where(eq(linksTable.shortUrl, data.shortUrl));

  if (!targetLink) {
    return makeLeft(new NotFoundLink());
  }

  return makeRight({
    originalUrl: targetLink.originalUrl,
  });
}
