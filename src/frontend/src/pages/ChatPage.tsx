import { Link, useNavigate } from "@tanstack/react-router";
import {
  ArrowLeft,
  Camera,
  CameraOff,
  Flag,
  Loader2,
  MessageSquare,
  Mic,
  MicOff,
  PhoneOff,
  Send,
  SkipForward,
  SmilePlus,
  User,
  Wifi,
  WifiOff,
  X,
} from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { useCallback, useEffect, useRef, useState } from "react";
import {
  useEndSession,
  useGetMessages,
  useGetMyMatch,
  useGetMyProfile,
  useJoinQueue,
  useLeaveQueue,
  useSendMessage,
  useSubmitReport,
} from "../hooks/useBackend";
import { useWebRTC } from "../hooks/useWebRTC";
import { AppState } from "../types";

// ─── Types ────────────────────────────────────────────────────────────────────

interface LocalMessage {
  id: string;
  content: string;
  isMe: boolean;
  timestamp: number;
}

// ─── Interest Tag Pill ───────────────────────────────────────────────────────

function InterestPill({
  tag,
  onRemove,
}: {
  tag: string;
  onRemove?: () => void;
}) {
  return (
    <span className="inline-flex items-center gap-1 px-3 py-1 rounded-full text-xs font-medium glass border border-white/10 text-blue-300">
      #{tag}
      {onRemove && (
        <button
          type="button"
          onClick={onRemove}
          className="ml-1 hover:text-white transition-colors"
          aria-label={`Remove ${tag}`}
        >
          <X size={10} />
        </button>
      )}
    </span>
  );
}

// ─── Radar Animation ─────────────────────────────────────────────────────────

function RadarAnimation() {
  return (
    <div className="relative flex items-center justify-center w-40 h-40">
      {[0, 1, 2, 3].map((i) => (
        <motion.div
          key={i}
          className="absolute rounded-full border border-blue-500/40"
          initial={{ width: 40, height: 40, opacity: 0.8 }}
          animate={{ width: 160, height: 160, opacity: 0 }}
          transition={{
            duration: 2.4,
            repeat: Number.POSITIVE_INFINITY,
            delay: i * 0.6,
            ease: "easeOut",
          }}
        />
      ))}
      <div className="w-12 h-12 rounded-full gradient-neon neon-glow flex items-center justify-center z-10">
        <motion.div
          animate={{ rotate: 360 }}
          transition={{
            duration: 3,
            repeat: Number.POSITIVE_INFINITY,
            ease: "linear",
          }}
        >
          <Wifi size={20} className="text-white" />
        </motion.div>
      </div>
    </div>
  );
}

// ─── Match Found Overlay ─────────────────────────────────────────────────────

function MatchFoundOverlay() {
  const particles = Array.from({ length: 20 }, (_, i) => ({
    id: i,
    x: Math.random() * 100,
    y: Math.random() * 100,
    size: Math.random() * 8 + 4,
    hue: Math.random() > 0.5 ? 250 : 280,
    dx: (Math.random() - 0.5) * 400,
    dy: (Math.random() - 0.5) * 400,
    delay: Math.random() * 0.5,
  }));

  return (
    <motion.div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-sm"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
    >
      {particles.map((p) => (
        <motion.div
          key={p.id}
          className="absolute rounded-full"
          style={{
            left: `${p.x}%`,
            top: `${p.y}%`,
            width: p.size,
            height: p.size,
            background:
              p.hue === 250 ? "oklch(0.6 0.2 250)" : "oklch(0.4 0.15 280)",
          }}
          initial={{ scale: 0, opacity: 1, x: 0, y: 0 }}
          animate={{
            scale: [0, 1, 0],
            opacity: [1, 1, 0],
            x: p.dx,
            y: p.dy,
          }}
          transition={{
            duration: 1.5,
            delay: p.delay,
            ease: "easeOut",
          }}
        />
      ))}
      <motion.div
        className="text-center z-10"
        initial={{ scale: 0.5, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ type: "spring", stiffness: 300, damping: 20 }}
      >
        <motion.div
          className="text-7xl mb-4"
          animate={{ rotate: [0, -15, 15, -10, 10, 0] }}
          transition={{ duration: 0.8, delay: 0.2 }}
        >
          🎉
        </motion.div>
        <h2 className="text-4xl font-bold gradient-text mb-2">Match Found!</h2>
        <p className="text-muted-foreground">Connecting you to a stranger...</p>
      </motion.div>
    </motion.div>
  );
}

