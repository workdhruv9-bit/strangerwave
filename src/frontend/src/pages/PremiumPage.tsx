import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Check, Crown, Sparkles, Star, X, Zap } from "lucide-react";
import { motion } from "motion/react";
import { toast } from "sonner";

const fadeUp = {
  hidden: { opacity: 0, y: 24 },
  visible: (i = 0) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.5, delay: i * 0.1 },
  }),
};

const TIERS = [
  {
    name: "Free",
    price: "$0",
    period: "/month",
    icon: <Zap className="w-5 h-5" />,
    badge: null,
    highlighted: false,
    gradient: "from-white/5 to-white/[0.02]",
    border: "border-white/10",
    btnVariant: "outline" as const,
    btnLabel: "Get Started",
    btnClass: "border-white/20 text-foreground hover:bg-white/10",
    features: [
      "Random matching",
      "Text chat",
      "Standard 480p video",
      "Basic filters",
    ],
  },
  {
    name: "Pro",
    price: "$9.99",
    period: "/month",
    icon: <Star className="w-5 h-5" />,
    badge: "Most Popular",
    highlighted: true,
    gradient: "from-blue-500/20 to-purple-600/10",
    border: "border-blue-500/50",
    btnVariant: "default" as const,
    btnLabel: "Upgrade to Pro",
    btnClass: "gradient-neon text-white font-semibold shadow-lg neon-glow",
    features: [
      "Everything in Free",
      "HD 720p video",
      "Gender filter",
      "Country filter",
      "Priority matching",
      "No ads",
    ],
  },
  {
    name: "Elite",
    price: "$19.99",
    period: "/month",
    icon: <Crown className="w-5 h-5" />,
    badge: null,
    highlighted: false,
    gradient: "from-purple-600/20 to-pink-600/10",
    border: "border-purple-500/40",
    btnVariant: "default" as const,
    btnLabel: "Upgrade to Elite",
    btnClass:
      "bg-gradient-to-r from-purple-600 to-pink-600 text-white font-semibold shadow-lg neon-glow-purple",
    features: [
      "Everything in Pro",
      "1080p Full HD",
      "Reconnect with favorites",
      "Friend requests",
      "VIP badge",
      "Premium support",
    ],
  },
];

const COMPARISON_FEATURES = [
  { label: "Video Quality", free: "480p", pro: "720p HD", elite: "1080p FHD" },
  { label: "Gender Filter", free: false, pro: true, elite: true },
  { label: "Country Filter", free: false, pro: true, elite: true },
  { label: "Friend Requests", free: false, pro: false, elite: true },
  { label: "Reconnect", free: false, pro: false, elite: true },
  { label: "Priority Matching", free: false, pro: true, elite: true },
  { label: "VIP Badge", free: false, pro: false, elite: true },
  { label: "No Ads", free: false, pro: true, elite: true },
];

const FAQS = [
  {
    q: "Can I cancel my subscription anytime?",
    a: "Yes — cancel anytime. Your premium perks remain active until the end of the billing period, with no hidden fees or penalties.",
  },
  {
    q: "What payment methods are accepted?",
    a: "We accept all major credit and debit cards, PayPal, and Apple/Google Pay. Your payment information is always encrypted.",
  },
  {
    q: "Is there a free trial for Pro or Elite?",
    a: "New users get a 3-day Pro trial free with no credit card required. Upgrade anytime to keep premium features.",
  },
];

function FeatureRow({ value }: { label: string; value: boolean | string }) {
  if (typeof value === "string") {
    return <span className="text-sm text-foreground font-medium">{value}</span>;
  }
  return value ? (
    <Check className="w-4 h-4 text-blue-400 mx-auto" />
  ) : (
    <X className="w-4 h-4 text-white/20 mx-auto" />
  );
}

