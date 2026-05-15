import { c as createLucideIcon, u as useNavigate, b as useInternetIdentity, a as reactExports, j as jsxRuntimeExports, m as motion, Z as Zap, A as AnimatePresence, S as Shield, X } from "./index-Dqk2AH9K.js";
import { P as ParticleField, G as Globe } from "./ParticleField-BXSyvEda.js";
import { j as useRegisterUser } from "./useBackend-D1HdNbi6.js";
import { U as User } from "./user-gvhvmTp7.js";
import { U as Users } from "./users-BCNBojlN.js";
import { S as Sparkles } from "./sparkles-Cvk4sieU.js";
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode$1 = [
  ["path", { d: "M12 10a2 2 0 0 0-2 2c0 1.02-.1 2.51-.26 4", key: "1nerag" }],
  ["path", { d: "M14 13.12c0 2.38 0 6.38-1 8.88", key: "o46ks0" }],
  ["path", { d: "M17.29 21.02c.12-.6.43-2.3.5-3.02", key: "ptglia" }],
  ["path", { d: "M2 12a10 10 0 0 1 18-6", key: "ydlgp0" }],
  ["path", { d: "M2 16h.01", key: "1gqxmh" }],
  ["path", { d: "M21.8 16c.2-2 .131-5.354 0-6", key: "drycrb" }],
  ["path", { d: "M5 19.5C5.5 18 6 15 6 12a6 6 0 0 1 .34-2", key: "1tidbn" }],
  ["path", { d: "M8.65 22c.21-.66.45-1.32.57-2", key: "13wd9y" }],
  ["path", { d: "M9 6.8a6 6 0 0 1 9 5.2v2", key: "1fr1j5" }]
];
const Fingerprint = createLucideIcon("fingerprint", __iconNode$1);
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode = [
  ["rect", { width: "18", height: "11", x: "3", y: "11", rx: "2", ry: "2", key: "1w4ew1" }],
  ["path", { d: "M7 11V7a5 5 0 0 1 10 0v4", key: "fwvmzm" }]
];
const Lock = createLucideIcon("lock", __iconNode);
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
  "Other"
];
const INTEREST_SUGGESTIONS = [
  "gaming",
  "music",
  "art",
  "travel",
  "coding",
  "movies",
  "sports",
  "food"
];
function generateGuestName() {
  const adjectives = [
    "Cosmic",
    "Neon",
    "Lunar",
    "Cyber",
    "Astral",
    "Phantom",
    "Stellar",
    "Shadow"
  ];
  const nouns = [
    "Wave",
    "Pulse",
    "Storm",
    "Drift",
    "Surge",
    "Flux",
    "Echo",
    "Spark"
  ];
  const adj = adjectives[Math.floor(Math.random() * adjectives.length)];
  const noun = nouns[Math.floor(Math.random() * nouns.length)];
  const num = Math.floor(1e3 + Math.random() * 9e3);
  return `${adj}${noun}#${num}`;
}
function LoginPage() {
  const navigate = useNavigate();
  const { login, loginStatus } = useInternetIdentity();
  const registerUser = useRegisterUser();
  const [phase, setPhase] = reactExports.useState("auth");
  const [displayName, setDisplayName] = reactExports.useState("");
  const [interests, setInterests] = reactExports.useState([]);
  const [interestInput, setInterestInput] = reactExports.useState("");
  const [country, setCountry] = reactExports.useState("Worldwide");
  const [isGuestMode, setIsGuestMode] = reactExports.useState(false);
  const isIILoading = loginStatus === "logging-in";
  async function handleInternetIdentity() {
    try {
      await login();
      setDisplayName(`User#${Math.floor(1e3 + Math.random() * 9e3)}`);
      setIsGuestMode(false);
      setPhase("profile");
    } catch {
    }
  }
  function handleGuest() {
    setDisplayName(generateGuestName());
    setIsGuestMode(true);
    setPhase("profile");
  }
  function addInterest(value) {
    const trimmed = value.trim().toLowerCase();
    if (trimmed && !interests.includes(trimmed) && interests.length < 10) {
      setInterests((prev) => [...prev, trimmed]);
    }
    setInterestInput("");
  }
  function handleInterestKeyDown(e) {
    if (e.key === "Enter" || e.key === ",") {
      e.preventDefault();
      addInterest(interestInput);
    } else if (e.key === "Backspace" && interestInput === "" && interests.length > 0) {
      setInterests((prev) => prev.slice(0, -1));
    }
  }
  function removeInterest(tag) {
    setInterests((prev) => prev.filter((t) => t !== tag));
  }
  async function handleSubmit() {
    if (!displayName.trim()) return;
    try {
      await registerUser.mutateAsync({
        displayName: displayName.trim(),
        interests,
        country
      });
      navigate({ to: "/chat" });
    } catch {
    }
  }
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "relative min-h-screen bg-[#0a0a0f] flex items-center justify-center overflow-hidden", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx(ParticleField, {}),
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "pointer-events-none absolute top-0 right-0 w-[500px] h-[500px] rounded-full bg-blue-600/10 blur-[120px] translate-x-1/3 -translate-y-1/3" }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "pointer-events-none absolute bottom-0 left-0 w-[500px] h-[500px] rounded-full bg-purple-700/10 blur-[120px] -translate-x-1/3 translate-y-1/3" }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "relative z-10 w-full max-w-md px-4 py-8", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs(
        motion.div,
        {
          initial: { opacity: 0, y: -20 },
          animate: { opacity: 1, y: 0 },
          transition: { duration: 0.5 },
          className: "text-center mb-8",
          children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "inline-flex items-center justify-center w-14 h-14 rounded-2xl glass neon-glow mb-4", children: /* @__PURE__ */ jsxRuntimeExports.jsx(Zap, { className: "w-7 h-7 text-blue-400" }) }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("h1", { className: "text-3xl font-bold gradient-text tracking-tight", children: "StrangerWave" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm text-white/40 mt-1 font-mono tracking-wide", children: "CONNECT · DISCOVER · EXPLORE" })
          ]
        }
      ),
      /* @__PURE__ */ jsxRuntimeExports.jsx(
        motion.div,
        {
          initial: { opacity: 0 },
          animate: { opacity: 1 },
          transition: { delay: 0.2 },
          className: "flex items-center justify-center gap-3 mb-8",
          children: ["auth", "profile"].map((step, i) => /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-3", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              "div",
              {
                className: `w-2 h-2 rounded-full transition-smooth ${phase === step ? "bg-blue-400 shadow-[0_0_8px_rgba(96,165,250,0.8)] scale-125" : i < ["auth", "profile"].indexOf(phase) ? "bg-blue-400/60" : "bg-white/20"}`
              }
            ),
            i < 1 && /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-8 h-px bg-white/10" })
          ] }, step))
        }
      ),
      /* @__PURE__ */ jsxRuntimeExports.jsxs(AnimatePresence, { mode: "wait", children: [
        phase === "auth" && /* @__PURE__ */ jsxRuntimeExports.jsxs(
          motion.div,
          {
            initial: { opacity: 0, y: 24 },
            animate: { opacity: 1, y: 0 },
            exit: { opacity: 0, y: -24 },
            transition: { duration: 0.4, ease: [0.4, 0, 0.2, 1] },
            className: "glass-card p-8 rounded-3xl",
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "text-center mb-8", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "text-2xl font-bold text-white mb-2", children: "Welcome Back" }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm text-white/50", children: "Choose how you'd like to continue" })
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-col gap-4", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsxs(
                  "button",
                  {
                    type: "button",
                    "data-ocid": "login.ii_button",
                    onClick: handleInternetIdentity,
                    disabled: isIILoading,
                    className: "group relative flex items-center gap-4 w-full p-4 rounded-2xl glass gradient-border transition-smooth hover:bg-white/8 disabled:opacity-60 disabled:cursor-not-allowed neon-glow",
                    children: [
                      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex-shrink-0 w-11 h-11 rounded-xl flex items-center justify-center bg-blue-500/20 group-hover:bg-blue-500/30 transition-smooth", children: isIILoading ? /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-5 h-5 rounded-full border-2 border-blue-400 border-t-transparent animate-spin" }) : /* @__PURE__ */ jsxRuntimeExports.jsx(Fingerprint, { className: "w-5 h-5 text-blue-400" }) }),
                      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "text-left min-w-0", children: [
                        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-semibold text-white text-sm", children: isIILoading ? "Authenticating…" : "Continue with Internet Identity" }),
                        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-white/40", children: "Secure, private, decentralized" })
                      ] }),
                      !isIILoading && /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "ml-auto opacity-0 group-hover:opacity-100 transition-smooth", children: /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-6 h-6 rounded-full bg-blue-500/20 flex items-center justify-center", children: /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-blue-400 text-xs", children: "→" }) }) })
                    ]
                  }
                ),
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-3", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex-1 h-px bg-white/8" }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-xs text-white/30 font-mono", children: "OR" }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex-1 h-px bg-white/8" })
                ] }),
                /* @__PURE__ */ jsxRuntimeExports.jsxs(
                  "button",
                  {
                    type: "button",
                    "data-ocid": "login.guest_button",
                    onClick: handleGuest,
                    className: "group flex items-center gap-4 w-full p-4 rounded-2xl glass transition-smooth hover:bg-white/8",
                    children: [
                      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex-shrink-0 w-11 h-11 rounded-xl flex items-center justify-center bg-purple-500/20 group-hover:bg-purple-500/30 transition-smooth", children: /* @__PURE__ */ jsxRuntimeExports.jsx(User, { className: "w-5 h-5 text-purple-400" }) }),
                      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "text-left min-w-0", children: [
                        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-semibold text-white text-sm", children: "Continue as Guest" }),
                        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-white/40", children: "No account required" })
                      ] }),
                      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "ml-auto opacity-0 group-hover:opacity-100 transition-smooth", children: /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-6 h-6 rounded-full bg-purple-500/20 flex items-center justify-center", children: /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-purple-400 text-xs", children: "→" }) }) })
                    ]
                  }
                )
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mt-8 pt-6 border-t border-white/6", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-center text-xs text-white/40 mb-4", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(Users, { className: "inline w-3 h-3 mr-1 text-blue-400" }),
                  "Join ",
                  /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-blue-400 font-semibold", children: "50K+" }),
                  " ",
                  "active users worldwide"
                ] }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex items-center justify-center gap-6", children: [
                  { icon: Shield, label: "Safe" },
                  { icon: Lock, label: "Anonymous" },
                  { icon: Sparkles, label: "Free" }
                ].map(({ icon: Icon, label }) => /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-1.5", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(Icon, { className: "w-3 h-3 text-green-400" }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-xs text-white/40", children: label })
                ] }, label)) })
              ] })
            ]
          },
          "auth"
        ),
        phase === "profile" && /* @__PURE__ */ jsxRuntimeExports.jsxs(
          motion.div,
          {
            initial: { opacity: 0, y: 24 },
            animate: { opacity: 1, y: 0 },
            exit: { opacity: 0, y: -24 },
            transition: { duration: 0.4, ease: [0.4, 0, 0.2, 1] },
            className: "glass-card p-8 rounded-3xl",
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "text-center mb-8", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "inline-flex items-center justify-center w-12 h-12 rounded-2xl glass-sm mb-3", children: /* @__PURE__ */ jsxRuntimeExports.jsx(User, { className: "w-5 h-5 text-blue-400" }) }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "text-2xl font-bold text-white mb-1", children: "Set Up Your Profile" }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm text-white/50", children: isGuestMode ? "You're going in as a guest" : "Almost there — one last step" })
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-col gap-5", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-col gap-2", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(
                    "label",
                    {
                      className: "text-xs font-semibold text-white/60 uppercase tracking-wider",
                      htmlFor: "displayName",
                      children: "Display Name"
                    }
                  ),
                  /* @__PURE__ */ jsxRuntimeExports.jsx(
                    "input",
                    {
                      id: "displayName",
                      type: "text",
                      "data-ocid": "login.display_name_input",
                      value: displayName,
                      onChange: (e) => setDisplayName(e.target.value),
                      maxLength: 30,
                      placeholder: "Enter a display name…",
                      className: "w-full px-4 py-3 rounded-xl glass text-white placeholder-white/25 text-sm focus:outline-none focus:ring-1 focus:ring-blue-500/50 focus:bg-white/8 transition-smooth"
                    }
                  )
                ] }),
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-col gap-2", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsxs(
                    "label",
                    {
                      className: "text-xs font-semibold text-white/60 uppercase tracking-wider",
                      htmlFor: "interests",
                      children: [
                        "Interests",
                        /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "ml-2 text-white/30 normal-case font-normal", children: [
                          "(",
                          interests.length,
                          "/10)"
                        ] })
                      ]
                    }
                  ),
                  interests.length > 0 && /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex flex-wrap gap-2 mb-1", children: interests.map((tag) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
                    motion.span,
                    {
                      initial: { opacity: 0, scale: 0.8 },
                      animate: { opacity: 1, scale: 1 },
                      exit: { opacity: 0, scale: 0.8 },
                      className: "inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-medium glass neon-glow text-blue-300",
                      children: [
                        tag,
                        /* @__PURE__ */ jsxRuntimeExports.jsx(
                          "button",
                          {
                            type: "button",
                            "data-ocid": "login.remove_interest_button",
                            onClick: () => removeInterest(tag),
                            className: "hover:text-white transition-smooth",
                            "aria-label": `Remove ${tag}`,
                            children: /* @__PURE__ */ jsxRuntimeExports.jsx(X, { className: "w-3 h-3" })
                          }
                        )
                      ]
                    },
                    tag
                  )) }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx(
                    "input",
                    {
                      id: "interests",
                      type: "text",
                      "data-ocid": "login.interests_input",
                      value: interestInput,
                      onChange: (e) => setInterestInput(e.target.value),
                      onKeyDown: handleInterestKeyDown,
                      onBlur: () => interestInput.trim() && addInterest(interestInput),
                      disabled: interests.length >= 10,
                      placeholder: interests.length < 10 ? "Type and press Enter or comma…" : "Max interests reached",
                      className: "w-full px-4 py-3 rounded-xl glass text-white placeholder-white/25 text-sm focus:outline-none focus:ring-1 focus:ring-blue-500/50 focus:bg-white/8 transition-smooth disabled:opacity-40"
                    }
                  ),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex flex-wrap gap-1.5 mt-1", children: INTEREST_SUGGESTIONS.filter((s) => !interests.includes(s)).slice(0, 6).map((s) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
                    "button",
                    {
                      type: "button",
                      onClick: () => addInterest(s),
                      disabled: interests.length >= 10,
                      className: "px-2.5 py-1 rounded-full text-xs glass-sm text-white/40 hover:text-white/70 hover:bg-white/8 transition-smooth disabled:opacity-30",
                      children: [
                        "+ ",
                        s
                      ]
                    },
                    s
                  )) })
                ] }),
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-col gap-2", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(
                    "label",
                    {
                      className: "text-xs font-semibold text-white/60 uppercase tracking-wider",
                      htmlFor: "country",
                      children: "Country"
                    }
                  ),
                  /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "relative", children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx(Globe, { className: "absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-white/30 pointer-events-none" }),
                    /* @__PURE__ */ jsxRuntimeExports.jsx(
                      "select",
                      {
                        id: "country",
                        "data-ocid": "login.country_select",
                        value: country,
                        onChange: (e) => setCountry(e.target.value),
                        className: "w-full pl-10 pr-4 py-3 rounded-xl glass text-white text-sm bg-transparent appearance-none focus:outline-none focus:ring-1 focus:ring-blue-500/50 transition-smooth cursor-pointer",
                        children: COUNTRIES.map((c) => /* @__PURE__ */ jsxRuntimeExports.jsx(
                          "option",
                          {
                            value: c,
                            className: "bg-[#0d0d14] text-white",
                            children: c
                          },
                          c
                        ))
                      }
                    )
                  ] })
                ] }),
                /* @__PURE__ */ jsxRuntimeExports.jsxs(
                  "button",
                  {
                    type: "button",
                    "data-ocid": "login.submit_button",
                    onClick: handleSubmit,
                    disabled: !displayName.trim() || registerUser.isPending,
                    className: "group relative w-full mt-2 py-4 rounded-2xl font-semibold text-sm text-white gradient-neon neon-glow transition-smooth hover:shadow-[0_0_30px_rgba(59,130,246,0.5)] disabled:opacity-50 disabled:cursor-not-allowed overflow-hidden",
                    children: [
                      registerUser.isPending ? /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "flex items-center justify-center gap-2", children: [
                        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-4 h-4 rounded-full border-2 border-white border-t-transparent animate-spin" }),
                        "Setting up…"
                      ] }) : /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "flex items-center justify-center gap-2", children: [
                        /* @__PURE__ */ jsxRuntimeExports.jsx(Sparkles, { className: "w-4 h-4" }),
                        "Start Exploring"
                      ] }),
                      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "absolute inset-0 bg-white/0 group-hover:bg-white/5 transition-smooth" })
                    ]
                  }
                ),
                registerUser.isError && /* @__PURE__ */ jsxRuntimeExports.jsx(
                  "p",
                  {
                    "data-ocid": "login.error_state",
                    className: "text-xs text-red-400 text-center",
                    children: "Something went wrong. Please try again."
                  }
                ),
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  "button",
                  {
                    type: "button",
                    "data-ocid": "login.back_button",
                    onClick: () => setPhase("auth"),
                    className: "text-xs text-white/30 hover:text-white/60 text-center transition-smooth",
                    children: "← Back to sign in"
                  }
                )
              ] })
            ]
          },
          "profile"
        )
      ] })
    ] })
  ] });
}
export {
  LoginPage as default
};
