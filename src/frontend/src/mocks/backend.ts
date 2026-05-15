import type { backendInterface, UserProfile, ChatSession, PlatformStats, ChatMessage, Report, SignalingMessage } from "../backend.d";
import { Principal } from "@icp-sdk/core/principal";

const mockPrincipal = Principal.anonymous();

const mockProfile: UserProfile = {
  id: mockPrincipal,
  country: "US",
  displayName: "Alex",
  interests: ["music", "gaming", "travel"],
  isPremium: false,
  createdAt: BigInt(Date.now()) * BigInt(1000000),
  isBanned: false,
  isAdmin: false,
};

const mockSession: ChatSession = {
  id: "session-001",
  status: "active",
  startedAt: BigInt(Date.now()) * BigInt(1000000),
  user1: mockPrincipal,
  user2: mockPrincipal,
};

const mockStats: PlatformStats = {
  activeUsers: BigInt(1243),
  chatsToday: BigInt(8921),
  pendingReports: BigInt(3),
  totalUsers: BigInt(52840),
  bansToday: BigInt(7),
};

const mockMessages: ChatMessage[] = [
  {
    id: "msg-1",
    content: "Hey! How's it going?",
    sender: mockPrincipal,
    timestamp: BigInt(Date.now() - 60000) * BigInt(1000000),
  },
  {
    id: "msg-2",
    content: "Great! Nice to meet you 👋",
    sender: mockPrincipal,
    timestamp: BigInt(Date.now() - 30000) * BigInt(1000000),
  },
];

export const mockBackend: backendInterface = {
  banUser: async () => undefined,
  endSession: async () => undefined,
  getActiveSessions: async () => [mockSession],
  getMessages: async () => mockMessages,
  getMyMatch: async () => null,
  getMyProfile: async () => mockProfile,
  getReports: async () => [],
  getSignals: async () => [],
  getStats: async () => mockStats,
  getUsers: async () => [mockProfile],
  joinQueue: async () => "queue-token-001",
  leaveQueue: async () => undefined,
  registerUser: async () => mockProfile,
  resolveReport: async () => undefined,
  sendMessage: async () => undefined,
  sendSignal: async () => undefined,
  setAdmin: async () => undefined,
  submitReport: async () => "report-001",
  unbanUser: async () => undefined,
  updateProfile: async () => mockProfile,
};
