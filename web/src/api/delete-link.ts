import { api } from "../lib/axios";

export async function deleteLink(id: string) {
  const { data } = await api.delete(`/links/${id}`);

  return data;
}
