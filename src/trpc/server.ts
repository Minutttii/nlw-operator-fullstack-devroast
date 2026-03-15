import "server-only";

import { createCallerFactory } from "./init";
import { appRouter } from "./_app";
import { createTRPCContext } from "./init";

/**
 * tRPC Server-side Caller
 * Use this to call tRPC procedures directly in Server Components.
 * This bypasses the network layer and calls the database directly.
 */
const createCaller = createCallerFactory(appRouter);

export const trpc = createCaller(async () => {
  return await createTRPCContext();
});
