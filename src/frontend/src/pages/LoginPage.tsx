import { useInternetIdentity } from "@caffeineai/core-infrastructure";
import { useNavigate } from "@tanstack/react-router";
import {
  Fingerprint,
  Globe,
  Lock,
  Shield,
  Sparkles,
  User,
  Users,
  X,
  Zap,
} from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { type KeyboardEvent, useState } from "react";
import { ParticleField } from "../components/ParticleField";
import { useRegisterUser } from "../hooks/useBackend";

const COUNTRIES = [
  "Worldwide",
  "United States",
  "United Kingdom",
  "Canada",
  "Australia",
  "Germany",
  "France",
  "Japan",
  "South Korea",
  "Brazil",
  "India",
  "Mexico",
  "Spain",
  "Italy",
  "Netherlands",
  "Sweden",
  "Norway",
  "Poland",
  "Russia",
  "Turkey",
  "Argentina",
  "Colombia",
  "South Africa",
  "Nigeria",
  "Egypt",
  "Saudi Arabia",
  "UAE",
  "Singapore",
  "Thailand",
  "Philippines",
  "Indonesia",
  "Vietnam",
  "Pakistan",
  "Bangladesh",
  "Ukraine",
  "Romania",
  "Portugal",
  "Greece",
  "Czech Republic",
  "Hungary",
  "Other",
];

const INTEREST_SUGGESTIONS = [
  "gaming",
  "music",
  "art",
  "travel",
  "coding",
  "movies",
  "sports",
  "food",
];

function generateGuestName(): string {
  const adjectives = [
    "Cosmic",
    "Neon",
    "Lunar",
    "Cyber",
    "Astral",
    "Phantom",
    "Stellar",
    "Shadow",
  ];
  const nouns = [
    "Wave",
    "Pulse",
    "Storm",
    "Drift",
    "Surge",
    "Flux",
    "Echo",
    "Spark",
  ];
  const adj = adjectives[Math.floor(Math.random() * adjectives.length)];
  const noun = nouns[Math.floor(Math.random() * nouns.length)];
  const num = Math.floor(1000 + Math.random() * 9000);
  return `${adj}${noun}#${num}`;
}

