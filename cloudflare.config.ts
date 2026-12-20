import { bindings, defineConfig, defineWorker } from "cf/config";
import { createWorkersResponseStoreServiceBindingConfig } from "@vinext/cloudflare/cache/config";

const responseStore = await createWorkersResponseStoreServiceBindingConfig({
  worker: {
    name: "bitworks-response-store",
    compatibilityDate: "2026-12-20",
  },
  bucket: "bitworks-response-store-cache-bodies",
});

export const responseStoreServiceBinding = responseStore.serviceBindingWorker;

export default defineConfig({
  accountId: "9365cdc19a1fbb7e268a8e5a7b76d505",
  worker: defineWorker({
    ...responseStore.applicationWorker,
    name: "bitworks",
    entrypoint: "vinext/server/fetch-handler",
    compatibilityDate: "2026-12-20",
    domains: ["bitworkske.com", "www.bitworkske.com"],
    observability: {
      enabled: true,
      traces: {
        enabled: true,
      },
    },
    assets: {
      htmlHandling: "none",
      notFoundHandling: "none",
      runWorkerFirst: ["/*", "!/_next/static/*", "!/*/_next/static/*"],
    },
    env: {
      ...responseStore.applicationWorker.env,
      ASSETS: bindings.assets(),
      IMAGES: bindings.images(),
      DB: bindings.d1({
        name: "bitworks-db",
        id: "704c5f79-963e-45b2-a840-2d336abe650e",
      }),
      ASSETS_BUCKET: bindings.r2({
        name: "bitworks-assets",
      }),
    },
  }),
});