export default function PremiumPage() {
  const handleUpgrade = (tier: string) => {
    toast.info(`${tier} plan — coming soon!`, {
      description: "Premium subscriptions are launching shortly. Stay tuned.",
      duration: 4000,
    });
  };

  return (
    <div
      className="min-h-screen relative overflow-hidden"
      style={{
        background:
          "radial-gradient(ellipse 80% 50% at 50% -10%, rgba(59,130,246,0.12), transparent), radial-gradient(ellipse 60% 40% at 80% 80%, rgba(168,85,247,0.08), transparent), #0a0a0f",
      }}
      data-ocid="premium.page"
    >
      {/* Ambient glow blobs */}
      <div className="absolute top-0 left-1/4 w-96 h-96 rounded-full bg-blue-500/5 blur-[100px] pointer-events-none" />
      <div className="absolute top-20 right-1/4 w-80 h-80 rounded-full bg-purple-600/5 blur-[100px] pointer-events-none" />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        {/* Hero */}
        <motion.div
          className="text-center mb-20"
          initial="hidden"
          animate="visible"
          variants={fadeUp}
        >
          <div className="inline-flex items-center gap-2 glass-sm px-4 py-2 rounded-full mb-6">
            <Sparkles className="w-4 h-4 text-blue-400" />
            <span className="text-sm text-blue-300 font-medium">
              Premium Plans
            </span>
          </div>
          <h1 className="text-5xl sm:text-6xl font-bold gradient-text mb-4 leading-tight">
            Upgrade Your Experience
          </h1>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Unlock the full power of StrangerWave — HD video, smart filters, and
            exclusive features.
          </p>
        </motion.div>

        {/* Pricing Cards */}
        <div
          className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-24"
          data-ocid="premium.tiers.list"
        >
          {TIERS.map((tier, i) => (
            <motion.div
              key={tier.name}
              custom={i}
              initial="hidden"
              animate="visible"
              variants={fadeUp}
              className={`relative rounded-2xl bg-gradient-to-b ${tier.gradient} border ${tier.border} p-8 flex flex-col gap-6 ${
                tier.highlighted ? "shadow-xl neon-glow scale-[1.02]" : ""
              }`}
              data-ocid={`premium.tier.${tier.name.toLowerCase()}`}
            >
              {tier.badge && (
                <div className="absolute -top-3 left-1/2 -translate-x-1/2">
                  <Badge className="gradient-neon text-white border-0 px-4 py-1 text-xs font-bold tracking-wider shadow-lg">
                    {tier.badge}
                  </Badge>
                </div>
              )}
              <div>
                <div className="flex items-center gap-2 mb-4 text-blue-400">
                  {tier.icon}
                  <span className="font-semibold text-foreground">
                    {tier.name}
                  </span>
                </div>
                <div className="flex items-baseline gap-1">
                  <span className="text-5xl font-bold text-foreground">
                    {tier.price}
                  </span>
                  <span className="text-muted-foreground text-sm">
                    {tier.period}
                  </span>
                </div>
              </div>
              <ul className="flex flex-col gap-3 flex-1">
                {tier.features.map((f) => (
                  <li
                    key={f}
                    className="flex items-center gap-3 text-sm text-foreground/80"
                  >
                    <Check className="w-4 h-4 text-blue-400 shrink-0" />
                    {f}
                  </li>
                ))}
              </ul>
              <Button
                className={`w-full ${tier.btnClass}`}
                variant={tier.highlighted ? "default" : tier.btnVariant}
                onClick={() => handleUpgrade(tier.name)}
                data-ocid={`premium.${tier.name.toLowerCase()}.upgrade_button`}
              >
                {tier.btnLabel}
              </Button>
            </motion.div>
          ))}
        </div>

        {/* Feature Comparison Table */}
        <motion.div
          initial={{ opacity: 0, y: 32 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mb-24"
          data-ocid="premium.comparison.section"
        >
          <h2 className="text-3xl font-bold text-center gradient-text mb-10">
            Feature Comparison
          </h2>
          <div className="glass-card overflow-hidden rounded-2xl">
            <div className="overflow-x-auto scrollbar-thin">
              <table className="w-full">
                <thead>
                  <tr className="border-b border-white/10">
                    <th className="text-left px-6 py-4 text-sm font-semibold text-muted-foreground">
                      Feature
                    </th>
                    <th className="text-center px-6 py-4 text-sm font-semibold text-foreground">
                      Free
                    </th>
                    <th className="text-center px-6 py-4 text-sm font-semibold text-blue-400">
                      Pro
                    </th>
                    <th className="text-center px-6 py-4 text-sm font-semibold text-purple-400">
                      Elite
                    </th>
                  </tr>
                </thead>
                <tbody>
                  {COMPARISON_FEATURES.map((row, i) => (
                    <tr
                      key={row.label}
                      className={`border-b border-white/5 transition-smooth hover:bg-white/[0.02] ${
                        i % 2 === 0 ? "" : "bg-white/[0.01]"
                      }`}
                    >
                      <td className="px-6 py-4 text-sm text-foreground/80">
                        {row.label}
                      </td>
                      <td className="px-6 py-4 text-center">
                        <FeatureRow label={row.label} value={row.free} />
                      </td>
                      <td className="px-6 py-4 text-center">
                        <FeatureRow label={row.label} value={row.pro} />
                      </td>
                      <td className="px-6 py-4 text-center">
                        <FeatureRow label={row.label} value={row.elite} />
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </motion.div>

        {/* FAQ */}
        <motion.div
          initial={{ opacity: 0, y: 32 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="max-w-3xl mx-auto"
          data-ocid="premium.faq.section"
        >
          <h2 className="text-3xl font-bold text-center gradient-text mb-10">
            Frequently Asked Questions
          </h2>
          <div className="flex flex-col gap-4">
            {FAQS.map((faq, i) => (
              <motion.div
                key={faq.q}
                custom={i}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                variants={fadeUp}
                className="glass rounded-xl p-6"
                data-ocid={`premium.faq.item.${i + 1}`}
              >
                <h3 className="font-semibold text-foreground mb-2">{faq.q}</h3>
                <p className="text-sm text-muted-foreground leading-relaxed">
                  {faq.a}
                </p>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </div>
  );
}