// ─── Video Card ───────────────────────────────────────────────────────────────

function VideoCard({
  stream,
  label,
  isLocal = false,
  isCameraOff = false,
  isConnected = false,
}: {
  stream: MediaStream | null;
  label: string;
  isLocal?: boolean;
  isCameraOff?: boolean;
  isConnected?: boolean;
}) {
  const videoRef = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    if (videoRef.current && stream) {
      videoRef.current.srcObject = stream;
    }
  }, [stream]);

  return (
    <div
      className={`relative w-full h-full rounded-2xl overflow-hidden glass-card ${
        isLocal ? "" : "neon-glow"
      }`}
    >
      {stream && !isCameraOff ? (
        <video
          ref={videoRef}
          autoPlay
          playsInline
          muted={isLocal}
          className="w-full h-full object-cover"
        />
      ) : (
        <div className="w-full h-full flex flex-col items-center justify-center bg-[#0a0a0f]">
          <div className="w-16 h-16 rounded-full bg-white/5 border border-white/10 flex items-center justify-center mb-3">
            <User size={28} className="text-muted-foreground" />
          </div>
          <p className="text-sm text-muted-foreground">
            {isLocal
              ? "Camera off"
              : isConnected
                ? "Video off"
                : "Connecting..."}
          </p>
          {!isLocal && !isConnected && (
            <Loader2 size={16} className="mt-2 text-blue-400 animate-spin" />
          )}
        </div>
      )}

      <div className="absolute top-3 left-3">
        <span className="glass-sm px-2 py-1 text-xs font-medium text-white/80">
          {label}
        </span>
      </div>

      {!isLocal && (
        <div className="absolute top-3 right-3">
          {isConnected ? (
            <Wifi size={14} className="text-green-400" />
          ) : (
            <WifiOff size={14} className="text-yellow-400" />
          )}
        </div>
      )}
    </div>
  );
}

// ─── Control Button ───────────────────────────────────────────────────────────

function ControlBtn({
  onClick,
  icon: Icon,
  label,
  active = true,
  danger = false,
  "data-ocid": dataOcid,
}: {
  onClick: () => void;
  icon: React.ElementType;
  label: string;
  active?: boolean;
  danger?: boolean;
  "data-ocid"?: string;
}) {
  return (
    <motion.button
      type="button"
      onClick={onClick}
      aria-label={label}
      data-ocid={dataOcid}
      whileHover={{ scale: 1.1 }}
      whileTap={{ scale: 0.95 }}
      className={`w-12 h-12 rounded-full flex items-center justify-center transition-smooth ${
        danger
          ? "bg-red-500/20 border border-red-500/40 hover:bg-red-500/40 text-red-400"
          : active
            ? "glass border border-white/10 hover:border-blue-500/40 text-white"
            : "glass border border-white/5 text-white/40 hover:border-white/20 hover:text-white/80"
      }`}
    >
      <Icon size={18} />
    </motion.button>
  );
}

// ─── Chat Message ─────────────────────────────────────────────────────────────

function ChatMessage({ msg }: { msg: LocalMessage }) {
  const time = new Date(msg.timestamp).toLocaleTimeString([], {
    hour: "2-digit",
    minute: "2-digit",
  });
  return (
    <div className={`flex gap-2 ${msg.isMe ? "flex-row-reverse" : "flex-row"}`}>
      <div
        className={`w-7 h-7 rounded-full flex-shrink-0 flex items-center justify-center text-xs font-bold ${
          msg.isMe
            ? "bg-blue-500/20 border border-blue-500/30 text-blue-300"
            : "bg-purple-500/20 border border-purple-500/30 text-purple-300"
        }`}
      >
        {msg.isMe ? "Y" : "S"}
      </div>
      <div
        className={`max-w-[70%] flex flex-col gap-0.5 ${
          msg.isMe ? "items-end" : "items-start"
        }`}
      >
        <div
          className={`px-3 py-2 rounded-2xl text-sm leading-relaxed break-words ${
            msg.isMe
              ? "bg-blue-500/20 border border-blue-500/20 text-blue-100 rounded-tr-sm"
              : "glass border border-white/8 text-foreground rounded-tl-sm"
          }`}
        >
          {msg.content}
        </div>
        <span className="text-[10px] text-muted-foreground px-1">{time}</span>
      </div>
    </div>
  );
}

