import { api } from "../lib/axios";

interface UpdateAccessCountResponse {
  accessCount: number;
}

export async function updateAccessCount(
  shortUrl: string,
): Promise<UpdateAccessCountResponse> {
  const { data } = await api.patch<UpdateAccessCountResponse>(
    `/links/${shortUrl}/access`,
  );

  return data;
}
