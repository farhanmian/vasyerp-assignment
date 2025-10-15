import { openDB } from "idb";

const DB_NAME = "vendor-onboarding-db";
const STORE = "vendor-files";

async function db() {
  return openDB(DB_NAME, 1, {
    upgrade(d) {
      if (!d.objectStoreNames.contains(STORE)) {
        d.createObjectStore(STORE);
      }
    },
  });
}

export async function idbPutBlob(key: string, blob: Blob) {
  const d = await db();
  await d.put(STORE, blob, key);
}

export async function idbGetBlob(key: string): Promise<Blob | undefined> {
  const d = await db();
  return (await d.get(STORE, key)) as Blob | undefined;
}

export async function idbDelete(key: string) {
  const d = await db();
  await d.delete(STORE, key);
}