export default function LoginPage() {
  const navigate = useNavigate();
  const { login, loginStatus } = useInternetIdentity();
  const registerUser = useRegisterUser();

  const [phase, setPhase] = useState<"auth" | "profile">("auth");
  const [displayName, setDisplayName] = useState("");
  const [interests, setInterests] = useState<string[]>([]);
  const [interestInput, setInterestInput] = useState("");
  const [country, setCountry] = useState("Worldwide");
  const [isGuestMode, setIsGuestMode] = useState(false);

  const isIILoading = loginStatus === "logging-in";

  async function handleInternetIdentity() {
    try {
      await login();
      setDisplayName(`User#${Math.floor(1000 + Math.random() * 9000)}`);
      setIsGuestMode(false);
      setPhase("profile");
    } catch {
      // user cancelled
    }
  }

  function handleGuest() {
    setDisplayName(generateGuestName());
    setIsGuestMode(true);
    setPhase("profile");
  }

  function addInterest(value: string) {
    const trimmed = value.trim().toLowerCase();
    if (trimmed && !interests.includes(trimmed) && interests.length < 10) {
      setInterests((prev) => [...prev, trimmed]);
    }
    setInterestInput("");
  }

  function handleInterestKeyDown(e: KeyboardEvent<HTMLInputElement>) {
    if (e.key === "Enter" || e.key === ",") {
      e.preventDefault();
      addInterest(interestInput);
    } else if (
      e.key === "Backspace" &&
      interestInput === "" &&
      interests.length > 0
    ) {
      setInterests((prev) => prev.slice(0, -1));
    }
  }

  function removeInterest(tag: string) {
    setInterests((prev) => prev.filter((t) => t !== tag));
  }

  async function handleSubmit() {
    if (!displayName.trim()) return;
    try {
      await registerUser.mutateAsync({
        displayName: displayName.trim(),
        interests,
        country,
      });
      navigate({ to: "/chat" });
    } catch {
      // error handled by mutation state
    }
  }

  return (
    <div className="relative min-h-screen bg-[#0a0a0f] flex items-center justify-center overflow-hidden">
      {/* Particle background */}
      <ParticleField />

      {/* Neon orbs */}
      <div className="pointer-events-none absolute top-0 right-0 w-[500px] h-[500px] rounded-full bg-blue-600/10 blur-[120px] translate-x-1/3 -translate-y-1/3" />
      <div className="pointer-events-none absolute bottom-0 left-0 w-[500px] h-[500px] rounded-full bg-purple-700/10 blur-[120px] -translate-x-1/3 translate-y-1/3" />

      {/* Content */}
      <div className="relative z-10 w-full max-w-md px-4 py-8">
        {/* Logo */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="text-center mb-8"
        >
          <div className="inline-flex items-center justify-center w-14 h-14 rounded-2xl glass neon-glow mb-4">
            <Zap className="w-7 h-7 text-blue-400" />
          </div>
          <h1 className="text-3xl font-bold gradient-text tracking-tight">
            StrangerWave
          </h1>
          <p className="text-sm text-white/40 mt-1 font-mono tracking-wide">
            CONNECT · DISCOVER · EXPLORE
          </p>
        </motion.div>

        {/* Progress dots */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.2 }}
          className="flex items-center justify-center gap-3 mb-8"
        >
          {["auth", "profile"].map((step, i) => (
            <div key={step} className="flex items-center gap-3">
              <div
                className={`w-2 h-2 rounded-full transition-smooth ${
                  phase === step
                    ? "bg-blue-400 shadow-[0_0_8px_rgba(96,165,250,0.8)] scale-125"
                    : i < ["auth", "profile"].indexOf(phase)
                      ? "bg-blue-400/60"
                      : "bg-white/20"
                }`}
              />
              {i < 1 && <div className="w-8 h-px bg-white/10" />}
            </div>
          ))}
        </motion.div>

        {/* Card */}
        <AnimatePresence mode="wait">
          {phase === "auth" && (
            <motion.div
              key="auth"
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -24 }}
              transition={{ duration: 0.4, ease: [0.4, 0, 0.2, 1] }}
              className="glass-card p-8 rounded-3xl"
            >
              <div className="text-center mb-8">
                <h2 className="text-2xl font-bold text-white mb-2">
                  Welcome Back
                </h2>
                <p className="text-sm text-white/50">
                  Choose how you&apos;d like to continue
                </p>
              </div>

              <div className="flex flex-col gap-4">
                {/* Internet Identity */}
                <button
                  type="button"
                  data-ocid="login.ii_button"
                  onClick={handleInternetIdentity}
                  disabled={isIILoading}
                  className="group relative flex items-center gap-4 w-full p-4 rounded-2xl glass gradient-border transition-smooth hover:bg-white/8 disabled:opacity-60 disabled:cursor-not-allowed neon-glow"
                >
                  <div className="flex-shrink-0 w-11 h-11 rounded-xl flex items-center justify-center bg-blue-500/20 group-hover:bg-blue-500/30 transition-smooth">
                    {isIILoading ? (
                      <div className="w-5 h-5 rounded-full border-2 border-blue-400 border-t-transparent animate-spin" />
                    ) : (
                      <Fingerprint className="w-5 h-5 text-blue-400" />
                    )}
                  </div>
                  <div className="text-left min-w-0">
                    <p className="font-semibold text-white text-sm">
                      {isIILoading
                        ? "Authenticating…"
                        : "Continue with Internet Identity"}
                    </p>
                    <p className="text-xs text-white/40">
                      Secure, private, decentralized
                    </p>
                  </div>
                  {!isIILoading && (
                    <div className="ml-auto opacity-0 group-hover:opacity-100 transition-smooth">
                      <div className="w-6 h-6 rounded-full bg-blue-500/20 flex items-center justify-center">
                        <span className="text-blue-400 text-xs">→</span>
                      </div>
                    </div>
                  )}
                </button>

                {/* Divider */}
                <div className="flex items-center gap-3">
                  <div className="flex-1 h-px bg-white/8" />
                  <span className="text-xs text-white/30 font-mono">OR</span>
                  <div className="flex-1 h-px bg-white/8" />
                </div>

                {/* Guest */}
                <button
                  type="button"
                  data-ocid="login.guest_button"
                  onClick={handleGuest}
                  className="group flex items-center gap-4 w-full p-4 rounded-2xl glass transition-smooth hover:bg-white/8"
                >
                  <div className="flex-shrink-0 w-11 h-11 rounded-xl flex items-center justify-center bg-purple-500/20 group-hover:bg-purple-500/30 transition-smooth">
                    <User className="w-5 h-5 text-purple-400" />
                  </div>
                  <div className="text-left min-w-0">
                    <p className="font-semibold text-white text-sm">
                      Continue as Guest
                    </p>
                    <p className="text-xs text-white/40">No account required</p>
                  </div>
                  <div className="ml-auto opacity-0 group-hover:opacity-100 transition-smooth">
                    <div className="w-6 h-6 rounded-full bg-purple-500/20 flex items-center justify-center">
                      <span className="text-purple-400 text-xs">→</span>
                    </div>
                  </div>
                </button>
              </div>

              {/* Social proof */}
              <div className="mt-8 pt-6 border-t border-white/6">
                <p className="text-center text-xs text-white/40 mb-4">
                  <Users className="inline w-3 h-3 mr-1 text-blue-400" />
                  Join <span className="text-blue-400 font-semibold">50K+</span>{" "}
                  active users worldwide
                </p>
                <div className="flex items-center justify-center gap-6">
                  {[
                    { icon: Shield, label: "Safe" },
                    { icon: Lock, label: "Anonymous" },
                    { icon: Sparkles, label: "Free" },
                  ].map(({ icon: Icon, label }) => (
                    <div key={label} className="flex items-center gap-1.5">
                      <Icon className="w-3 h-3 text-green-400" />
                      <span className="text-xs text-white/40">{label}</span>
                    </div>
                  ))}
                </div>
              </div>
            </motion.div>
          )}

          {phase === "profile" && (
            <motion.div
              key="profile"
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -24 }}
              transition={{ duration: 0.4, ease: [0.4, 0, 0.2, 1] }}
              className="glass-card p-8 rounded-3xl"
            >
              <div className="text-center mb-8">
                <div className="inline-flex items-center justify-center w-12 h-12 rounded-2xl glass-sm mb-3">
                  <User className="w-5 h-5 text-blue-400" />
                </div>
                <h2 className="text-2xl font-bold text-white mb-1">
                  Set Up Your Profile
                </h2>
                <p className="text-sm text-white/50">
                  {isGuestMode
                    ? "You're going in as a guest"
                    : "Almost there — one last step"}
                </p>
              </div>

              <div className="flex flex-col gap-5">
                {/* Display name */}
                <div className="flex flex-col gap-2">
                  <label
                    className="text-xs font-semibold text-white/60 uppercase tracking-wider"
                    htmlFor="displayName"
                  >
                    Display Name
                  </label>
                  <input
                    id="displayName"
                    type="text"
                    data-ocid="login.display_name_input"
                    value={displayName}
                    onChange={(e) => setDisplayName(e.target.value)}
                    maxLength={30}
                    placeholder="Enter a display name…"
                    className="w-full px-4 py-3 rounded-xl glass text-white placeholder-white/25 text-sm focus:outline-none focus:ring-1 focus:ring-blue-500/50 focus:bg-white/8 transition-smooth"
                  />
                </div>

                {/* Interests */}
                <div className="flex flex-col gap-2">
                  <label
                    className="text-xs font-semibold text-white/60 uppercase tracking-wider"
                    htmlFor="interests"
                  >
                    Interests
                    <span className="ml-2 text-white/30 normal-case font-normal">
                      ({interests.length}/10)
                    </span>
                  </label>

                  {interests.length > 0 && (
                    <div className="flex flex-wrap gap-2 mb-1">
                      {interests.map((tag) => (
                        <motion.span
                          key={tag}
                          initial={{ opacity: 0, scale: 0.8 }}
                          animate={{ opacity: 1, scale: 1 }}
                          exit={{ opacity: 0, scale: 0.8 }}
                          className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-medium glass neon-glow text-blue-300"
                        >
                          {tag}
                          <button
                            type="button"
                            data-ocid="login.remove_interest_button"
                            onClick={() => removeInterest(tag)}
                            className="hover:text-white transition-smooth"
                            aria-label={`Remove ${tag}`}
                          >
                            <X className="w-3 h-3" />
                          </button>
                        </motion.span>
                      ))}
                    </div>
                  )}

                  <input
                    id="interests"
                    type="text"
                    data-ocid="login.interests_input"
                    value={interestInput}
                    onChange={(e) => setInterestInput(e.target.value)}
                    onKeyDown={handleInterestKeyDown}
                    onBlur={() =>
                      interestInput.trim() && addInterest(interestInput)
                    }
                    disabled={interests.length >= 10}
                    placeholder={
                      interests.length < 10
                        ? "Type and press Enter or comma…"
                        : "Max interests reached"
                    }
                    className="w-full px-4 py-3 rounded-xl glass text-white placeholder-white/25 text-sm focus:outline-none focus:ring-1 focus:ring-blue-500/50 focus:bg-white/8 transition-smooth disabled:opacity-40"
                  />

                  <div className="flex flex-wrap gap-1.5 mt-1">
                    {INTEREST_SUGGESTIONS.filter((s) => !interests.includes(s))
                      .slice(0, 6)
                      .map((s) => (
                        <button
                          key={s}
                          type="button"
                          onClick={() => addInterest(s)}
                          disabled={interests.length >= 10}
                          className="px-2.5 py-1 rounded-full text-xs glass-sm text-white/40 hover:text-white/70 hover:bg-white/8 transition-smooth disabled:opacity-30"
                        >
                          + {s}
                        </button>
                      ))}
                  </div>
                </div>

                {/* Country */}
                <div className="flex flex-col gap-2">
                  <label
                    className="text-xs font-semibold text-white/60 uppercase tracking-wider"
                    htmlFor="country"
                  >
                    Country
                  </label>
                  <div className="relative">
                    <Globe className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-white/30 pointer-events-none" />
                    <select
                      id="country"
                      data-ocid="login.country_select"
                      value={country}
                      onChange={(e) => setCountry(e.target.value)}
                      className="w-full pl-10 pr-4 py-3 rounded-xl glass text-white text-sm bg-transparent appearance-none focus:outline-none focus:ring-1 focus:ring-blue-500/50 transition-smooth cursor-pointer"
                    >
                      {COUNTRIES.map((c) => (
                        <option
                          key={c}
                          value={c}
                          className="bg-[#0d0d14] text-white"
                        >
                          {c}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                {/* Submit */}
                <button
                  type="button"
                  data-ocid="login.submit_button"
                  onClick={handleSubmit}
                  disabled={!displayName.trim() || registerUser.isPending}
                  className="group relative w-full mt-2 py-4 rounded-2xl font-semibold text-sm text-white gradient-neon neon-glow transition-smooth hover:shadow-[0_0_30px_rgba(59,130,246,0.5)] disabled:opacity-50 disabled:cursor-not-allowed overflow-hidden"
                >
                  {registerUser.isPending ? (
                    <span className="flex items-center justify-center gap-2">
                      <div className="w-4 h-4 rounded-full border-2 border-white border-t-transparent animate-spin" />
                      Setting up…
                    </span>
                  ) : (
                    <span className="flex items-center justify-center gap-2">
                      <Sparkles className="w-4 h-4" />
                      Start Exploring
                    </span>
                  )}
                  <div className="absolute inset-0 bg-white/0 group-hover:bg-white/5 transition-smooth" />
                </button>

                {registerUser.isError && (
                  <p
                    data-ocid="login.error_state"
                    className="text-xs text-red-400 text-center"
                  >
                    Something went wrong. Please try again.
                  </p>
                )}

                <button
                  type="button"
                  data-ocid="login.back_button"
                  onClick={() => setPhase("auth")}
                  className="text-xs text-white/30 hover:text-white/60 text-center transition-smooth"
                >
                  ← Back to sign in
                </button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}
