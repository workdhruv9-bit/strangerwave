import { useCallback, useEffect, useRef, useState } from "react";
import { useGetSignals, useSendSignal } from "./useBackend";

const STUN_SERVERS: RTCIceServer[] = [
  { urls: "stun:stun.l.google.com:19302" },
  { urls: "stun:stun1.l.google.com:19302" },
  { urls: "stun:stun2.l.google.com:19302" },
];

interface UseWebRTCOptions {
  sessionId: string | null;
  myPrincipal: string | null;
  partnerPrincipal: string | null;
  isInitiator: boolean;
  enabled: boolean;
}

interface UseWebRTCReturn {
  localStream: MediaStream | null;
  remoteStream: MediaStream | null;
  peerConnection: RTCPeerConnection | null;
  isConnected: boolean;
  isCameraOn: boolean;
  isMicOn: boolean;
  error: string | null;
  createOffer: () => Promise<void>;
  handleOffer: (offer: RTCSessionDescriptionInit) => Promise<void>;
  handleAnswer: (answer: RTCSessionDescriptionInit) => Promise<void>;
  addIceCandidate: (candidate: RTCIceCandidateInit) => Promise<void>;
  toggleCamera: () => void;
  toggleMic: () => void;
  cleanup: () => void;
}

export function useWebRTC({
  sessionId,
  myPrincipal,
  partnerPrincipal,
  isInitiator,
  enabled,
}: UseWebRTCOptions): UseWebRTCReturn {
  const [localStream, setLocalStream] = useState<MediaStream | null>(null);
  const [remoteStream, setRemoteStream] = useState<MediaStream | null>(null);
  const [isConnected, setIsConnected] = useState(false);
  const [isCameraOn, setIsCameraOn] = useState(true);
  const [isMicOn, setIsMicOn] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const pcRef = useRef<RTCPeerConnection | null>(null);
  const localStreamRef = useRef<MediaStream | null>(null);
  const sendSignalMutation = useSendSignal();
  const lastSignalTimestamp = useRef<bigint>(0n);

  const signalsQuery = useGetSignals(
    sessionId,
    lastSignalTimestamp.current,
    enabled,
  );

  const sendSignal = useCallback(
    async (msgType: string, payload: unknown) => {
      if (!sessionId || !partnerPrincipal) return;
      try {
        // partnerPrincipal is a string principal — cast for backend
        await sendSignalMutation.mutateAsync({
          sessionId,
          toUser: partnerPrincipal as unknown as never,
          msgType,
          payload: JSON.stringify(payload),
        });
      } catch (err) {
        console.error("Signal send error:", err);
      }
    },
    [sessionId, partnerPrincipal, sendSignalMutation],
  );

  const createPeerConnection = useCallback(() => {
    const pc = new RTCPeerConnection({ iceServers: STUN_SERVERS });

    pc.onicecandidate = (event) => {
      if (event.candidate) {
        sendSignal("ice-candidate", event.candidate.toJSON());
      }
    };

    pc.onconnectionstatechange = () => {
      setIsConnected(pc.connectionState === "connected");
      if (
        pc.connectionState === "failed" ||
        pc.connectionState === "disconnected"
      ) {
        setIsConnected(false);
      }
    };

    pc.ontrack = (event) => {
      const [stream] = event.streams;
      if (stream) setRemoteStream(stream);
    };

    return pc;
  }, [sendSignal]);

  const initLocalStream = useCallback(async () => {
    try {
      const stream = await navigator.mediaDevices.getUserMedia({
        video: {
          width: { ideal: 1280 },
          height: { ideal: 720 },
          facingMode: "user",
        },
        audio: {
          echoCancellation: true,
          noiseSuppression: true,
          autoGainControl: true,
        },
      });
      localStreamRef.current = stream;
      setLocalStream(stream);
      return stream;
    } catch (err) {
      const msg = err instanceof Error ? err.message : "Camera access denied";
      setError(msg);
      return null;
    }
  }, []);

  const createOffer = useCallback(async () => {
    if (!pcRef.current || !localStreamRef.current) return;
    try {
      const offer = await pcRef.current.createOffer();
      await pcRef.current.setLocalDescription(offer);
      await sendSignal("offer", offer);
    } catch (err) {
      console.error("Create offer error:", err);
    }
  }, [sendSignal]);

  const handleOffer = useCallback(
    async (offer: RTCSessionDescriptionInit) => {
      if (!pcRef.current) return;
      try {
        await pcRef.current.setRemoteDescription(
          new RTCSessionDescription(offer),
        );
        const answer = await pcRef.current.createAnswer();
        await pcRef.current.setLocalDescription(answer);
        await sendSignal("answer", answer);
      } catch (err) {
        console.error("Handle offer error:", err);
      }
    },
    [sendSignal],
  );

  const handleAnswer = useCallback(
    async (answer: RTCSessionDescriptionInit) => {
      if (!pcRef.current) return;
      try {
        await pcRef.current.setRemoteDescription(
          new RTCSessionDescription(answer),
        );
      } catch (err) {
        console.error("Handle answer error:", err);
      }
    },
    [],
  );

  const addIceCandidate = useCallback(
    async (candidate: RTCIceCandidateInit) => {
      if (!pcRef.current) return;
      try {
        await pcRef.current.addIceCandidate(new RTCIceCandidate(candidate));
      } catch (err) {
        console.error("ICE candidate error:", err);
      }
    },
    [],
  );

  const toggleCamera = useCallback(() => {
    if (!localStreamRef.current) return;
    const videoTrack = localStreamRef.current.getVideoTracks()[0];
    if (videoTrack) {
      videoTrack.enabled = !videoTrack.enabled;
      setIsCameraOn(videoTrack.enabled);
    }
  }, []);

  const toggleMic = useCallback(() => {
    if (!localStreamRef.current) return;
    const audioTrack = localStreamRef.current.getAudioTracks()[0];
    if (audioTrack) {
      audioTrack.enabled = !audioTrack.enabled;
      setIsMicOn(audioTrack.enabled);
    }
  }, []);

  const cleanup = useCallback(() => {
    if (localStreamRef.current) {
      for (const t of localStreamRef.current.getTracks()) t.stop();
      localStreamRef.current = null;
    }
    if (pcRef.current) {
      pcRef.current.close();
      pcRef.current = null;
    }
    setLocalStream(null);
    setRemoteStream(null);
    setIsConnected(false);
    setError(null);
  }, []);

  // Initialize when enabled
  useEffect(() => {
    if (!enabled || !sessionId || !myPrincipal || !partnerPrincipal) return;

    let mounted = true;

    const init = async () => {
      const stream = await initLocalStream();
      if (!stream || !mounted) return;

      const pc = createPeerConnection();
      for (const track of stream.getTracks()) pc.addTrack(track, stream);
      pcRef.current = pc;

      if (isInitiator) {
        // Small delay to ensure remote peer is ready
        setTimeout(() => {
          if (mounted) createOffer();
        }, 1000);
      }
    };

    init();

    return () => {
      mounted = false;
    };
  }, [
    enabled,
    sessionId,
    myPrincipal,
    partnerPrincipal,
    isInitiator,
    initLocalStream,
    createPeerConnection,
    createOffer,
  ]);

  // Process incoming signals
  useEffect(() => {
    if (!signalsQuery.data || signalsQuery.data.length === 0) return;
    for (const signal of signalsQuery.data) {
      if (signal.timestamp > lastSignalTimestamp.current) {
        lastSignalTimestamp.current = signal.timestamp;
      }
      try {
        const payload = JSON.parse(signal.payload) as
          | RTCSessionDescriptionInit
          | RTCIceCandidateInit;
        if (signal.msgType === "offer") {
          handleOffer(payload as RTCSessionDescriptionInit);
        } else if (signal.msgType === "answer") {
          handleAnswer(payload as RTCSessionDescriptionInit);
        } else if (signal.msgType === "ice-candidate") {
          addIceCandidate(payload as RTCIceCandidateInit);
        }
      } catch (err) {
        console.error("Signal parse error:", err);
      }
    }
  }, [signalsQuery.data, handleOffer, handleAnswer, addIceCandidate]);

  // Cleanup on unmount
  useEffect(() => {
    return () => cleanup();
  }, [cleanup]);

  return {
    localStream,
    remoteStream,
    peerConnection: pcRef.current,
    isConnected,
    isCameraOn,
    isMicOn,
    error,
    createOffer,
    handleOffer,
    handleAnswer,
    addIceCandidate,
    toggleCamera,
    toggleMic,
    cleanup,
  };
}
