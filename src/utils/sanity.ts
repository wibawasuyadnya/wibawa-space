import { createClient, SanityClient } from "@sanity/client";

const client: SanityClient = createClient({
  projectId: process.env.NEXT_PUBLIC_SANITY_PROJECT_ID,
  dataset: process.env.NEXT_PUBLIC_SANITY_DATASET,
  apiVersion: "2022-03-02",
  useCdn: process.env.NODE_ENV === "production",
});

export const getClient = (): SanityClient => client;
