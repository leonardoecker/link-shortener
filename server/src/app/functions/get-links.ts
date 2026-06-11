import { makeRight, type Either } from "@/shared/either";
import { db } from "@/infra/db";
import { linksTable } from "@/infra/db/schemas/schema";
import { desc } from "drizzle-orm";

type GetLinksResponse = {
  links: {
    id: string;
    originalUrl: string;
    shortUrl: string;
    createdAt: string;
    accessCount: number;
  }[];
};

export async function getLinks(): Promise<Either<never, GetLinksResponse>> {
  const links = await db
    .select()
    .from(linksTable)
    .orderBy(desc(linksTable.createdAt));

  return makeRight({
    links: links.map((link) => ({
      ...link,
      createdAt: link.createdAt.toISOString(),
    })),
  });
}
