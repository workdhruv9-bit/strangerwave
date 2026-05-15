import type { Principal } from "@icp-sdk/core/principal";
export interface Some<T> {
    __kind__: "Some";
    value: T;
}
export interface None {
    __kind__: "None";
}
export type Option<T> = Some<T> | None;
export type UserId = Principal;
export type Timestamp = bigint;
export interface SignalingMessage {
    id: string;
    msgType: string;
    toUser: UserId;
    timestamp: Timestamp;
    fromUser: UserId;
    sessionId: SessionId;
    payload: string;
}
export type ReportId = string;
export interface ChatMessage {
    id: string;
    content: string;
    sender: UserId;
    timestamp: Timestamp;
}
export type SessionId = string;
export interface Report {
    id: ReportId;
    status: string;
    reportedId: UserId;
    reporterId: UserId;
    evidence: string;
    timestamp: Timestamp;
    reason: string;
}
export interface PlatformStats {
    activeUsers: bigint;
    chatsToday: bigint;
    pendingReports: bigint;
    totalUsers: bigint;
    bansToday: bigint;
}
export interface UserProfile {
    id: UserId;
    country: string;
    displayName: string;
    interests: Array<string>;
    isPremium: boolean;
    createdAt: Timestamp;
    isBanned: boolean;
    isAdmin: boolean;
}
export interface ChatSession {
    id: SessionId;
    status: string;
    startedAt: Timestamp;
    user1: UserId;
    user2: UserId;
}
export interface backendInterface {
    banUser(userId: UserId, reason: string): Promise<void>;
    endSession(sessionId: string): Promise<void>;
    getActiveSessions(): Promise<Array<ChatSession>>;
    getMessages(sessionId: string, afterTimestamp: bigint): Promise<Array<ChatMessage>>;
    getMyMatch(): Promise<ChatSession | null>;
    getMyProfile(): Promise<UserProfile | null>;
    getReports(limit: bigint, offset: bigint): Promise<Array<Report>>;
    getSignals(sessionId: string, afterTimestamp: bigint): Promise<Array<SignalingMessage>>;
    getStats(): Promise<PlatformStats>;
    getUsers(limit: bigint, offset: bigint): Promise<Array<UserProfile>>;
    joinQueue(interests: Array<string>): Promise<string>;
    leaveQueue(): Promise<void>;
    registerUser(displayName: string, interests: Array<string>, country: string): Promise<UserProfile>;
    resolveReport(reportId: string, action: string): Promise<void>;
    sendMessage(sessionId: string, content: string): Promise<void>;
    sendSignal(sessionId: string, toUser: UserId, msgType: string, payload: string): Promise<void>;
    setAdmin(userId: UserId, isAdmin: boolean): Promise<void>;
    submitReport(reportedId: UserId, reason: string, evidence: string): Promise<string>;
    unbanUser(userId: UserId): Promise<void>;
    updateProfile(displayName: string, interests: Array<string>): Promise<UserProfile>;
}
