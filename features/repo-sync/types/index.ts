export type RepoFile = {
  filePath: string;
  content: string;
};

export type RepoSyncStatus = "pending" | "syncing" | "synced" | "failed";

export type RepoSyncStatusInfo = {
  status: RepoSyncStatus;
  updatedAt: string;
  syncedAt: string | null;
  chunkCount: number;
};

export type RepoSyncStatusesResponse = {
  statuses: Record<string, RepoSyncStatusInfo>;
};
