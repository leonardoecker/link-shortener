import { api } from "../lib/axios";

export async function getOriginalUrl(
  shortUrl: string,
): Promise<{ originalUrl: string }> {
  const { data } = await api.get<{ originalUrl: string }>(`/links/${shortUrl}`);

  return data;
}
