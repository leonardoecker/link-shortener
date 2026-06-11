import { makeLeft, makeRight, type Either } from "@/shared/either";
import { db } from "@/infra/db";
import z from "zod";
import { linksTable } from "@/infra/db/schemas/schema";
import { eq } from "drizzle-orm";
import { ExistsShortUrl } from "../errors/exists-short-url";
import { InternalServerError } from "../errors/internal-server-error";

const createLinkSchema = z.object({
  originalUrl: z.url().refine(
    (url) => {
      const parsed = new URL(url);
      return ["http:", "https:"].includes(parsed.protocol);
    },
    {
      message: "A URL deve utilizar HTTP ou HTTPS",
    },
  ),
  shortUrl: z
    .string()
    .trim()
    .min(3, "A URL encurtada deve ter no mínimo 3 caracteres")
    .max(30, "A URL encurtada deve ter no máximo 30 caracteres")
    .regex(
      /^[a-zA-Z0-9_-]+$/,
      "A URL encurtada pode conter apenas letras, números, _ e -",
    ),
});

type CreateLinkRequest = z.input<typeof createLinkSchema>;

type CreateLinkResponse = {
  id: string;
};

export async function createLink(
  request: CreateLinkRequest,
): Promise<Either<ExistsShortUrl | InternalServerError, CreateLinkResponse>> {
  const data = createLinkSchema.parse(request);

  const [existingLink] = await db
    .select({
      id: linksTable.id,
    })
    .from(linksTable)
    .where(eq(linksTable.shortUrl, data.shortUrl));

  if (existingLink) {
    return makeLeft(new ExistsShortUrl());
  }

  const [inserted] = await db
    .insert(linksTable)
    .values({
      originalUrl: data.originalUrl,
      shortUrl: data.shortUrl,
    })
    .returning({
      id: linksTable.id,
    });

  if (!inserted) {
    return makeLeft(new InternalServerError());
  }

  return makeRight({ id: inserted.id });
}
