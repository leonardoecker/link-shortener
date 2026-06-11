import type { FastifyPluginAsync } from "fastify";

import { createLinkRoute } from "./create-link";
import { deleteLinkRoute } from "./delete-link";
import { getLinksRoute } from "./get-links";
import { exportLinksRoute } from "./export-links";
import { updateAccessCountRoute } from "./update-access-count";
import { getOriginalUrlRoute } from "./get-original-url";

export const routes: FastifyPluginAsync = async (server) => {
  await server.register(createLinkRoute);
  await server.register(deleteLinkRoute);
  await server.register(getLinksRoute);
  await server.register(exportLinksRoute);
  await server.register(getOriginalUrlRoute);
  await server.register(updateAccessCountRoute);
};
