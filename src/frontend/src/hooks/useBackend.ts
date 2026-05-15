import { createActor } from "@/backend";
import type {
  ChatMessage,
  ChatSession,
  PlatformStats,
  Report,
  UserProfile,
} from "@/backend";
import type { UserId } from "@/types";
import { useActor } from "@caffeineai/core-infrastructure";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";

// ─── Profile Hooks ──────────────────────────────────────────────────────────

export function useGetMyProfile() {
  const { actor, isFetching } = useActor(createActor);
  return useQuery<UserProfile | null>({
    queryKey: ["myProfile"],
    queryFn: async () => {
      if (!actor) return null;
      return actor.getMyProfile();
    },
    enabled: !!actor && !isFetching,
    staleTime: 30_000,
  });
}

export function useRegisterUser() {
  const { actor } = useActor(createActor);
  const qc = useQueryClient();
  return useMutation({
    mutationFn: async (args: {
      displayName: string;
      interests: string[];
      country: string;
    }) => {
      if (!actor) throw new Error("Actor not available");
      return actor.registerUser(args.displayName, args.interests, args.country);
    },
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ["myProfile"] });
    },
  });
}

export function useUpdateProfile() {
  const { actor } = useActor(createActor);
  const qc = useQueryClient();
  return useMutation({
    mutationFn: async (args: { displayName: string; interests: string[] }) => {
      if (!actor) throw new Error("Actor not available");
      return actor.updateProfile(args.displayName, args.interests);
    },
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ["myProfile"] });
    },
  });
}

// ─── Matchmaking Hooks ───────────────────────────────────────────────────────

export function useJoinQueue() {
  const { actor } = useActor(createActor);
  const qc = useQueryClient();
  return useMutation({
    mutationFn: async (interests: string[]) => {
      if (!actor) throw new Error("Actor not available");
      return actor.joinQueue(interests);
    },
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ["myMatch"] });
    },
  });
}

export function useLeaveQueue() {
  const { actor } = useActor(createActor);
  const qc = useQueryClient();
  return useMutation({
    mutationFn: async () => {
      if (!actor) throw new Error("Actor not available");
      return actor.leaveQueue();
    },
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ["myMatch"] });
    },
  });
}

export function useGetMyMatch(enabled = false) {
  const { actor, isFetching } = useActor(createActor);
  return useQuery<ChatSession | null>({
    queryKey: ["myMatch"],
    queryFn: async () => {
      if (!actor) return null;
      return actor.getMyMatch();
    },
    enabled: !!actor && !isFetching && enabled,
    refetchInterval: 2000,
    staleTime: 0,
  });
}

export function useEndSession() {
  const { actor } = useActor(createActor);
  const qc = useQueryClient();
  return useMutation({
    mutationFn: async (sessionId: string) => {
      if (!actor) throw new Error("Actor not available");
      return actor.endSession(sessionId);
    },
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ["myMatch"] });
      qc.invalidateQueries({ queryKey: ["messages"] });
    },
  });
}

// ─── WebRTC Signal Hooks ─────────────────────────────────────────────────────

export function useSendSignal() {
  const { actor } = useActor(createActor);
  return useMutation({
    mutationFn: async (args: {
      sessionId: string;
      toUser: UserId;
      msgType: string;
      payload: string;
    }) => {
      if (!actor) throw new Error("Actor not available");
      return actor.sendSignal(
        args.sessionId,
        args.toUser,
        args.msgType,
        args.payload,
      );
    },
  });
}

export function useGetSignals(
  sessionId: string | null,
  afterTimestamp: bigint,
  enabled = false,
) {
  const { actor, isFetching } = useActor(createActor);
  return useQuery({
    queryKey: ["signals", sessionId, afterTimestamp.toString()],
    queryFn: async () => {
      if (!actor || !sessionId) return [];
      return actor.getSignals(sessionId, afterTimestamp);
    },
    enabled: !!actor && !isFetching && !!sessionId && enabled,
    refetchInterval: 1000,
    staleTime: 0,
  });
}

