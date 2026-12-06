"use client";

import { useEffect, useRef } from "react";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { syncRepoCodebase } from "../actions/repo-sync";
import { Button } from "@/components/ui/button";
import type {
  RepoSyncStatus,
  RepoSyncStatusInfo,
  RepoSyncStatusesResponse,
} from "../types";
import { toast } from "sonner";
import { SpinnerGapIcon } from "@phosphor-icons/react";
import { repoSyncStatusKeys } from "../lib/repo-sync-query";

type SyncRepoButtonProps = {
  repoFullName: string;
  branch: string;
  syncStatus: RepoSyncStatus | null;
  syncInfo: RepoSyncStatusInfo | null;
};

function isSyncing(status: RepoSyncStatus | null, mutationPending: boolean) {
  return mutationPending || status === "pending" || status === "syncing";
}

function getButtonLabel(status: RepoSyncStatus | null, mutationPending: boolean) {
  if (mutationPending) {
    return "Starting…";
  }

  if (status === "syncing") {
    return "Syncing…";
  }

  if (status === "pending") {
    return "Queued…";
  }

  if (status === "synced") {
    return "Re-sync";
  }

  if (status === "failed") {
    return "Retry";
  }

  return "Sync";
}

const SyncRepoButton = ({
  repoFullName,
  branch,
  syncStatus,
  syncInfo,
}: SyncRepoButtonProps) => {
  const queryClient = useQueryClient();
  const toastId = useRef<string | number | null>(null);
  const requestedAt = useRef<string | null>(null);

  const syncRepo = useMutation({
    mutationFn: () => syncRepoCodebase(repoFullName, branch),
    onMutate: () => {
      requestedAt.current = null;
      toastId.current = toast.loading("Repository sync started", {
        description: `Indexing ${repoFullName}.`,
      });

      queryClient.setQueryData<RepoSyncStatusesResponse>(
        repoSyncStatusKeys.all,
        (current) => {
          const previous = current?.statuses[repoFullName];

          return {
            statuses: {
              ...current?.statuses,
              [repoFullName]: {
                status: "pending",
                updatedAt: new Date().toISOString(),
                syncedAt: previous?.syncedAt ?? null,
                chunkCount: previous?.chunkCount ?? 0,
              },
            },
          };
        },
      );
    },
    onSuccess: async (queuedAt) => {
      requestedAt.current = queuedAt;
      await queryClient.invalidateQueries({
        queryKey: repoSyncStatusKeys.all,
      });
    },
    onError: (error) => {
      requestedAt.current = null;
      toast.error("Could not start repository sync", {
        id: toastId.current ?? undefined,
        description: error.message,
      });
      toastId.current = null;
      void queryClient.invalidateQueries({
        queryKey: repoSyncStatusKeys.all,
      });
    },
  });

  useEffect(() => {
    const queuedAt = requestedAt.current;

    if (!queuedAt || syncRepo.isPending || !syncInfo) {
      return;
    }

    if (Date.parse(syncInfo.updatedAt) < Date.parse(queuedAt)) {
      return;
    }

    if (syncInfo.status === "pending" || syncInfo.status === "syncing") {
      return;
    }

    if (syncInfo.status === "synced") {
      toast.success("Repository sync complete", {
        id: toastId.current ?? undefined,
        description: `${repoFullName} is ready for PR reviews (${syncInfo.chunkCount.toLocaleString()} code chunks indexed).`,
      });
    } else {
      toast.error("Repository sync failed", {
        id: toastId.current ?? undefined,
        description: `Could not finish indexing ${repoFullName}. Check the sync run for details, then retry.`,
      });
    }

    requestedAt.current = null;
    toastId.current = null;
  }, [
    repoFullName,
    syncInfo,
    syncRepo.isPending,
  ]);

  const syncing = isSyncing(syncStatus, syncRepo.isPending);

  return (
    <Button
      size="sm"
      variant="outline"
      disabled={syncing}
      onClick={() => syncRepo.mutate()}
    >
      {syncing && <SpinnerGapIcon className="mr-1.5 size-3.5 animate-spin" />}
      {getButtonLabel(syncStatus, syncRepo.isPending)}
    </Button>
  );
};

export default SyncRepoButton;
