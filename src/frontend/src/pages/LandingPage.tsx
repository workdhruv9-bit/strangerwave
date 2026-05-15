import { ParticleField } from "@/components/ParticleField";
import { Link, useNavigate } from "@tanstack/react-router";
import {
  ChevronDown,
  Crown,
  Globe,
  MessageCircle,
  Shield,
  Smartphone,
  Star,
  Tag,
  Twitter,
  Video,
} from "lucide-react";
import { AnimatePresence, motion, useInView } from "motion/react";
import { useEffect, useRef, useState } from "react";

// ─── Feature Card ───────────────────────────────────────────────
interface FeatureCardProps {
  icon: React.ReactNode;
  title: string;
  description: string;
  delay?: number;
}
function FeatureCard({
  icon,
  title,
  description,
  delay = 0,
}: FeatureCardProps) {
  return (
    <motion.div
      className="glass-card p-6 flex flex-col gap-4 group cursor-default"
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5, delay, ease: "easeOut" }}
      whileHover={{ scale: 1.03, y: -4 }}
    >
      <div className="w-12 h-12 rounded-xl gradient-neon flex items-center justify-center neon-glow group-hover:scale-110 transition-smooth">
        {icon}
      </div>
      <h3 className="text-foreground font-semibold text-lg">{title}</h3>
      <p className="text-muted-foreground text-sm leading-relaxed">
        {description}
      </p>
    </motion.div>
  );
}

// ─── Testimonial Card ────────────────────────────────────────────
interface TestimonialCardProps {
  name: string;
  flag: string;
  stars: number;
  quote: string;
  initials: string;
  avatarColor: string;
  delay?: number;
}
function TestimonialCard({
  name,
  flag,
  stars,
  quote,
  initials,
  avatarColor,
  delay = 0,
}: TestimonialCardProps) {
  return (
    <motion.div
      className="glass-card p-6 flex flex-col gap-4"
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5, delay, ease: "easeOut" }}
      whileHover={{ y: -4 }}
    >
      <div className="flex items-center gap-3">
        <div
          className="w-10 h-10 rounded-full flex items-center justify-center text-sm font-bold text-white"
          style={{ background: avatarColor }}
        >
          {initials}
        </div>
        <div>
          <div className="flex items-center gap-1">
            <span className="text-foreground font-medium text-sm">{name}</span>
            <span>{flag}</span>
          </div>
          <div className="flex gap-0.5 mt-0.5">
            {[1, 2, 3, 4, 5].map((n) => (
              <Star
                key={n}
                size={12}
                className={
                  n <= stars
                    ? "fill-yellow-400 text-yellow-400"
                    : "text-muted-foreground"
                }
              />
            ))}
          </div>
        </div>
      </div>
      <p className="text-muted-foreground text-sm leading-relaxed italic">
        &ldquo;{quote}&rdquo;
      </p>
    </motion.div>
  );
}

// ─── Stat Counter ────────────────────────────────────────────────
interface StatCounterProps {
  value: number;
  label: string;
  suffix?: string;
  prefix?: string;
  decimals?: number;
}
function StatCounter({
  value,
  label,
  suffix = "",
  prefix = "",
  decimals = 0,
}: StatCounterProps) {
  const [count, setCount] = useState(0);
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });

  useEffect(() => {
    if (!inView) return;
    let start = 0;
    const duration = 2000;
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
  }, [inView, value, decimals]);

  const display =
    decimals > 0 ? count.toFixed(decimals) : Math.floor(count).toLocaleString();

  return (
    <div ref={ref} className="flex flex-col items-center gap-1">
      <span className="gradient-text font-bold text-4xl md:text-5xl">
        {prefix}
        {display}
        {suffix}
      </span>
      <span className="text-muted-foreground text-sm tracking-wide">
        {label}
      </span>
    </div>
  );
}

