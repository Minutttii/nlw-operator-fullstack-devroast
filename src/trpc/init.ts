import { initTRPC, TRPCError } from "@trpc/server";
import { cache } from "react";
import { headers } from "next/headers";

// Simple in-memory rate limit store
const rateLimitStore = new Map<string, { count: number; lastReset: number }>();

export const createTRPCContext = cache(async () => {
  const headersList = await headers();
  // Get IP for rate limiting (fallback to local if not present)
  const ip = headersList.get("x-forwarded-for") || "127.0.0.1";
  
  return {
    ip,
  };
});

const t = initTRPC.context<typeof createTRPCContext>().create();

// Middleware: Basic Rate Limiter
const rateLimit = t.middleware(({ ctx, next }) => {
  const now = Date.now();
  const windowMs = 60 * 1000; // 1 minute window
  const limit = 30; // 30 requests per minute

  const userRecord = rateLimitStore.get(ctx.ip) || { count: 0, lastReset: now };

  if (now - userRecord.lastReset > windowMs) {
    userRecord.count = 0;
    userRecord.lastReset = now;
  }

  userRecord.count++;
  rateLimitStore.set(ctx.ip, userRecord);

  if (userRecord.count > limit) {
    throw new TRPCError({
      code: "TOO_MANY_REQUESTS",
      message: "Take a breath. You are sending too many requests.",
    });
  }

  return next();
});

export const router = t.router;
export const publicProcedure = t.procedure;
export const rateLimitedProcedure = t.procedure.use(rateLimit);
export const createCallerFactory = t.createCallerFactory;
