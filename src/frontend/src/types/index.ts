import type { Principal } from "@icp-sdk/core/principal";

// Re-export backend types
export type {
  UserProfile,
  ChatSession,
  ChatMessage,
  SignalingMessage,
  Report,
  PlatformStats,
} from "@/backend";

export enum AppState {
  IDLE = "IDLE",
  SEARCHING = "SEARCHING",
  MATCHED = "MATCHED",
  CHATTING = "CHATTING",
  DISCONNECTED = "DISCONNECTED",
}

export interface MatchFilter {
  interests: string[];
  country?: string;
  genderPref?: string;
}

export interface WebRTCSignal {
  type: "offer" | "answer" | "ice-candidate";
  payload: RTCSessionDescriptionInit | RTCIceCandidateInit;
}

export interface LocalChatMessage {
  id: string;
  content: string;
  senderPrincipal: string;
  isMe: boolean;
  timestamp: number;
  type: "text" | "system";
}

export interface ParticleConfig {
  id: number;
  x: number;
  y: number;
  size: number;
  color: string;
  duration: number;
  delay: number;
}

export type UserId = Principal;