// ─── Chat Message Hooks ───────────────────────────────────────────────────────

export function useSendMessage() {
  const { actor } = useActor(createActor);
  const qc = useQueryClient();
  return useMutation({
    mutationFn: async (args: { sessionId: string; content: string }) => {
      if (!actor) throw new Error("Actor not available");
      return actor.sendMessage(args.sessionId, args.content);
    },
    onSuccess: (_data, variables) => {
      qc.invalidateQueries({ queryKey: ["messages", variables.sessionId] });
    },
  });
}

export function useGetMessages(
  sessionId: string | null,
  afterTimestamp: bigint,
  enabled = false,
) {
  const { actor, isFetching } = useActor(createActor);
  return useQuery<ChatMessage[]>({
    queryKey: ["messages", sessionId, afterTimestamp.toString()],
    queryFn: async () => {
      if (!actor || !sessionId) return [];
      return actor.getMessages(sessionId, afterTimestamp);
    },
    enabled: !!actor && !isFetching && !!sessionId && enabled,
    refetchInterval: 1000,
    staleTime: 0,
  });
}

// ─── Reporting Hooks ─────────────────────────────────────────────────────────

export function useSubmitReport() {
  const { actor } = useActor(createActor);
  return useMutation({
    mutationFn: async (args: {
      reportedId: UserId;
      reason: string;
      evidence: string;
    }) => {
      if (!actor) throw new Error("Actor not available");
      return actor.submitReport(args.reportedId, args.reason, args.evidence);
    },
  });
}

// ─── Platform Stats ───────────────────────────────────────────────────────────

export function useGetStats() {
  const { actor, isFetching } = useActor(createActor);
  return useQuery<PlatformStats>({
    queryKey: ["stats"],
    queryFn: async () => {
      if (!actor)
        return {
          activeUsers: 0n,
          chatsToday: 0n,
          pendingReports: 0n,
          totalUsers: 0n,
          bansToday: 0n,
        };
      return actor.getStats();
    },
    enabled: !!actor && !isFetching,
    refetchInterval: 30_000,
  });
}

// ─── Admin Hooks ─────────────────────────────────────────────────────────────

export function useGetUsers(limit = 50n, offset = 0n) {
  const { actor, isFetching } = useActor(createActor);
  return useQuery<UserProfile[]>({
    queryKey: ["users", limit.toString(), offset.toString()],
    queryFn: async () => {
      if (!actor) return [];
      return actor.getUsers(limit, offset);
    },
    enabled: !!actor && !isFetching,
  });
}

export function useGetReports(limit = 50n, offset = 0n) {
  const { actor, isFetching } = useActor(createActor);
  return useQuery<Report[]>({
    queryKey: ["reports", limit.toString(), offset.toString()],
    queryFn: async () => {
      if (!actor) return [];
      return actor.getReports(limit, offset);
    },
    enabled: !!actor && !isFetching,
    refetchInterval: 15_000,
  });
}

export function useBanUser() {
  const { actor } = useActor(createActor);
  const qc = useQueryClient();
  return useMutation({
    mutationFn: async (args: { userId: UserId; reason: string }) => {
      if (!actor) throw new Error("Actor not available");
      return actor.banUser(args.userId, args.reason);
    },
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ["users"] });
      qc.invalidateQueries({ queryKey: ["reports"] });
    },
  });
}

export function useUnbanUser() {
  const { actor } = useActor(createActor);
  const qc = useQueryClient();
  return useMutation({
    mutationFn: async (userId: UserId) => {
      if (!actor) throw new Error("Actor not available");
      return actor.unbanUser(userId);
    },
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ["users"] });
    },
  });
}

export function useResolveReport() {
  const { actor } = useActor(createActor);
  const qc = useQueryClient();
  return useMutation({
    mutationFn: async (args: { reportId: string; action: string }) => {
      if (!actor) throw new Error("Actor not available");
      return actor.resolveReport(args.reportId, args.action);
    },
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ["reports"] });
    },
  });
}
