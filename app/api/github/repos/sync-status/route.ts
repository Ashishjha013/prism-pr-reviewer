import { getServerSession } from "@/features/auth/actions";
import { getUserInstallationId } from "@/features/github/server/installation";
import { getInstallationRepoSyncStatuses } from "@/features/repo-sync/server/repo-sync";
import { NextResponse } from "next/server";

export async function GET() {
  const session = await getServerSession();

  if (!session) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const installationId = await getUserInstallationId(session.user.id);

  if (!installationId) {
    return NextResponse.json(
      { error: "GitHub App not connected" },
      { status: 400 },
    );
  }

  const statuses = await getInstallationRepoSyncStatuses(installationId);

  return NextResponse.json(
    { statuses },
    { headers: { "Cache-Control": "no-store" } },
  );
}
