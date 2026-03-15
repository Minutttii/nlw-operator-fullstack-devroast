import { db } from "@/db";
import { roasts, snippets } from "@/db/schema";
import { count, sql } from "drizzle-orm";
import { rateLimitedProcedure, router } from "../init";

export const metricsRouter = router({
  getPublicStats: rateLimitedProcedure.query(async () => {
    // Busca métricas reais do banco de dados
    const [stats] = await db
      .select({
        totalRoasted: count(snippets.id),
        avgScore: sql<number>`avg(${roasts.score})`,
      })
      .from(snippets)
      .leftJoin(roasts, sql`${snippets.id} = ${roasts.snippetId}`);

    return {
      totalRoasted: stats?.totalRoasted ?? 0,
      avgScore: Number(stats?.avgScore ?? 0).toFixed(1),
    };
  }),
});
