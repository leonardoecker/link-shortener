import { api } from "../lib/axios";

interface CreateLinkBody {
  shortUrl: string;
  originalUrl: string;
}

interface CreateLinkResponse {
  id: string;
}

export async function createLink(
  body: CreateLinkBody,
): Promise<CreateLinkResponse> {
  const { data } = await api.post<CreateLinkResponse>("/links", {
    ...body,
  });

  return data;
}
