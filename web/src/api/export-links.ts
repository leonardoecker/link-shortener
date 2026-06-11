import { api } from "../lib/axios";

interface ExportLinksResponse {
  reportUrl: string;
}

export async function exportLinks(): Promise<ExportLinksResponse> {
  const { data } = await api.post<ExportLinksResponse>("/links/export", {});

  return data;
}
