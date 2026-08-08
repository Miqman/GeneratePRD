import { NextRequest, NextResponse } from "next/server";
import { auth } from "@/lib/auth";
import { db } from "@/lib/db";
import { prdSessions, prdVersions, chatMessages } from "@/lib/db/schema";
import { eq, desc, and } from "drizzle-orm";
// ponytail: `and` masih dipakai di DELETE/PATCH di bawah
import { headers } from "next/headers";

// GET /api/prd/[id] — get a single session with all versions and chat
// Public PRDs are readable without auth; private PRDs require ownership.
export async function GET(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params;
    const authSession = await auth.api.getSession({ headers: await headers() });
    const userId = authSession?.user?.id ?? null;

    // Fetch session first to check isPublic
    const prdSession = await db.query.prdSessions.findFirst({
      where: eq(prdSessions.id, id),
      with: {
        versions: { orderBy: [desc(prdVersions.versionNumber)] },
        messages: { orderBy: [desc(chatMessages.createdAt)] },
      },
    });

    if (!prdSession) {
      return NextResponse.json({ error: "Sesi PRD tidak ditemukan" }, { status: 404 });
    }

    // Private PRD — must be owner
    if (!prdSession.isPublic && prdSession.userId !== userId) {
      if (!userId) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
      return NextResponse.json({ error: "Sesi PRD tidak ditemukan" }, { status: 404 });
    }

    // Expose ownership flag so client can conditionally render edit controls
    return NextResponse.json({
      session: prdSession,
      isOwner: prdSession.userId === userId,
    });
  } catch (error) {
    console.error("Get PRD session error:", error);
    return NextResponse.json({ error: "Gagal memuat sesi PRD" }, { status: 500 });
  }
}

// DELETE /api/prd/[id] — delete a session
export async function DELETE(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params;
    const session = await auth.api.getSession({
      headers: await headers(),
    });

    if (!session?.user) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    await db
      .delete(prdSessions)
      .where(
        and(eq(prdSessions.id, id), eq(prdSessions.userId, session.user.id))
      );

    return NextResponse.json({ success: true });
  } catch (error) {
    console.error("Delete PRD session error:", error);
    return NextResponse.json({ error: "Gagal menghapus sesi" }, { status: 500 });
  }
}

// PATCH /api/prd/[id] — update PRD version content OR toggle isPublic
export async function PATCH(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params;
    const session = await auth.api.getSession({
      headers: await headers(),
    });

    if (!session?.user) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const body = await request.json();
    const { content, versionId, isPublic } = body;

    // Toggle visibility
    if (typeof isPublic === "boolean") {
      await db
        .update(prdSessions)
        .set({ isPublic })
        .where(and(eq(prdSessions.id, id), eq(prdSessions.userId, session.user.id)));
      return NextResponse.json({ success: true, isPublic });
    }

    if (!content || typeof content !== "string") {
      return NextResponse.json({ error: "Konten PRD tidak boleh kosong" }, { status: 400 });
    }

    if (versionId) {
      await db
        .update(prdVersions)
        .set({ content })
        .where(eq(prdVersions.id, versionId));
    }

    return NextResponse.json({ success: true });
  } catch (error) {
    console.error("Update PRD content error:", error);
    return NextResponse.json({ error: "Gagal menyunting PRD" }, { status: 500 });
  }
}
