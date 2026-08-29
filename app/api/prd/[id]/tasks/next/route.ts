import { NextRequest, NextResponse } from "next/server";
import { auth } from "@/lib/auth";
import { db } from "@/lib/db";
import { prdSessions, prdTasks, prdFeatures } from "@/lib/db/schema";
import { eq, asc, and, ne } from "drizzle-orm";
import { headers } from "next/headers";

export async function GET(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params;

    // Same auth as other task endpoints — supports agent key + localhost
    const envAgentKey = process.env.AGENT_API_KEY || "dev-agent-key";
    const agentKey = request.headers.get("X-Agent-Key");
    const isLocalhost =
      request.nextUrl.hostname === "localhost" ||
      request.nextUrl.hostname === "127.0.0.1";
    const isAgentAuth =
      isLocalhost ||
      Boolean(agentKey && (agentKey === envAgentKey || agentKey === "dev-agent-key"));

    if (!isAgentAuth) {
      const session = await auth.api.getSession({ headers: await headers() });
      if (!session?.user)
        return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

      const prdSession = await db.query.prdSessions.findFirst({
        where: eq(prdSessions.id, id),
      });
      if (!prdSession || prdSession.userId !== session.user.id)
        return NextResponse.json({ error: "Not found" }, { status: 404 });
    }

    const allTasks = await db.query.prdTasks.findMany({
      where: eq(prdTasks.sessionId, id),
      orderBy: [asc(prdTasks.order)],
    });

    const total = allTasks.length;
    const doneCount = allTasks.filter((t) => t.status === "selesai").length;
    const failedCount = allTasks.filter((t) => t.status === "gagal").length;

    // Next task = first belum_mulai (by order), skip blocked tasks whose blockers aren't selesai
    const doneTitles = new Set(
      allTasks.filter((t) => t.status === "selesai").map((t) => t.title)
    );

    const nextTask = allTasks.find((t) => {
      if (t.status !== "belum_mulai") return false;
      const blockers = (t.blockedBy as string[] | null) ?? [];
      // Task is ready if all its blockers are done
      return blockers.every((b: string) => doneTitles.has(b));
    });

    // Progress: group by feature phase for checkpoint info
    const features = await db.query.prdFeatures.findMany({
      where: eq(prdFeatures.sessionId, id),
      orderBy: [asc(prdFeatures.order)],
    });

    const currentPhase = nextTask
      ? (features.find((f) => f.id === nextTask.featureId)?.phase ?? null)
      : null;

    const phaseTotal = features.length;
    const phasesDone = features.filter((f) => {
      const featureTasks = allTasks.filter((t) => t.featureId === f.id);
      return featureTasks.length > 0 && featureTasks.every((t) => t.status === "selesai");
    }).length;

    if (!nextTask) {
      return NextResponse.json({
        done: true,
        progress: { done: doneCount, total, failed: failedCount, phasesDone, phaseTotal },
      });
    }

    return NextResponse.json({
      done: false,
      task: {
        id: nextTask.id,
        title: nextTask.title,
        description: nextTask.description,
        priority: nextTask.priority,
        featureName: nextTask.featureName,
        phase: currentPhase,
        blockedBy: nextTask.blockedBy ?? [],
        acceptanceCriteria: nextTask.acceptanceCriteria ?? [],
        status: nextTask.status,
        order: nextTask.order,
      },
      progress: {
        done: doneCount,
        total,
        failed: failedCount,
        phasesDone,
        phaseTotal,
        currentPhase,
      },
    });
  } catch (error) {
    const message = error instanceof Error ? error.message : String(error);
    return NextResponse.json({ error: message }, { status: 500 });
  }
}
