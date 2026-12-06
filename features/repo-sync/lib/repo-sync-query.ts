import { queryOptions } from "@tanstack/react-query";
import type { RepoSyncStatusesResponse } from "../types";

export const repoSyncStatusKeys = {
  all: ["repo-sync", "statuses"] as const,
};

export const repoSyncStatusesQuery = queryOptions({
  queryKey: repoSyncStatusKeys.all,
  queryFn: async (): Promise<RepoSyncStatusesResponse> => {
    const response = await fetch("/api/github/repos/sync-status", {
      cache: "no-store",
    });

    if (!response.ok) {
      throw new Error("Failed to load repository sync statuses");
    }

    return response.json();
  },
  refetchInterval: (query) => {
    const statuses = query.state.data?.statuses ?? {};
    const hasActiveSync = Object.values(statuses).some(
      ({ status }) => status === "pending" || status === "syncing",
    );

    return hasActiveSync ? 2_000 : false;
  },
});
