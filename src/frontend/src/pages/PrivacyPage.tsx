import { Link } from "@tanstack/react-router";
import { ArrowLeft, ShieldCheck } from "lucide-react";
import { motion } from "motion/react";

const SECTIONS = [
  {
    num: "1",
    title: "Information We Collect",
    body: "We collect information you provide when creating an account, such as your display name, interests, and country. Automatically collected data includes device type, browser, approximate location (country-level only), and usage patterns. We do not collect financial information directly — payments are processed securely by our third-party provider.",
  },
  {
    num: "2",
    title: "How We Use Information",
    body: "Your information is used to provide and improve the StrangerWave experience, match you with compatible strangers, detect and prevent abuse, and communicate service updates. We may use anonymized, aggregated data for analytics and product improvements. We will never sell your personal data to third parties.",
  },
  {
    num: "3",
    title: "Information Sharing",
    body: "We do not sell, trade, or rent your personal information to third parties. We may share data with trusted service providers who assist in operating the platform, subject to confidentiality agreements. We may disclose information when required by law or to protect the rights and safety of users or the public.",
  },
  {
    num: "4",
    title: "Data Security",
    body: "We implement industry-standard security measures including encryption at rest and in transit, regular security audits, and strict access controls. All video and audio streams use end-to-end encrypted WebRTC connections. Despite our best efforts, no system is 100% secure, and we cannot guarantee absolute security of your data.",
  },
  {
    num: "5",
    title: "Cookies",
    body: "StrangerWave uses strictly necessary cookies to maintain your session and preferences. We also use analytics cookies to understand how users interact with the platform. You may disable cookies in your browser settings, but this may affect the functionality of the service. We do not use advertising or tracking cookies.",
  },
  {
    num: "6",
    title: "Your Rights",
    body: "Depending on your jurisdiction, you may have the right to access, correct, or delete your personal data. You can request account deletion at any time from your profile settings, and all associated data will be removed within 30 days. To exercise your rights, contact us at privacy@strangerwave.com.",
  },
  {
    num: "7",
    title: "Contact Us",
    body: "If you have any questions, concerns, or requests regarding this Privacy Policy or the way your data is handled, please contact our Data Protection team at privacy@strangerwave.com. We are committed to responding to all privacy-related inquiries within 72 business hours.",
  },
];

export default function PrivacyPage() {
  return (
    <div
      className="min-h-screen py-16 px-4"
      style={{ background: "#0a0a0f" }}
      data-ocid="privacy.page"
    >
      <div className="max-w-4xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
        >
          {/* Back link */}
          <Link
            to="/"
            className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground transition-smooth mb-10 group"
          >
            <ArrowLeft className="w-4 h-4 group-hover:-translate-x-1 transition-transform duration-200" />
            Back to Home
          </Link>

          {/* Header */}
          <div className="flex items-center gap-4 mb-4">
            <div className="p-3 rounded-2xl bg-purple-500/10 border border-purple-500/20">
              <ShieldCheck className="w-6 h-6 text-purple-400" />
            </div>
            <div>
              <h1 className="text-4xl font-bold gradient-text">
                Privacy Policy
              </h1>
              <p className="text-sm text-muted-foreground mt-1">
                Last updated: January 1, 2024
              </p>
            </div>
          </div>

          <p className="text-muted-foreground mb-10 leading-relaxed">
            Your privacy is a core value at StrangerWave. This policy explains
            what data we collect, why we collect it, and how we protect it.
          </p>

          {/* Content card */}
          <div className="glass-card rounded-2xl p-8 sm:p-12 flex flex-col gap-10">
            {SECTIONS.map((section, i) => (
              <motion.section
                key={section.num}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: i * 0.05 }}
                data-ocid={`privacy.section.${section.num}`}
              >
                <h2 className="flex items-center gap-3 text-xl font-semibold text-foreground mb-3">
                  <span className="flex items-center justify-center w-8 h-8 rounded-lg bg-purple-500/10 border border-purple-500/20 text-purple-400 text-sm font-bold shrink-0">
                    {section.num}
                  </span>
                  {section.title}
                </h2>
                <p className="text-muted-foreground leading-relaxed pl-11">
                  {section.body}
                </p>
              </motion.section>
            ))}
          </div>

          <div className="mt-10 text-center text-sm text-muted-foreground">
            Questions about your data?{" "}
            <a
              href="mailto:privacy@strangerwave.com"
              className="text-purple-400 hover:text-purple-300 transition-smooth"
            >
              Contact privacy team
            </a>
          </div>
        </motion.div>
      </div>
    </div>
  );
}
