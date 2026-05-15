import { c as createLucideIcon, r as resolveElements, a as reactExports, u as useNavigate, j as jsxRuntimeExports, m as motion, C as Crown, L as Link, S as Shield, A as AnimatePresence } from "./index-Dqk2AH9K.js";
import { P as ParticleField, G as Globe } from "./ParticleField-BXSyvEda.js";
import { S as Star } from "./star-BXVPcfME.js";
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode$5 = [["path", { d: "m6 9 6 6 6-6", key: "qrunsl" }]];
const ChevronDown = createLucideIcon("chevron-down", __iconNode$5);
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode$4 = [
  ["path", { d: "M7.9 20A9 9 0 1 0 4 16.1L2 22Z", key: "vv11sd" }]
];
const MessageCircle = createLucideIcon("message-circle", __iconNode$4);
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode$3 = [
  ["rect", { width: "14", height: "20", x: "5", y: "2", rx: "2", ry: "2", key: "1yt0o3" }],
  ["path", { d: "M12 18h.01", key: "mhygvu" }]
];
const Smartphone = createLucideIcon("smartphone", __iconNode$3);
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode$2 = [
  [
    "path",
    {
      d: "M12.586 2.586A2 2 0 0 0 11.172 2H4a2 2 0 0 0-2 2v7.172a2 2 0 0 0 .586 1.414l8.704 8.704a2.426 2.426 0 0 0 3.42 0l6.58-6.58a2.426 2.426 0 0 0 0-3.42z",
      key: "vktsd0"
    }
  ],
  ["circle", { cx: "7.5", cy: "7.5", r: ".5", fill: "currentColor", key: "kqv944" }]
];
const Tag = createLucideIcon("tag", __iconNode$2);
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode$1 = [
  [
    "path",
    {
      d: "M22 4s-.7 2.1-2 3.4c1.6 10-9.4 17.3-18 11.6 2.2.1 4.4-.6 6-2C3 15.5.5 9.6 3 5c2.2 2.6 5.6 4.1 9 4-.9-4.2 4-6.6 7-3.8 1.1 0 3-1.2 3-1.2z",
      key: "pff0z6"
    }
  ]
];
const Twitter = createLucideIcon("twitter", __iconNode$1);
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode = [
  [
    "path",
    {
      d: "m16 13 5.223 3.482a.5.5 0 0 0 .777-.416V7.87a.5.5 0 0 0-.752-.432L16 10.5",
      key: "ftymec"
    }
  ],
  ["rect", { x: "2", y: "6", width: "14", height: "12", rx: "2", key: "158x01" }]
];
const Video = createLucideIcon("video", __iconNode);
const thresholds = {
  some: 0,
  all: 1
};
function inView(elementOrSelector, onStart, { root, margin: rootMargin, amount = "some" } = {}) {
  const elements = resolveElements(elementOrSelector);
  const activeIntersections = /* @__PURE__ */ new WeakMap();
  const onIntersectionChange = (entries) => {
    entries.forEach((entry) => {
      const onEnd = activeIntersections.get(entry.target);
      if (entry.isIntersecting === Boolean(onEnd))
        return;
      if (entry.isIntersecting) {
        const newOnEnd = onStart(entry.target, entry);
        if (typeof newOnEnd === "function") {
          activeIntersections.set(entry.target, newOnEnd);
        } else {
          observer.unobserve(entry.target);
        }
      } else if (typeof onEnd === "function") {
        onEnd(entry);
        activeIntersections.delete(entry.target);
      }
    });
  };
  const observer = new IntersectionObserver(onIntersectionChange, {
    root,
    rootMargin,
    threshold: typeof amount === "number" ? amount : thresholds[amount]
  });
  elements.forEach((element) => observer.observe(element));
  return () => observer.disconnect();
}
function useInView(ref, { root, margin, amount, once = false, initial = false } = {}) {
  const [isInView, setInView] = reactExports.useState(initial);
  reactExports.useEffect(() => {
    if (!ref.current || once && isInView)
      return;
    const onEnter = () => {
      setInView(true);
      return once ? void 0 : () => setInView(false);
    };
    const options = {
      root: root && root.current || void 0,
      margin,
      amount
    };
    return inView(ref.current, onEnter, options);
  }, [root, ref, margin, once, amount]);
  return isInView;
}
function FeatureCard({
  icon,
  title,
  description,
  delay = 0
}) {
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
    motion.div,
    {
      className: "glass-card p-6 flex flex-col gap-4 group cursor-default",
      initial: { opacity: 0, y: 30 },
      whileInView: { opacity: 1, y: 0 },
      viewport: { once: true },
      transition: { duration: 0.5, delay, ease: "easeOut" },
      whileHover: { scale: 1.03, y: -4 },
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-12 h-12 rounded-xl gradient-neon flex items-center justify-center neon-glow group-hover:scale-110 transition-smooth", children: icon }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "text-foreground font-semibold text-lg", children: title }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-muted-foreground text-sm leading-relaxed", children: description })
      ]
    }
  );
}
function TestimonialCard({
  name,
  flag,
  stars,
  quote,
  initials,
  avatarColor,
  delay = 0
}) {
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
    motion.div,
    {
      className: "glass-card p-6 flex flex-col gap-4",
      initial: { opacity: 0, y: 30 },
      whileInView: { opacity: 1, y: 0 },
      viewport: { once: true },
      transition: { duration: 0.5, delay, ease: "easeOut" },
      whileHover: { y: -4 },
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-3", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "div",
            {
              className: "w-10 h-10 rounded-full flex items-center justify-center text-sm font-bold text-white",
              style: { background: avatarColor },
              children: initials
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-1", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-foreground font-medium text-sm", children: name }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: flag })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex gap-0.5 mt-0.5", children: [1, 2, 3, 4, 5].map((n) => /* @__PURE__ */ jsxRuntimeExports.jsx(
              Star,
              {
                size: 12,
                className: n <= stars ? "fill-yellow-400 text-yellow-400" : "text-muted-foreground"
              },
              n
            )) })
          ] })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-muted-foreground text-sm leading-relaxed italic", children: [
          "“",
          quote,
          "”"
        ] })
      ]
    }
  );
}
function StatCounter({
  value,
  label,
  suffix = "",
  prefix = "",
  decimals = 0
}) {
  const [count, setCount] = reactExports.useState(0);
  const ref = reactExports.useRef(null);
  const inView2 = useInView(ref, { once: true, margin: "-80px" });
  reactExports.useEffect(() => {
    if (!inView2) return;
    let start = 0;
    const duration = 2e3;
    const step = 16;
    const increment = value / (duration / step);
    const timer = setInterval(() => {
      start += increment;
      if (start >= value) {
        setCount(value);
        clearInterval(timer);
      } else {
        setCount(Number.parseFloat(start.toFixed(decimals)));
      }
    }, step);
    return () => clearInterval(timer);
  }, [inView2, value, decimals]);
  const display = decimals > 0 ? count.toFixed(decimals) : Math.floor(count).toLocaleString();
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { ref, className: "flex flex-col items-center gap-1", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "gradient-text font-bold text-4xl md:text-5xl", children: [
      prefix,
      display,
      suffix
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-muted-foreground text-sm tracking-wide", children: label })
  ] });
}
function FAQItem({ question, answer, index }) {
  const [open, setOpen] = reactExports.useState(false);
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
    motion.div,
    {
      className: "glass rounded-xl overflow-hidden",
      initial: { opacity: 0, x: -20 },
      whileInView: { opacity: 1, x: 0 },
      viewport: { once: true },
      transition: { duration: 0.4, delay: index * 0.07 },
      "data-ocid": `faq.item.${index + 1}`,
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs(
          "button",
          {
            type: "button",
            className: "w-full flex items-center justify-between px-6 py-4 text-left group",
            onClick: () => setOpen(!open),
            "aria-expanded": open,
            "data-ocid": `faq.toggle.${index + 1}`,
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-foreground font-medium pr-4", children: question }),
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                motion.span,
                {
                  animate: { rotate: open ? 180 : 0 },
                  transition: { duration: 0.25 },
                  className: "text-muted-foreground shrink-0",
                  children: /* @__PURE__ */ jsxRuntimeExports.jsx(ChevronDown, { size: 18 })
                }
              )
            ]
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsx(AnimatePresence, { initial: false, children: open && /* @__PURE__ */ jsxRuntimeExports.jsx(
          motion.div,
          {
            initial: { height: 0, opacity: 0 },
            animate: { height: "auto", opacity: 1 },
            exit: { height: 0, opacity: 0 },
            transition: { duration: 0.3, ease: "easeInOut" },
            className: "overflow-hidden",
            children: /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "px-6 pb-4 text-muted-foreground text-sm leading-relaxed", children: answer })
          },
          "content"
        ) })
      ]
    }
  );
}
function HeroStat({ value, label }) {
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-col items-center gap-0.5", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "gradient-text font-bold text-xl", children: value }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-muted-foreground text-xs", children: label })
  ] });
}
function LandingPage() {
  const navigate = useNavigate();
  const features = [
    {
      icon: /* @__PURE__ */ jsxRuntimeExports.jsx(Video, { size: 22, className: "text-white" }),
      title: "Video Chat",
      description: "Crystal clear HD video with advanced WebRTC technology for seamless connections."
    },
    {
      icon: /* @__PURE__ */ jsxRuntimeExports.jsx(MessageCircle, { size: 22, className: "text-white" }),
      title: "Text Chat",
      description: "Real-time messaging with emoji support and instant file sharing."
    },
    {
      icon: /* @__PURE__ */ jsxRuntimeExports.jsx(Tag, { size: 22, className: "text-white" }),
      title: "Interest Matching",
      description: "Connect with people who share your passions and spark real conversations."
    },
    {
      icon: /* @__PURE__ */ jsxRuntimeExports.jsx(Shield, { size: 22, className: "text-white" }),
      title: "Safe & Secure",
      description: "End-to-end encrypted connections protect your privacy at every step."
    },
    {
      icon: /* @__PURE__ */ jsxRuntimeExports.jsx(Globe, { size: 22, className: "text-white" }),
      title: "Global Reach",
      description: "Meet strangers from 180+ countries — discover the world from your screen."
    },
    {
      icon: /* @__PURE__ */ jsxRuntimeExports.jsx(Smartphone, { size: 22, className: "text-white" }),
      title: "Mobile Ready",
      description: "Chat anywhere with our fully mobile-optimized, touch-friendly experience."
    }
  ];
  const testimonials = [
    {
      initials: "AM",
      avatarColor: "linear-gradient(135deg,#3b82f6,#8b5cf6)",
      name: "Alex M.",
      flag: "🇺🇸",
      stars: 5,
      quote: "StrangerWave completely changed how I meet people online. The video quality is incredible and I've made lifelong friends!"
    },
    {
      initials: "SK",
      avatarColor: "linear-gradient(135deg,#a855f7,#ec4899)",
      name: "Sarah K.",
      flag: "🇬🇧",
      stars: 5,
      quote: "I've met so many amazing people from around the world. The interest matching is spot on — feels like it reads your mind."
    },
    {
      initials: "MR",
      avatarColor: "linear-gradient(135deg,#22d3ee,#3b82f6)",
      name: "Marco R.",
      flag: "🇧🇷",
      stars: 4,
      quote: "Best random chat app I've used. Clean interface, great matching algorithm, and zero creepy vibes. Highly recommend."
    }
  ];
  const faqs = [
    {
      question: "Is StrangerWave free to use?",
      answer: "Yes! All core features are free forever. Premium unlocks advanced features like gender filters, HD 1080p streaming, and the ability to reconnect with past matches."
    },
    {
      question: "Is it safe?",
      answer: "Absolutely. We use end-to-end encryption, active AI moderation, and a dedicated safety team to keep the platform safe and welcoming for everyone."
    },
    {
      question: "Can I use it on mobile?",
      answer: "Yes, StrangerWave is fully optimized for mobile browsers. No app download needed — just open the site and start chatting."
    },
    {
      question: "How does interest matching work?",
      answer: "Enter your interests as tags when you start a session. Our algorithm prioritizes connecting you with users who share those interests for more meaningful conversations."
    },
    {
      question: "What countries are supported?",
      answer: "StrangerWave is available in 180+ countries worldwide. Country and language filters are available for Premium members."
    }
  ];
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "min-h-screen bg-[#0a0a0f] text-foreground overflow-x-hidden", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs(
      "section",
      {
        className: "relative min-h-screen flex flex-col items-center justify-center overflow-hidden",
        "data-ocid": "hero.section",
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "div",
            {
              className: "absolute inset-0 bg-cover bg-center opacity-20",
              style: {
                backgroundImage: "url('/assets/generated/hero-bg.dim_1920x1080.jpg')"
              },
              "aria-hidden": "true"
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "div",
            {
              className: "absolute inset-0",
              style: {
                background: "radial-gradient(ellipse 80% 60% at 50% 0%, oklch(0.2 0.12 250 / 0.5) 0%, transparent 70%), radial-gradient(ellipse 60% 50% at 80% 80%, oklch(0.15 0.1 280 / 0.4) 0%, transparent 65%), #0a0a0f"
              },
              "aria-hidden": "true"
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            motion.div,
            {
              className: "absolute rounded-full blur-[100px] pointer-events-none",
              style: {
                width: 600,
                height: 600,
                left: "-10%",
                top: "5%",
                background: "oklch(0.6 0.2 250 / 0.12)"
              },
              animate: { scale: [1, 1.15, 1], opacity: [0.4, 0.7, 0.4] },
              transition: {
                duration: 9,
                repeat: Number.POSITIVE_INFINITY,
                ease: "easeInOut"
              },
              "aria-hidden": "true"
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            motion.div,
            {
              className: "absolute rounded-full blur-[120px] pointer-events-none",
              style: {
                width: 500,
                height: 500,
                right: "-8%",
                bottom: "10%",
                background: "oklch(0.4 0.15 280 / 0.15)"
              },
              animate: { scale: [1, 1.2, 1], opacity: [0.3, 0.6, 0.3] },
              transition: {
                duration: 11,
                repeat: Number.POSITIVE_INFINITY,
                ease: "easeInOut",
                delay: 3
              },
              "aria-hidden": "true"
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsx(ParticleField, { count: 30 }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "relative z-10 flex flex-col items-center text-center px-6 max-w-4xl mx-auto gap-6", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              motion.div,
              {
                initial: { opacity: 0, y: -16 },
                animate: { opacity: 1, y: 0 },
                transition: { duration: 0.6 },
                children: /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "inline-flex items-center gap-2 glass px-4 py-1.5 rounded-full text-xs font-medium text-blue-300 mb-2", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "w-1.5 h-1.5 rounded-full bg-blue-400 animate-pulse" }),
                  "Live — 50K+ Online Now"
                ] })
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsxs(
              motion.h1,
              {
                className: "font-display font-extrabold text-5xl md:text-7xl leading-[1.08] tracking-tight",
                initial: { opacity: 0, y: 20 },
                animate: { opacity: 1, y: 0 },
                transition: { duration: 0.7, delay: 0.1 },
                children: [
                  "Meet Strangers.",
                  /* @__PURE__ */ jsxRuntimeExports.jsx("br", {}),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "gradient-text", children: "Make Connections." })
                ]
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              motion.p,
              {
                className: "text-muted-foreground text-lg md:text-xl max-w-xl leading-relaxed",
                initial: { opacity: 0, y: 20 },
                animate: { opacity: 1, y: 0 },
                transition: { duration: 0.7, delay: 0.2 },
                children: "Connect with people worldwide through HD video chat. Safe, fun, and instant."
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsxs(
              motion.div,
              {
                className: "flex flex-col sm:flex-row gap-4 mt-2",
                initial: { opacity: 0, y: 20 },
                animate: { opacity: 1, y: 0 },
                transition: { duration: 0.7, delay: 0.3 },
                children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(
                    "button",
                    {
                      type: "button",
                      className: "gradient-neon neon-glow px-8 py-3.5 rounded-xl font-semibold text-white transition-smooth hover:scale-105 hover:brightness-110",
                      onClick: () => navigate({ to: "/chat" }),
                      "data-ocid": "hero.start_button",
                      children: "Start Chatting Free"
                    }
                  ),
                  /* @__PURE__ */ jsxRuntimeExports.jsx(
                    "button",
                    {
                      type: "button",
                      className: "glass px-8 py-3.5 rounded-xl font-semibold text-foreground transition-smooth hover:scale-105 hover:bg-white/10",
                      onClick: () => {
                        var _a;
                        (_a = document.getElementById("features")) == null ? void 0 : _a.scrollIntoView({ behavior: "smooth" });
                      },
                      "data-ocid": "hero.learn_more_button",
                      children: "Learn More"
                    }
                  )
                ]
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsxs(
              motion.div,
              {
                className: "flex items-center gap-8 mt-4 glass px-6 py-3 rounded-2xl",
                initial: { opacity: 0, y: 20 },
                animate: { opacity: 1, y: 0 },
                transition: { duration: 0.7, delay: 0.4 },
                children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(HeroStat, { value: "50K+", label: "Online Now" }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-px h-8 bg-white/10" }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx(HeroStat, { value: "2M+", label: "Chats Today" }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-px h-8 bg-white/10" }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx(HeroStat, { value: "180+", label: "Countries" })
                ]
              }
            )
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            motion.div,
            {
              className: "absolute bottom-8 flex flex-col items-center gap-1 text-muted-foreground",
              initial: { opacity: 0 },
              animate: { opacity: 1 },
              transition: { delay: 1.2 },
              children: /* @__PURE__ */ jsxRuntimeExports.jsx(
                motion.div,
                {
                  animate: { y: [0, 8, 0] },
                  transition: {
                    duration: 1.8,
                    repeat: Number.POSITIVE_INFINITY,
                    ease: "easeInOut"
                  },
                  children: /* @__PURE__ */ jsxRuntimeExports.jsx(ChevronDown, { size: 20 })
                }
              )
            }
          )
        ]
      }
    ),
    /* @__PURE__ */ jsxRuntimeExports.jsx(
      "section",
      {
        id: "features",
        className: "py-24 px-6",
        "data-ocid": "features.section",
        children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "max-w-6xl mx-auto", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs(
            motion.div,
            {
              className: "text-center mb-14",
              initial: { opacity: 0, y: 24 },
              whileInView: { opacity: 1, y: 0 },
              viewport: { once: true },
              transition: { duration: 0.5 },
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsxs("h2", { className: "font-display font-bold text-4xl md:text-5xl", children: [
                  "Everything You ",
                  /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "gradient-text", children: "Need" })
                ] }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-24 h-1 rounded-full gradient-neon mx-auto mt-4" }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-muted-foreground mt-4 max-w-md mx-auto", children: "All the tools for meaningful, safe, and exciting connections — built in from day one." })
              ]
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5", children: features.map((f, i) => /* @__PURE__ */ jsxRuntimeExports.jsx(FeatureCard, { ...f, delay: i * 0.08 }, f.title)) })
        ] })
      }
    ),
    /* @__PURE__ */ jsxRuntimeExports.jsx(
      "section",
      {
        className: "py-24 px-6 bg-white/[0.02]",
        "data-ocid": "how_it_works.section",
        children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "max-w-4xl mx-auto", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs(
            motion.div,
            {
              className: "text-center mb-14",
              initial: { opacity: 0, y: 24 },
              whileInView: { opacity: 1, y: 0 },
              viewport: { once: true },
              transition: { duration: 0.5 },
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsxs("h2", { className: "font-display font-bold text-4xl md:text-5xl", children: [
                  "How It ",
                  /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "gradient-text", children: "Works" })
                ] }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-24 h-1 rounded-full gradient-neon mx-auto mt-4" })
              ]
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex flex-col md:flex-row items-center md:items-start gap-0 md:gap-0", children: [
            {
              step: "01",
              title: "Set Your Interests",
              desc: "Add tags like music, gaming, or travel to get matched with like-minded strangers."
            },
            {
              step: "02",
              title: "Start Searching",
              desc: "One click activates our real-time matchmaking engine — global and instant."
            },
            {
              step: "03",
              title: "Start Chatting",
              desc: "HD video + live text chat launch immediately. No setup, no friction."
            }
          ].map((item, i) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
            "div",
            {
              className: "flex flex-col md:flex-row items-center flex-1 w-full",
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsxs(
                  motion.div,
                  {
                    className: "flex flex-col items-center text-center px-6 py-6 glass-card rounded-2xl flex-1",
                    initial: { opacity: 0, y: 30 },
                    whileInView: { opacity: 1, y: 0 },
                    viewport: { once: true },
                    transition: { duration: 0.5, delay: i * 0.15 },
                    children: [
                      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-14 h-14 rounded-full gradient-neon neon-glow flex items-center justify-center font-bold text-white text-lg mb-4", children: item.step }),
                      /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "text-foreground font-semibold text-lg mb-2", children: item.title }),
                      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-muted-foreground text-sm leading-relaxed", children: item.desc })
                    ]
                  }
                ),
                i < 2 && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "hidden md:flex items-center mx-2", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-12 border-t-2 border-dashed border-white/20" }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-2 h-2 rounded-full bg-blue-500/60" })
                ] })
              ]
            },
            item.step
          )) })
        ] })
      }
    ),
    /* @__PURE__ */ jsxRuntimeExports.jsx(
      "section",
      {
        className: "py-24 px-6",
        style: {
          background: "linear-gradient(135deg, oklch(0.1 0.04 250 / 0.8) 0%, oklch(0.08 0.03 280 / 0.9) 100%)"
        },
        "data-ocid": "stats.section",
        children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "max-w-4xl mx-auto", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs(
            motion.h2,
            {
              className: "text-center font-display font-bold text-4xl md:text-5xl mb-14",
              initial: { opacity: 0 },
              whileInView: { opacity: 1 },
              viewport: { once: true },
              transition: { duration: 0.5 },
              children: [
                "Trusted by ",
                /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "gradient-text", children: "Millions" })
              ]
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid grid-cols-2 md:grid-cols-4 gap-10", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(StatCounter, { value: 5e4, suffix: "+", label: "Active Users" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(StatCounter, { value: 5e6, suffix: "+", label: "Chats Completed" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(StatCounter, { value: 180, suffix: "+", label: "Countries Reached" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              StatCounter,
              {
                value: 4.8,
                suffix: "/5",
                label: "User Rating",
                decimals: 1
              }
            )
          ] })
        ] })
      }
    ),
    /* @__PURE__ */ jsxRuntimeExports.jsx("section", { className: "py-24 px-6", "data-ocid": "testimonials.section", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "max-w-5xl mx-auto", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs(
        motion.div,
        {
          className: "text-center mb-14",
          initial: { opacity: 0, y: 24 },
          whileInView: { opacity: 1, y: 0 },
          viewport: { once: true },
          transition: { duration: 0.5 },
          children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("h2", { className: "font-display font-bold text-4xl md:text-5xl", children: [
              "What People ",
              /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "gradient-text", children: "Say" })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-24 h-1 rounded-full gradient-neon mx-auto mt-4" })
          ]
        }
      ),
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "grid grid-cols-1 md:grid-cols-3 gap-5", children: testimonials.map((t, i) => /* @__PURE__ */ jsxRuntimeExports.jsx(TestimonialCard, { ...t, delay: i * 0.1 }, t.name)) })
    ] }) }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs(
      "section",
      {
        className: "py-24 px-6 relative overflow-hidden",
        style: {
          background: "radial-gradient(ellipse 100% 80% at 50% 50%, oklch(0.15 0.1 250 / 0.5) 0%, #0a0a0f 70%)"
        },
        "data-ocid": "premium.section",
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            motion.div,
            {
              className: "absolute inset-0 rounded-full blur-[150px] pointer-events-none mx-auto",
              style: {
                width: 700,
                height: 400,
                top: "10%",
                left: "15%",
                background: "oklch(0.6 0.2 250 / 0.08)"
              },
              animate: { scale: [1, 1.1, 1] },
              transition: {
                duration: 8,
                repeat: Number.POSITIVE_INFINITY,
                ease: "easeInOut"
              },
              "aria-hidden": "true"
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "max-w-2xl mx-auto text-center relative z-10", children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
            motion.div,
            {
              initial: { opacity: 0, y: 24 },
              whileInView: { opacity: 1, y: 0 },
              viewport: { once: true },
              transition: { duration: 0.5 },
              className: "flex flex-col items-center gap-6",
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-14 h-14 rounded-2xl gradient-neon neon-glow flex items-center justify-center", children: /* @__PURE__ */ jsxRuntimeExports.jsx(Crown, { size: 26, className: "text-white" }) }),
                /* @__PURE__ */ jsxRuntimeExports.jsxs("h2", { className: "font-display font-bold text-4xl md:text-5xl", children: [
                  "Go ",
                  /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "gradient-text", children: "Premium" })
                ] }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-muted-foreground", children: "Unlock the full StrangerWave experience with exclusive features." }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("ul", { className: "flex flex-col gap-3 text-left", children: [
                  "Gender filter for targeted matching",
                  "HD 1080p ultra-smooth streaming",
                  "Reconnect with your favourite strangers"
                ].map((benefit) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
                  "li",
                  {
                    className: "flex items-center gap-3 text-foreground/90",
                    children: [
                      /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "w-5 h-5 rounded-full gradient-neon flex items-center justify-center text-white text-xs font-bold shrink-0", children: "✓" }),
                      benefit
                    ]
                  },
                  benefit
                )) }),
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  Link,
                  {
                    to: "/premium",
                    className: "gradient-neon neon-glow px-8 py-3.5 rounded-xl font-semibold text-white transition-smooth hover:scale-105 hover:brightness-110 inline-block",
                    "data-ocid": "premium.cta_button",
                    children: "View Premium Plans"
                  }
                )
              ]
            }
          ) })
        ]
      }
    ),
    /* @__PURE__ */ jsxRuntimeExports.jsx("section", { className: "py-24 px-6 bg-white/[0.015]", "data-ocid": "faq.section", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "max-w-2xl mx-auto", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs(
        motion.div,
        {
          className: "text-center mb-12",
          initial: { opacity: 0, y: 24 },
          whileInView: { opacity: 1, y: 0 },
          viewport: { once: true },
          transition: { duration: 0.5 },
          children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("h2", { className: "font-display font-bold text-4xl md:text-5xl", children: [
              "Frequently ",
              /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "gradient-text", children: "Asked" })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-24 h-1 rounded-full gradient-neon mx-auto mt-4" })
          ]
        }
      ),
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex flex-col gap-3", children: faqs.map((faq, i) => /* @__PURE__ */ jsxRuntimeExports.jsx(FAQItem, { ...faq, index: i }, faq.question)) })
    ] }) }),
    /* @__PURE__ */ jsxRuntimeExports.jsx(
      "footer",
      {
        className: "glass-sm border-t border-white/5 py-12 px-6",
        "data-ocid": "footer.section",
        children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "max-w-5xl mx-auto", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-col md:flex-row items-center md:items-start justify-between gap-8", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-col items-center md:items-start gap-2", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-8 h-8 rounded-lg gradient-neon neon-glow flex items-center justify-center", children: /* @__PURE__ */ jsxRuntimeExports.jsx(Video, { size: 16, className: "text-white" }) }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-display font-bold text-foreground text-lg", children: "StrangerWave" })
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-muted-foreground text-sm", children: "Connect with the world" })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("nav", { className: "flex flex-wrap justify-center md:justify-end gap-x-6 gap-y-2", children: [
              { label: "Home", to: "/" },
              { label: "Premium", to: "/premium" },
              { label: "Terms", to: "/terms" },
              { label: "Privacy", to: "/privacy" }
            ].map((link) => /* @__PURE__ */ jsxRuntimeExports.jsx(
              Link,
              {
                to: link.to,
                className: "text-muted-foreground hover:text-foreground text-sm transition-colors duration-200",
                "data-ocid": `footer.${link.label.toLowerCase()}_link`,
                children: link.label
              },
              link.label
            )) })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "border-t border-white/5 mt-8 pt-8 flex flex-col md:flex-row items-center justify-between gap-4", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-muted-foreground text-xs", children: [
              "© ",
              (/* @__PURE__ */ new Date()).getFullYear(),
              " StrangerWave. All rights reserved."
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-3", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                "button",
                {
                  type: "button",
                  className: "glass w-8 h-8 rounded-lg flex items-center justify-center text-muted-foreground hover:text-foreground transition-smooth hover:scale-110",
                  "aria-label": "Twitter",
                  children: /* @__PURE__ */ jsxRuntimeExports.jsx(Twitter, { size: 14 })
                }
              ),
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                "a",
                {
                  href: `https://caffeine.ai?utm_source=caffeine-footer&utm_medium=referral&utm_content=${encodeURIComponent(typeof window !== "undefined" ? window.location.hostname : "")}`,
                  target: "_blank",
                  rel: "noopener noreferrer",
                  className: "text-muted-foreground text-xs hover:text-foreground transition-colors duration-200",
                  children: "Built with caffeine.ai"
                }
              )
            ] })
          ] })
        ] })
      }
    )
  ] });
}
export {
  LandingPage as default
};
