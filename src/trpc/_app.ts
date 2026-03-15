import { metricsRouter } from "./routers/metrics";
import { router } from "./init";

export const appRouter = router({
  metrics: metricsRouter,
});

export type AppRouter = typeof appRouter;