// ─── Report Modal ─────────────────────────────────────────────────────────────

const REPORT_REASONS = [
  "Inappropriate content",
  "Nudity",
  "Spam",
  "Harassment",
  "Other",
];

function ReportModal({
  onClose,
  onSubmit,
}: {
  onClose: () => void;
  onSubmit: (reason: string, details: string) => void;
}) {
  const [reason, setReason] = useState(REPORT_REASONS[0]);
  const [details, setDetails] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSubmit(reason, details);
    onClose();
  };

  return (
    <motion.div
      className="fixed inset-0 z-50 flex items-center justify-center p-4"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      data-ocid="report.dialog"
    >
      <div
        className="absolute inset-0 bg-black/70 backdrop-blur-sm"
        onClick={onClose}
        onKeyDown={(e) => {
          if (e.key === "Escape") onClose();
        }}
        role="button"
        tabIndex={-1}
        aria-label="Close modal"
      />
      <motion.div
        className="relative glass-card p-6 w-full max-w-md rounded-2xl z-10 border border-white/10"
        initial={{ scale: 0.9, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        exit={{ scale: 0.9, opacity: 0 }}
        transition={{ type: "spring", stiffness: 300, damping: 25 }}
      >
        <div className="flex items-center justify-between mb-5">
          <h3 className="text-lg font-semibold text-foreground flex items-center gap-2">
            <Flag size={18} className="text-red-400" />
            Report User
          </h3>
          <button
            type="button"
            onClick={onClose}
            data-ocid="report.close_button"
            className="text-muted-foreground hover:text-foreground transition-colors"
          >
            <X size={18} />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="flex flex-col gap-4">
          <div>
            <label
              htmlFor="report-reason"
              className="text-sm text-muted-foreground mb-1.5 block"
            >
              Reason
            </label>
            <select
              id="report-reason"
              value={reason}
              onChange={(e) => setReason(e.target.value)}
              data-ocid="report.select"
              className="w-full glass border border-white/10 rounded-xl px-3 py-2 text-sm text-foreground bg-transparent focus:outline-none focus:border-blue-500/50"
            >
              {REPORT_REASONS.map((r) => (
                <option key={r} value={r} className="bg-[#0a0a0f]">
                  {r}
                </option>
              ))}
            </select>
          </div>
          <div>
            <label
              htmlFor="report-details"
              className="text-sm text-muted-foreground mb-1.5 block"
            >
              Additional details (optional)
            </label>
            <textarea
              id="report-details"
              value={details}
              onChange={(e) => setDetails(e.target.value)}
              placeholder="Describe what happened..."
              rows={3}
              data-ocid="report.textarea"
              className="w-full glass border border-white/10 rounded-xl px-3 py-2 text-sm text-foreground bg-transparent focus:outline-none focus:border-blue-500/50 resize-none"
            />
          </div>
          <div className="flex gap-3 pt-1">
            <button
              type="button"
              onClick={onClose}
              data-ocid="report.cancel_button"
              className="flex-1 glass border border-white/10 rounded-xl py-2 text-sm text-muted-foreground hover:text-foreground hover:border-white/20 transition-smooth"
            >
              Cancel
            </button>
            <button
              type="submit"
              data-ocid="report.submit_button"
              className="flex-1 gradient-neon rounded-xl py-2 text-sm font-medium text-white neon-glow hover:opacity-90 transition-smooth"
            >
              Submit Report
            </button>
          </div>
        </form>
      </motion.div>
    </motion.div>
  );
}

// ─── Main ChatPage ─────────────────────────────────────────────────────────────

export default function ChatPage() {
  const navigate = useNavigate();

  const [appState, setAppState] = useState<AppState>(AppState.IDLE);
  const [interests, setInterests] = useState<string[]>([]);
  const [interestInput, setInterestInput] = useState("");
  const [sessionId, setSessionId] = useState<string | null>(null);
  const [partnerPrincipal, setPartnerPrincipal] = useState<string | null>(null);
  const [localMessages, setLocalMessages] = useState<LocalMessage[]>([]);
  const [chatInput, setChatInput] = useState("");
  const [showChat, setShowChat] = useState(true);
  const [showReportModal, setShowReportModal] = useState(false);
  const [searchTimer, setSearchTimer] = useState(0);
  const [isTyping, setIsTyping] = useState(false);
  const [lastMsgTimestamp, setLastMsgTimestamp] = useState<bigint>(0n);
  const typingTimeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const chatEndRef = useRef<HTMLDivElement>(null);
  const searchTimerRef = useRef<ReturnType<typeof setInterval> | null>(null);

  const profileQuery = useGetMyProfile();
  const myPrincipal = profileQuery.data?.id?.toString() ?? null;

  const joinQueue = useJoinQueue();
  const leaveQueue = useLeaveQueue();
  const endSession = useEndSession();
  const sendMessage = useSendMessage();
  const submitReport = useSubmitReport();

  const matchQuery = useGetMyMatch(appState === AppState.SEARCHING);

  const messagesQuery = useGetMessages(
    sessionId,
    lastMsgTimestamp,
    appState === AppState.CHATTING,
  );

  const webrtc = useWebRTC({
    sessionId,
    myPrincipal,
    partnerPrincipal,
    isInitiator: !!(
      myPrincipal &&
      partnerPrincipal &&
      myPrincipal < partnerPrincipal
    ),
    enabled: appState === AppState.CHATTING,
  });

  // Search timer
  useEffect(() => {
    if (appState === AppState.SEARCHING) {
      setSearchTimer(0);
      searchTimerRef.current = setInterval(() => {
        setSearchTimer((t) => t + 1);
      }, 1000);
    } else {
      if (searchTimerRef.current) clearInterval(searchTimerRef.current);
    }
    return () => {
      if (searchTimerRef.current) clearInterval(searchTimerRef.current);
    };
  }, [appState]);

  // Handle match found
  useEffect(() => {
    if (appState !== AppState.SEARCHING || !matchQuery.data) return;
    const session = matchQuery.data;
    setSessionId(session.id);
    const u1 = session.user1.toString();
    const u2 = session.user2.toString();
    const partner = u1 === myPrincipal ? u2 : u1;
    setPartnerPrincipal(partner);
    setAppState(AppState.MATCHED);
    setTimeout(() => setAppState(AppState.CHATTING), 2000);
  }, [matchQuery.data, appState, myPrincipal]);

  // Poll and merge messages
  useEffect(() => {
    if (!messagesQuery.data || messagesQuery.data.length === 0) return;
    const incoming = messagesQuery.data;
    const newMsgs: LocalMessage[] = incoming.map((m) => ({
      id: `${m.timestamp.toString()}-${m.sender.toString()}`,
      content: m.content,
      isMe: m.sender.toString() === myPrincipal,
      timestamp: Number(m.timestamp) / 1_000_000,
    }));
    setLocalMessages((prev) => {
      const existingIds = new Set(prev.map((x) => x.id));
      const fresh = newMsgs.filter((m) => !existingIds.has(m.id));
      if (fresh.length === 0) return prev;
      return [...prev, ...fresh].sort((a, b) => a.timestamp - b.timestamp);
    });
    const maxTs = incoming.reduce(
      (acc, m) => (m.timestamp > acc ? m.timestamp : acc),
      lastMsgTimestamp,
    );
    if (maxTs > lastMsgTimestamp) setLastMsgTimestamp(maxTs);
    // Show typing indicator briefly
    setIsTyping(true);
    if (typingTimeoutRef.current) clearTimeout(typingTimeoutRef.current);
    typingTimeoutRef.current = setTimeout(() => setIsTyping(false), 2000);
  }, [messagesQuery.data, lastMsgTimestamp, myPrincipal]);

  // Auto-scroll when messages change
  const localMessagesLen = localMessages.length;
  // biome-ignore lint/correctness/useExhaustiveDependencies: scroll when message count changes
  useEffect(() => {
    chatEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [localMessagesLen]);

  // Cleanup timeout on unmount
  useEffect(() => {
    return () => {
      if (typingTimeoutRef.current) clearTimeout(typingTimeoutRef.current);
    };
  }, []);

  const handleStartChat = async () => {
    try {
      await joinQueue.mutateAsync(interests);
      setAppState(AppState.SEARCHING);
    } catch (e) {
      console.error("Join queue error:", e);
    }
  };

  const handleCancel = async () => {
    try {
      await leaveQueue.mutateAsync();
    } catch {}
    setAppState(AppState.IDLE);
    setSessionId(null);
    setPartnerPrincipal(null);
  };

  const handleNext = useCallback(async () => {
    webrtc.cleanup();
    if (sessionId) {
      try {
        await endSession.mutateAsync(sessionId);
      } catch {}
    }
    setSessionId(null);
    setPartnerPrincipal(null);
    setLocalMessages([]);
    setLastMsgTimestamp(0n);
    setAppState(AppState.SEARCHING);
    try {
      await joinQueue.mutateAsync(interests);
    } catch {}
  }, [webrtc, sessionId, endSession, joinQueue, interests]);

  const handleEnd = useCallback(async () => {
    webrtc.cleanup();
    if (sessionId) {
      try {
        await endSession.mutateAsync(sessionId);
      } catch {}
    }
    setSessionId(null);
    setPartnerPrincipal(null);
    setLocalMessages([]);
    setLastMsgTimestamp(0n);
    setAppState(AppState.IDLE);
  }, [webrtc, sessionId, endSession]);

  const handleSendMessage = async (e: React.FormEvent) => {
    e.preventDefault();
    const content = chatInput.trim();
    if (!content || !sessionId) return;
    setChatInput("");
    const optimistic: LocalMessage = {
      id: `opt-${Date.now()}`,
      content,
      isMe: true,
      timestamp: Date.now(),
    };
    setLocalMessages((prev) => [...prev, optimistic]);
    try {
      await sendMessage.mutateAsync({ sessionId, content });
    } catch {}
  };

  const handleAddInterest = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if ((e.key === "Enter" || e.key === ",") && interestInput.trim()) {
      e.preventDefault();
      const tag = interestInput.trim().toLowerCase().replace(/,/g, "");
      if (tag && !interests.includes(tag)) {
        setInterests((prev) => [...prev, tag]);
      }
      setInterestInput("");
    }
  };

  const handleReportSubmit = async (reason: string, details: string) => {
    if (!partnerPrincipal) return;
    try {
      await submitReport.mutateAsync({
        reportedId: partnerPrincipal as unknown as never,
        reason,
        evidence: details,
      });
    } catch {}
  };

  return (
    <div className="fixed inset-0 bg-[#0a0a0f] overflow-hidden">
      <AnimatePresence mode="wait">
        {appState === AppState.IDLE && (
          <motion.div
            key="idle"
            className="fixed inset-0 flex flex-col items-center justify-center bg-[#0a0a0f] overflow-hidden"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            data-ocid="idle.page"
          >
            <div className="absolute inset-0 overflow-hidden pointer-events-none">
              <div className="absolute top-1/4 left-1/4 w-96 h-96 rounded-full opacity-10 blur-3xl bg-blue-500" />
              <div className="absolute bottom-1/4 right-1/4 w-80 h-80 rounded-full opacity-10 blur-3xl bg-purple-600" />
            </div>
            <div className="relative z-10 flex flex-col items-center gap-8 px-4 max-w-lg w-full">
              <motion.div
                initial={{ scale: 0.8, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                transition={{ type: "spring", stiffness: 200, damping: 20 }}
                className="text-center"
              >
                <motion.div
                  className="text-5xl mb-3"
                  animate={{ y: [0, -8, 0] }}
                  transition={{
                    duration: 3,
                    repeat: Number.POSITIVE_INFINITY,
                    ease: "easeInOut",
                  }}
                >
                  🌊
                </motion.div>
                <h1 className="text-4xl font-bold gradient-text">
                  StrangerWave
                </h1>
                <p className="text-muted-foreground mt-2 text-base">
                  Start a random video chat with strangers worldwide
                </p>
              </motion.div>

              <motion.div
                className="w-full glass-card p-5 rounded-2xl border border-white/8"
                initial={{ y: 20, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ delay: 0.15 }}
              >
                <label
                  htmlFor="interest-input"
                  className="text-sm text-muted-foreground mb-3 block"
                >
                  Interests (optional) — press Enter to add
                </label>
                <div className="flex flex-wrap gap-2 mb-3">
                  {interests.map((tag) => (
                    <InterestPill
                      key={tag}
                      tag={tag}
                      onRemove={() =>
                        setInterests((p) => p.filter((t) => t !== tag))
                      }
                    />
                  ))}
                </div>
                <input
                  type="text"
                  value={interestInput}
                  onChange={(e) => setInterestInput(e.target.value)}
                  onKeyDown={handleAddInterest}
                  placeholder="gaming, music, tech..."
                  id="interest-input"
                  data-ocid="idle.input"
                  className="w-full glass border border-white/10 rounded-xl px-3 py-2 text-sm text-foreground bg-transparent focus:outline-none focus:border-blue-500/50 placeholder:text-muted-foreground/50"
                />
              </motion.div>

              <motion.button
                type="button"
                onClick={handleStartChat}
                disabled={joinQueue.isPending}
                data-ocid="idle.primary_button"
                whileHover={{ scale: 1.04 }}
                whileTap={{ scale: 0.97 }}
                initial={{ y: 20, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ delay: 0.25 }}
                className="w-full py-4 rounded-2xl gradient-neon neon-glow text-white font-bold text-lg transition-smooth disabled:opacity-60 disabled:cursor-not-allowed"
              >
                {joinQueue.isPending ? (
                  <span className="flex items-center justify-center gap-2">
                    <Loader2 size={20} className="animate-spin" /> Starting...
                  </span>
                ) : (
                  "✨ Start Chatting"
                )}
              </motion.button>

              <Link
                to="/"
                data-ocid="idle.link"
                className="flex items-center gap-1.5 text-sm text-muted-foreground hover:text-foreground transition-colors"
              >
                <ArrowLeft size={14} /> Back to Home
              </Link>
            </div>
          </motion.div>
        )}

        {appState === AppState.SEARCHING && (
          <motion.div
            key="searching"
            className="fixed inset-0 flex flex-col items-center justify-center bg-[#0a0a0f] overflow-hidden"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            data-ocid="searching.page"
          >
            <div className="absolute inset-0 overflow-hidden pointer-events-none">
              <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] rounded-full opacity-5 blur-3xl bg-blue-500" />
            </div>
            <div className="relative z-10 flex flex-col items-center gap-6 text-center px-4">
              <RadarAnimation />
              <div>
                <h2 className="text-2xl font-bold gradient-text mb-1">
                  Finding your match...
                </h2>
                <p className="text-muted-foreground text-sm">
                  {String(Math.floor(searchTimer / 60)).padStart(2, "0")}:
                  {String(searchTimer % 60).padStart(2, "0")} elapsed
                </p>
              </div>
              {interests.length > 0 && (
                <div className="flex flex-wrap gap-2 justify-center">
                  {interests.map((tag) => (
                    <InterestPill key={tag} tag={tag} />
                  ))}
                </div>
              )}
              <motion.button
                type="button"
                onClick={handleCancel}
                data-ocid="searching.cancel_button"
                whileHover={{ scale: 1.04 }}
                whileTap={{ scale: 0.97 }}
                className="px-8 py-3 glass border border-white/10 rounded-2xl text-sm text-muted-foreground hover:text-foreground hover:border-white/20 transition-smooth"
              >
                Cancel
              </motion.button>
            </div>
          </motion.div>
        )}

        {appState === AppState.CHATTING && (
          <motion.div
            key="chatting"
            className="fixed inset-0 flex flex-col bg-[#0a0a0f]"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            data-ocid="chat.page"
          >
            {/* Main content */}
            <div className="flex-1 flex overflow-hidden min-h-0">
              {/* Remote video */}
              <div className="flex-1 md:flex-[6] p-3 md:p-4 min-w-0">
                <div className="relative w-full h-full">
                  <VideoCard
                    stream={webrtc.remoteStream}
                    label="Stranger"
                    isConnected={webrtc.isConnected}
                  />
                  {/* Local video PiP on desktop */}
                  <div className="hidden md:block absolute bottom-4 right-4 w-44 h-32 rounded-xl overflow-hidden neon-glow-purple border border-white/10">
                    <VideoCard
                      stream={webrtc.localStream}
                      label="You"
                      isLocal
                      isCameraOff={!webrtc.isCameraOn}
                    />
                  </div>
                </div>
              </div>

              {/* Right sidebar */}
              <div
                className={`${
                  showChat ? "flex" : "hidden md:flex"
                } md:flex-[4] flex-col border-l border-white/8 max-w-sm md:max-w-none w-full md:w-auto`}
              >
                {/* Local video on mobile */}
                <div className="md:hidden h-40 flex-shrink-0 p-2 border-b border-white/8">
                  <VideoCard
                    stream={webrtc.localStream}
                    label="You"
                    isLocal
                    isCameraOff={!webrtc.isCameraOn}
                  />
                </div>

                {/* Chat panel */}
                <div className="flex-1 flex flex-col glass-sm overflow-hidden">
                  <div className="px-4 py-3 border-b border-white/8 flex items-center justify-between flex-shrink-0">
                    <div className="flex items-center gap-2">
                      <div className="w-2 h-2 rounded-full bg-green-400 animate-pulse" />
                      <span className="text-sm font-medium text-foreground">
                        Chat
                      </span>
                    </div>
                    <button
                      type="button"
                      onClick={() => setShowChat(false)}
                      className="md:hidden text-muted-foreground hover:text-foreground transition-colors"
                      aria-label="Close chat"
                      data-ocid="chat.close_button"
                    >
                      <X size={16} />
                    </button>
                  </div>

                  <div
                    className="flex-1 overflow-y-auto p-4 flex flex-col gap-3 scrollbar-thin min-h-0"
                    data-ocid="chat.list"
                  >
                    {localMessages.length === 0 ? (
                      <div
                        className="flex-1 flex flex-col items-center justify-center text-center py-12"
                        data-ocid="chat.empty_state"
                      >
                        <div className="text-3xl mb-3">👋</div>
                        <p className="text-sm text-muted-foreground">
                          Say hello to your new stranger!
                        </p>
                      </div>
                    ) : (
                      localMessages.map((msg, i) => (
                        <div key={msg.id} data-ocid={`chat.item.${i + 1}`}>
                          <ChatMessage msg={msg} />
                        </div>
                      ))
                    )}
                    {isTyping && (
                      <div className="flex items-center gap-2 text-xs text-muted-foreground pl-1">
                        <div className="flex gap-1">
                          {[0, 1, 2].map((i) => (
                            <motion.div
                              key={i}
                              className="w-1.5 h-1.5 rounded-full bg-muted-foreground"
                              animate={{ y: [0, -4, 0] }}
                              transition={{
                                duration: 0.6,
                                repeat: Number.POSITIVE_INFINITY,
                                delay: i * 0.15,
                              }}
                            />
                          ))}
                        </div>
                        Stranger is typing...
                      </div>
                    )}
                    <div ref={chatEndRef} />
                  </div>

                  <form
                    onSubmit={handleSendMessage}
                    className="flex items-center gap-2 p-3 border-t border-white/8 flex-shrink-0"
                  >
                    <button
                      type="button"
                      aria-label="Emoji"
                      className="text-muted-foreground hover:text-foreground transition-colors flex-shrink-0"
                    >
                      <SmilePlus size={18} />
                    </button>
                    <input
                      type="text"
                      value={chatInput}
                      onChange={(e) => setChatInput(e.target.value)}
                      placeholder="Type a message..."
                      data-ocid="chat.input"
                      className="flex-1 bg-transparent text-sm text-foreground placeholder:text-muted-foreground/50 focus:outline-none min-w-0"
                    />
                    <motion.button
                      type="submit"
                      whileHover={{ scale: 1.1 }}
                      whileTap={{ scale: 0.9 }}
                      disabled={!chatInput.trim()}
                      data-ocid="chat.submit_button"
                      aria-label="Send"
                      className="w-8 h-8 rounded-full gradient-neon flex items-center justify-center text-white disabled:opacity-40 flex-shrink-0"
                    >
                      <Send size={13} />
                    </motion.button>
                  </form>
                </div>
              </div>
            </div>

            {/* Controls bar */}
            <div className="flex-shrink-0 px-4 py-3 glass border-t border-white/8 flex items-center justify-between gap-2">
              <div className="flex items-center gap-2">
                <ControlBtn
                  onClick={webrtc.toggleMic}
                  icon={webrtc.isMicOn ? Mic : MicOff}
                  label={webrtc.isMicOn ? "Mute" : "Unmute"}
                  active={webrtc.isMicOn}
                  data-ocid="chat.toggle"
                />
                <ControlBtn
                  onClick={webrtc.toggleCamera}
                  icon={webrtc.isCameraOn ? Camera : CameraOff}
                  label={webrtc.isCameraOn ? "Camera off" : "Camera on"}
                  active={webrtc.isCameraOn}
                  data-ocid="chat.toggle"
                />
              </div>
              <div className="flex items-center gap-2">
                <motion.button
                  type="button"
                  onClick={handleNext}
                  data-ocid="chat.secondary_button"
                  whileHover={{ scale: 1.04 }}
                  whileTap={{ scale: 0.96 }}
                  className="flex items-center gap-2 px-4 py-2.5 rounded-2xl glass border border-blue-500/30 text-blue-300 hover:border-blue-500/60 transition-smooth text-sm font-medium"
                >
                  <SkipForward size={16} />
                  <span className="hidden sm:inline">Next</span>
                </motion.button>
                <motion.button
                  type="button"
                  onClick={handleEnd}
                  data-ocid="chat.delete_button"
                  whileHover={{ scale: 1.04 }}
                  whileTap={{ scale: 0.96 }}
                  className="flex items-center gap-2 px-4 py-2.5 rounded-2xl bg-red-500/20 border border-red-500/40 text-red-400 hover:bg-red-500/30 transition-smooth text-sm font-medium"
                >
                  <PhoneOff size={16} />
                  <span className="hidden sm:inline">End</span>
                </motion.button>
              </div>
              <div className="flex items-center gap-2">
                <ControlBtn
                  onClick={() => setShowReportModal(true)}
                  icon={Flag}
                  label="Report"
                  data-ocid="chat.open_modal_button"
                />
                <ControlBtn
                  onClick={() => setShowChat((v) => !v)}
                  icon={MessageSquare}
                  label="Toggle chat"
                  active={showChat}
                  data-ocid="chat.toggle"
                />
              </div>
            </div>

            {webrtc.error && (
              <div
                className="absolute top-4 left-1/2 -translate-x-1/2 glass border border-red-500/30 rounded-xl px-4 py-2 text-sm text-red-400 z-20"
                data-ocid="chat.error_state"
              >
                Camera/Mic: {webrtc.error}
              </div>
            )}
          </motion.div>
        )}

        {appState === AppState.DISCONNECTED && (
          <motion.div
            key="disconnected"
            className="fixed inset-0 z-40 flex items-center justify-center bg-black/80 backdrop-blur-sm"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            data-ocid="disconnected.page"
          >
            <motion.div
              className="glass-card p-8 rounded-2xl border border-white/10 text-center max-w-sm w-full mx-4"
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ type: "spring" }}
            >
              <div className="text-4xl mb-4">👋</div>
              <h3 className="text-xl font-bold text-foreground mb-2">
                Stranger has disconnected
              </h3>
              <p className="text-muted-foreground text-sm mb-6">
                The chat session has ended.
              </p>
              <div className="flex flex-col gap-3">
                <button
                  type="button"
                  onClick={handleNext}
                  data-ocid="disconnected.primary_button"
                  className="w-full py-3 gradient-neon rounded-2xl text-white font-medium neon-glow hover:opacity-90 transition-smooth"
                >
                  Find New Stranger
                </button>
                <button
                  type="button"
                  onClick={() => navigate({ to: "/" })}
                  data-ocid="disconnected.secondary_button"
                  className="w-full py-3 glass border border-white/10 rounded-2xl text-muted-foreground hover:text-foreground transition-smooth text-sm"
                >
                  Go Home
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      <AnimatePresence>
        {appState === AppState.MATCHED && <MatchFoundOverlay />}
        {showReportModal && (
          <ReportModal
            onClose={() => setShowReportModal(false)}
            onSubmit={handleReportSubmit}
          />
        )}
      </AnimatePresence>
    </div>
  );
}