// ─── FAQ Item ────────────────────────────────────────────────────
interface FAQItemProps {
  question: string;
  answer: string;
  index: number;
}
function FAQItem({ question, answer, index }: FAQItemProps) {
  const [open, setOpen] = useState(false);
  return (
    <motion.div
      className="glass rounded-xl overflow-hidden"
      initial={{ opacity: 0, x: -20 }}
      whileInView={{ opacity: 1, x: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.4, delay: index * 0.07 }}
      data-ocid={`faq.item.${index + 1}`}
    >
      <button
        type="button"
        className="w-full flex items-center justify-between px-6 py-4 text-left group"
        onClick={() => setOpen(!open)}
        aria-expanded={open}
        data-ocid={`faq.toggle.${index + 1}`}
      >
        <span className="text-foreground font-medium pr-4">{question}</span>
        <motion.span
          animate={{ rotate: open ? 180 : 0 }}
          transition={{ duration: 0.25 }}
          className="text-muted-foreground shrink-0"
        >
          <ChevronDown size={18} />
        </motion.span>
      </button>
      <AnimatePresence initial={false}>
        {open && (
          <motion.div
            key="content"
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.3, ease: "easeInOut" }}
            className="overflow-hidden"
          >
            <p className="px-6 pb-4 text-muted-foreground text-sm leading-relaxed">
              {answer}
            </p>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
}

// ─── Hero Stat ───────────────────────────────────────────────────
interface HeroStatProps {
  value: string;
  label: string;
}
function HeroStat({ value, label }: HeroStatProps) {
  return (
    <div className="flex flex-col items-center gap-0.5">
      <span className="gradient-text font-bold text-xl">{value}</span>
      <span className="text-muted-foreground text-xs">{label}</span>
    </div>
  );
}

// ─── Landing Page ─────────────────────────────────────────────────
export default function LandingPage() {
  const navigate = useNavigate();

  const features = [
    {
      icon: <Video size={22} className="text-white" />,
      title: "Video Chat",
      description:
        "Crystal clear HD video with advanced WebRTC technology for seamless connections.",
    },
    {
      icon: <MessageCircle size={22} className="text-white" />,
      title: "Text Chat",
      description:
        "Real-time messaging with emoji support and instant file sharing.",
    },
    {
      icon: <Tag size={22} className="text-white" />,
      title: "Interest Matching",
      description:
        "Connect with people who share your passions and spark real conversations.",
    },
    {
      icon: <Shield size={22} className="text-white" />,
      title: "Safe & Secure",
      description:
        "End-to-end encrypted connections protect your privacy at every step.",
    },
    {
      icon: <Globe size={22} className="text-white" />,
      title: "Global Reach",
      description:
        "Meet strangers from 180+ countries — discover the world from your screen.",
    },
    {
      icon: <Smartphone size={22} className="text-white" />,
      title: "Mobile Ready",
      description:
        "Chat anywhere with our fully mobile-optimized, touch-friendly experience.",
    },
  ];

  const testimonials = [
    {
      initials: "AM",
      avatarColor: "linear-gradient(135deg,#3b82f6,#8b5cf6)",
      name: "Alex M.",
      flag: "🇺🇸",
      stars: 5,
      quote:
        "StrangerWave completely changed how I meet people online. The video quality is incredible and I've made lifelong friends!",
    },
    {
      initials: "SK",
      avatarColor: "linear-gradient(135deg,#a855f7,#ec4899)",
      name: "Sarah K.",
      flag: "🇬🇧",
      stars: 5,
      quote:
        "I've met so many amazing people from around the world. The interest matching is spot on — feels like it reads your mind.",
    },
    {
      initials: "MR",
      avatarColor: "linear-gradient(135deg,#22d3ee,#3b82f6)",
      name: "Marco R.",
      flag: "🇧🇷",
      stars: 4,
      quote:
        "Best random chat app I've used. Clean interface, great matching algorithm, and zero creepy vibes. Highly recommend.",
    },
  ];

  const faqs = [
    {
      question: "Is StrangerWave free to use?",
      answer:
        "Yes! All core features are free forever. Premium unlocks advanced features like gender filters, HD 1080p streaming, and the ability to reconnect with past matches.",
    },
    {
      question: "Is it safe?",
      answer:
        "Absolutely. We use end-to-end encryption, active AI moderation, and a dedicated safety team to keep the platform safe and welcoming for everyone.",
    },
    {
      question: "Can I use it on mobile?",
      answer:
        "Yes, StrangerWave is fully optimized for mobile browsers. No app download needed — just open the site and start chatting.",
    },
    {
      question: "How does interest matching work?",
      answer:
        "Enter your interests as tags when you start a session. Our algorithm prioritizes connecting you with users who share those interests for more meaningful conversations.",
    },
    {
      question: "What countries are supported?",
      answer:
        "StrangerWave is available in 180+ countries worldwide. Country and language filters are available for Premium members.",
    },
  ];

  return (
    <div className="min-h-screen bg-[#0a0a0f] text-foreground overflow-x-hidden">
      {/* ── HERO ────────────────────────────────────────────────────── */}
      <section
        className="relative min-h-screen flex flex-col items-center justify-center overflow-hidden"
        data-ocid="hero.section"
      >
        {/* Cinematic BG */}
        <div
          className="absolute inset-0 bg-cover bg-center opacity-20"
          style={{
            backgroundImage:
              "url('/assets/generated/hero-bg.dim_1920x1080.jpg')",
          }}
          aria-hidden="true"
        />
        <div
          className="absolute inset-0"
          style={{
            background:
              "radial-gradient(ellipse 80% 60% at 50% 0%, oklch(0.2 0.12 250 / 0.5) 0%, transparent 70%), radial-gradient(ellipse 60% 50% at 80% 80%, oklch(0.15 0.1 280 / 0.4) 0%, transparent 65%), #0a0a0f",
          }}
          aria-hidden="true"
        />

        {/* Glow orbs */}
        <motion.div
          className="absolute rounded-full blur-[100px] pointer-events-none"
          style={{
            width: 600,
            height: 600,
            left: "-10%",
            top: "5%",
            background: "oklch(0.6 0.2 250 / 0.12)",
          }}
          animate={{ scale: [1, 1.15, 1], opacity: [0.4, 0.7, 0.4] }}
          transition={{
            duration: 9,
            repeat: Number.POSITIVE_INFINITY,
            ease: "easeInOut",
          }}
          aria-hidden="true"
        />
        <motion.div
          className="absolute rounded-full blur-[120px] pointer-events-none"
          style={{
            width: 500,
            height: 500,
            right: "-8%",
            bottom: "10%",
            background: "oklch(0.4 0.15 280 / 0.15)",
          }}
          animate={{ scale: [1, 1.2, 1], opacity: [0.3, 0.6, 0.3] }}
          transition={{
            duration: 11,
            repeat: Number.POSITIVE_INFINITY,
            ease: "easeInOut",
            delay: 3,
          }}
          aria-hidden="true"
        />

        <ParticleField count={30} />

        {/* Content */}
        <div className="relative z-10 flex flex-col items-center text-center px-6 max-w-4xl mx-auto gap-6">
          <motion.div
            initial={{ opacity: 0, y: -16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <span className="inline-flex items-center gap-2 glass px-4 py-1.5 rounded-full text-xs font-medium text-blue-300 mb-2">
              <span className="w-1.5 h-1.5 rounded-full bg-blue-400 animate-pulse" />
              Live — 50K+ Online Now
            </span>
          </motion.div>

          <motion.h1
            className="font-display font-extrabold text-5xl md:text-7xl leading-[1.08] tracking-tight"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.1 }}
          >
            Meet Strangers.
            <br />
            <span className="gradient-text">Make Connections.</span>
          </motion.h1>

          <motion.p
            className="text-muted-foreground text-lg md:text-xl max-w-xl leading-relaxed"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.2 }}
          >
            Connect with people worldwide through HD video chat. Safe, fun, and
            instant.
          </motion.p>

          <motion.div
            className="flex flex-col sm:flex-row gap-4 mt-2"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.3 }}
          >
            <button
              type="button"
              className="gradient-neon neon-glow px-8 py-3.5 rounded-xl font-semibold text-white transition-smooth hover:scale-105 hover:brightness-110"
              onClick={() => navigate({ to: "/chat" })}
              data-ocid="hero.start_button"
            >
              Start Chatting Free
            </button>
            <button
              type="button"
              className="glass px-8 py-3.5 rounded-xl font-semibold text-foreground transition-smooth hover:scale-105 hover:bg-white/10"
              onClick={() => {
                document
                  .getElementById("features")
                  ?.scrollIntoView({ behavior: "smooth" });
              }}
              data-ocid="hero.learn_more_button"
            >
              Learn More
            </button>
          </motion.div>

          <motion.div
            className="flex items-center gap-8 mt-4 glass px-6 py-3 rounded-2xl"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.4 }}
          >
            <HeroStat value="50K+" label="Online Now" />
            <div className="w-px h-8 bg-white/10" />
            <HeroStat value="2M+" label="Chats Today" />
            <div className="w-px h-8 bg-white/10" />
            <HeroStat value="180+" label="Countries" />
          </motion.div>
        </div>

        {/* Scroll arrow */}
        <motion.div
          className="absolute bottom-8 flex flex-col items-center gap-1 text-muted-foreground"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.2 }}
        >
          <motion.div
            animate={{ y: [0, 8, 0] }}
            transition={{
              duration: 1.8,
              repeat: Number.POSITIVE_INFINITY,
              ease: "easeInOut",
            }}
          >
            <ChevronDown size={20} />
          </motion.div>
        </motion.div>
      </section>

      {/* ── FEATURES ─────────────────────────────────────────────────── */}
      <section
        id="features"
        className="py-24 px-6"
        data-ocid="features.section"
      >
        <div className="max-w-6xl mx-auto">
          <motion.div
            className="text-center mb-14"
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
          >
            <h2 className="font-display font-bold text-4xl md:text-5xl">
              Everything You <span className="gradient-text">Need</span>
            </h2>
            <div className="w-24 h-1 rounded-full gradient-neon mx-auto mt-4" />
            <p className="text-muted-foreground mt-4 max-w-md mx-auto">
              All the tools for meaningful, safe, and exciting connections —
              built in from day one.
            </p>
          </motion.div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {features.map((f, i) => (
              <FeatureCard key={f.title} {...f} delay={i * 0.08} />
            ))}
          </div>
        </div>
      </section>

      {/* ── HOW IT WORKS ─────────────────────────────────────────────── */}
      <section
        className="py-24 px-6 bg-white/[0.02]"
        data-ocid="how_it_works.section"
      >
        <div className="max-w-4xl mx-auto">
          <motion.div
            className="text-center mb-14"
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
          >
            <h2 className="font-display font-bold text-4xl md:text-5xl">
              How It <span className="gradient-text">Works</span>
            </h2>
            <div className="w-24 h-1 rounded-full gradient-neon mx-auto mt-4" />
          </motion.div>
          <div className="flex flex-col md:flex-row items-center md:items-start gap-0 md:gap-0">
            {[
              {
                step: "01",
                title: "Set Your Interests",
                desc: "Add tags like music, gaming, or travel to get matched with like-minded strangers.",
              },
              {
                step: "02",
                title: "Start Searching",
                desc: "One click activates our real-time matchmaking engine — global and instant.",
              },
              {
                step: "03",
                title: "Start Chatting",
                desc: "HD video + live text chat launch immediately. No setup, no friction.",
              },
            ].map((item, i) => (
              <div
                key={item.step}
                className="flex flex-col md:flex-row items-center flex-1 w-full"
              >
                <motion.div
                  className="flex flex-col items-center text-center px-6 py-6 glass-card rounded-2xl flex-1"
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: i * 0.15 }}
                >
                  <div className="w-14 h-14 rounded-full gradient-neon neon-glow flex items-center justify-center font-bold text-white text-lg mb-4">
                    {item.step}
                  </div>
                  <h3 className="text-foreground font-semibold text-lg mb-2">
                    {item.title}
                  </h3>
                  <p className="text-muted-foreground text-sm leading-relaxed">
                    {item.desc}
                  </p>
                </motion.div>
                {i < 2 && (
                  <div className="hidden md:flex items-center mx-2">
                    <div className="w-12 border-t-2 border-dashed border-white/20" />
                    <div className="w-2 h-2 rounded-full bg-blue-500/60" />
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── STATS ─────────────────────────────────────────────────────── */}
      <section
        className="py-24 px-6"
        style={{
          background:
            "linear-gradient(135deg, oklch(0.1 0.04 250 / 0.8) 0%, oklch(0.08 0.03 280 / 0.9) 100%)",
        }}
        data-ocid="stats.section"
      >
        <div className="max-w-4xl mx-auto">
          <motion.h2
            className="text-center font-display font-bold text-4xl md:text-5xl mb-14"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
          >
            Trusted by <span className="gradient-text">Millions</span>
          </motion.h2>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-10">
            <StatCounter value={50000} suffix="+" label="Active Users" />
            <StatCounter value={5000000} suffix="+" label="Chats Completed" />
            <StatCounter value={180} suffix="+" label="Countries Reached" />
            <StatCounter
              value={4.8}
              suffix="/5"
              label="User Rating"
              decimals={1}
            />
          </div>
        </div>
      </section>

      {/* ── TESTIMONIALS ─────────────────────────────────────────────── */}
      <section className="py-24 px-6" data-ocid="testimonials.section">
        <div className="max-w-5xl mx-auto">
          <motion.div
            className="text-center mb-14"
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
          >
            <h2 className="font-display font-bold text-4xl md:text-5xl">
              What People <span className="gradient-text">Say</span>
            </h2>
            <div className="w-24 h-1 rounded-full gradient-neon mx-auto mt-4" />
          </motion.div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {testimonials.map((t, i) => (
              <TestimonialCard key={t.name} {...t} delay={i * 0.1} />
            ))}
          </div>
        </div>
      </section>

      {/* ── PREMIUM TEASER ───────────────────────────────────────────── */}
      <section
        className="py-24 px-6 relative overflow-hidden"
        style={{
          background:
            "radial-gradient(ellipse 100% 80% at 50% 50%, oklch(0.15 0.1 250 / 0.5) 0%, #0a0a0f 70%)",
        }}
        data-ocid="premium.section"
      >
        <motion.div
          className="absolute inset-0 rounded-full blur-[150px] pointer-events-none mx-auto"
          style={{
            width: 700,
            height: 400,
            top: "10%",
            left: "15%",
            background: "oklch(0.6 0.2 250 / 0.08)",
          }}
          animate={{ scale: [1, 1.1, 1] }}
          transition={{
            duration: 8,
            repeat: Number.POSITIVE_INFINITY,
            ease: "easeInOut",
          }}
          aria-hidden="true"
        />
        <div className="max-w-2xl mx-auto text-center relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="flex flex-col items-center gap-6"
          >
            <div className="w-14 h-14 rounded-2xl gradient-neon neon-glow flex items-center justify-center">
              <Crown size={26} className="text-white" />
            </div>
            <h2 className="font-display font-bold text-4xl md:text-5xl">
              Go <span className="gradient-text">Premium</span>
            </h2>
            <p className="text-muted-foreground">
              Unlock the full StrangerWave experience with exclusive features.
            </p>
            <ul className="flex flex-col gap-3 text-left">
              {[
                "Gender filter for targeted matching",
                "HD 1080p ultra-smooth streaming",
                "Reconnect with your favourite strangers",
              ].map((benefit) => (
                <li
                  key={benefit}
                  className="flex items-center gap-3 text-foreground/90"
                >
                  <span className="w-5 h-5 rounded-full gradient-neon flex items-center justify-center text-white text-xs font-bold shrink-0">
                    ✓
                  </span>
                  {benefit}
                </li>
              ))}
            </ul>
            <Link
              to="/premium"
              className="gradient-neon neon-glow px-8 py-3.5 rounded-xl font-semibold text-white transition-smooth hover:scale-105 hover:brightness-110 inline-block"
              data-ocid="premium.cta_button"
            >
              View Premium Plans
            </Link>
          </motion.div>
        </div>
      </section>

      {/* ── FAQ ─────────────────────────────────────────────────────── */}
      <section className="py-24 px-6 bg-white/[0.015]" data-ocid="faq.section">
        <div className="max-w-2xl mx-auto">
          <motion.div
            className="text-center mb-12"
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
          >
            <h2 className="font-display font-bold text-4xl md:text-5xl">
              Frequently <span className="gradient-text">Asked</span>
            </h2>
            <div className="w-24 h-1 rounded-full gradient-neon mx-auto mt-4" />
          </motion.div>
          <div className="flex flex-col gap-3">
            {faqs.map((faq, i) => (
              <FAQItem key={faq.question} {...faq} index={i} />
            ))}
          </div>
        </div>
      </section>

      {/* ── FOOTER ───────────────────────────────────────────────────── */}
      <footer
        className="glass-sm border-t border-white/5 py-12 px-6"
        data-ocid="footer.section"
      >
        <div className="max-w-5xl mx-auto">
          <div className="flex flex-col md:flex-row items-center md:items-start justify-between gap-8">
            <div className="flex flex-col items-center md:items-start gap-2">
              <div className="flex items-center gap-2">
                <div className="w-8 h-8 rounded-lg gradient-neon neon-glow flex items-center justify-center">
                  <Video size={16} className="text-white" />
                </div>
                <span className="font-display font-bold text-foreground text-lg">
                  StrangerWave
                </span>
              </div>
              <p className="text-muted-foreground text-sm">
                Connect with the world
              </p>
            </div>

            <nav className="flex flex-wrap justify-center md:justify-end gap-x-6 gap-y-2">
              {[
                { label: "Home", to: "/" },
                { label: "Premium", to: "/premium" },
                { label: "Terms", to: "/terms" },
                { label: "Privacy", to: "/privacy" },
              ].map((link) => (
                <Link
                  key={link.label}
                  to={link.to}
                  className="text-muted-foreground hover:text-foreground text-sm transition-colors duration-200"
                  data-ocid={`footer.${link.label.toLowerCase()}_link`}
                >
                  {link.label}
                </Link>
              ))}
            </nav>
          </div>

          <div className="border-t border-white/5 mt-8 pt-8 flex flex-col md:flex-row items-center justify-between gap-4">
            <p className="text-muted-foreground text-xs">
              &copy; {new Date().getFullYear()} StrangerWave. All rights
              reserved.
            </p>
            <div className="flex items-center gap-3">
              <button
                type="button"
                className="glass w-8 h-8 rounded-lg flex items-center justify-center text-muted-foreground hover:text-foreground transition-smooth hover:scale-110"
                aria-label="Twitter"
              >
                <Twitter size={14} />
              </button>
              <a
                href={`https://caffeine.ai?utm_source=caffeine-footer&utm_medium=referral&utm_content=${encodeURIComponent(typeof window !== "undefined" ? window.location.hostname : "")}`}
                target="_blank"
                rel="noopener noreferrer"
                className="text-muted-foreground text-xs hover:text-foreground transition-colors duration-200"
              >
                Built with caffeine.ai
              </a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
