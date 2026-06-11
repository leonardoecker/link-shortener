import { makeRight, type Either } from "@/shared/either";
import { db, pg } from "@/infra/db";
import { linksTable } from "@/infra/db/schemas/schema";
import { type Options, stringify } from "csv-stringify";
import { PassThrough, Transform } from "node:stream";
import { pipeline } from "node:stream/promises";
import { uploadFileToStorage } from "@/infra/storage/upload-file-to-storage";

type ExportLinksResponse = {
  reportUrl: string;
};

export async function exportLinks(): Promise<
  Either<never, ExportLinksResponse>
> {
  const { sql, params } = db.select().from(linksTable).toSQL();
  const cursor = pg.unsafe(sql, params as string[]).cursor(50);

  const options: Options = {
    delimiter: ",",
    header: true,
    columns: [
      { key: "id", header: "ID" },
      { key: "original_url", header: "URL original" },
      { key: "short_url", header: "URL encurtada" },
      { key: "access_count", header: "Numero de acessos" },
      { key: "created_at", header: "Data de criacao" },
    ],
  };

  const csv = stringify(options);

  const uploadToStorageStream = new PassThrough();

  const uploadToStorage = uploadFileToStorage({
    contentType: "text/csv",
    folder: "downloads",
    fileName: `${new Date().toISOString()}-links.csv`,
    contentStream: uploadToStorageStream,
  });

  const convertToCSVPipeline = pipeline(
    cursor,
    new Transform({
      objectMode: true,
      transform(chunks: unknown[], _encoding, callback) {
        for (const chunk of chunks as Array<Record<string, unknown>>) {
          const date = chunk.created_at;
          this.push({
            ...chunk,
            created_at:
              date instanceof Date
                ? date.toISOString().replace("T", " ").substring(0, 19)
                : date,
          });
        }
        callback();
      },
    }),
    csv,
    uploadToStorageStream,
  );

  const [{ url }] = await Promise.all([uploadToStorage, convertToCSVPipeline]);

  return makeRight({ reportUrl: url });
}
