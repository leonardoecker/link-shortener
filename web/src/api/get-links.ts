import { api } from "../lib/axios";

interface Link {
  id: string;
  originalUrl: string;
  shortUrl: string;
  accessCount: number;
  createdAt: string;
}

interface GetLinksResponse {
  links: Link[];
}

export async function getLinks(): Promise<GetLinksResponse> {
  const { data } = await api.get<GetLinksResponse>("/links");
  return data;
}
