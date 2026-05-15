import { c as createLucideIcon, j as jsxRuntimeExports, m as motion, L as Link } from "./index-Dqk2AH9K.js";
import { A as ArrowLeft } from "./arrow-left-DjqIWQmZ.js";
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode = [
  ["path", { d: "M15 12h-5", key: "r7krc0" }],
  ["path", { d: "M15 8h-5", key: "1khuty" }],
  ["path", { d: "M19 17V5a2 2 0 0 0-2-2H4", key: "zz82l3" }],
  [
    "path",
    {
      d: "M8 21h12a2 2 0 0 0 2-2v-1a1 1 0 0 0-1-1H11a1 1 0 0 0-1 1v1a2 2 0 1 1-4 0V5a2 2 0 1 0-4 0v2a1 1 0 0 0 1 1h3",
      key: "1ph1d7"
    }
  ]
];
const ScrollText = createLucideIcon("scroll-text", __iconNode);
const SECTIONS = [
  {
    num: "1",
    title: "Acceptance of Terms",
    body: "By accessing or using StrangerWave, you agree to be bound by these Terms of Service and all applicable laws and regulations. If you do not agree with any part of these terms, you may not use our service. These terms apply to all visitors, users, and others who access or use the platform."
  },
  {
    num: "2",
    title: "Description of Service",
    body: "StrangerWave is a real-time video chat platform that connects users anonymously with strangers worldwide. The service includes text chat, video streaming, interest-based matching, and optional premium features. We reserve the right to modify, suspend, or discontinue the service at any time without prior notice."
  },
  {
    num: "3",
    title: "User Conduct",
    body: "Users must not engage in nudity, sexual content, harassment, bullying, threats, spam, or any illegal activity on the platform. Sharing personal identifying information of others without consent is strictly prohibited. Violations may result in immediate account termination and referral to law enforcement authorities."
  },
  {
    num: "4",
    title: "Privacy and Data",
    body: "Your privacy is important to us. We collect minimal data necessary to operate the service. Video and audio streams are not recorded or stored. Please review our Privacy Policy for detailed information on what data we collect and how it is used."
  },
  {
    num: "5",
    title: "Premium Services",
    body: "StrangerWave offers optional paid subscriptions that unlock additional features such as HD video, gender and country filters, and priority matching. Subscription fees are billed monthly and may be cancelled at any time. Refunds are handled on a case-by-case basis per our refund policy."
  },
  {
    num: "6",
    title: "Termination",
    body: "We reserve the right to terminate or suspend access to the service immediately, without prior notice or liability, for any reason, including breach of these Terms. Upon termination, your right to use the service will immediately cease and all data associated with your account may be deleted."
  },
  {
    num: "7",
    title: "Limitation of Liability",
    body: "To the maximum extent permitted by applicable law, StrangerWave shall not be liable for any indirect, incidental, special, consequential, or punitive damages arising from your use of the service. Our total liability for any claim related to the service shall not exceed the amount paid by you in the past twelve months."
  },
  {
    num: "8",
    title: "Contact Information",
    body: "If you have questions or concerns about these Terms of Service, please contact us at legal@strangerwave.com. We aim to respond to all inquiries within 48 business hours. For abuse reports, please use the in-app reporting feature for the fastest response."
  }
];
function TermsPage() {
  return /* @__PURE__ */ jsxRuntimeExports.jsx(
    "div",
    {
      className: "min-h-screen py-16 px-4",
      style: { background: "#0a0a0f" },
      "data-ocid": "terms.page",
      children: /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "max-w-4xl mx-auto", children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
        motion.div,
        {
          initial: { opacity: 0, y: 24 },
          animate: { opacity: 1, y: 0 },
          transition: { duration: 0.5 },
          children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs(
              Link,
              {
                to: "/",
                className: "inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground transition-smooth mb-10 group",
                children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(ArrowLeft, { className: "w-4 h-4 group-hover:-translate-x-1 transition-transform duration-200" }),
                  "Back to Home"
                ]
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-4 mb-4", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "p-3 rounded-2xl bg-blue-500/10 border border-blue-500/20", children: /* @__PURE__ */ jsxRuntimeExports.jsx(ScrollText, { className: "w-6 h-6 text-blue-400" }) }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("h1", { className: "text-4xl font-bold gradient-text", children: "Terms of Service" }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm text-muted-foreground mt-1", children: "Last updated: January 1, 2024" })
              ] })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-muted-foreground mb-10 leading-relaxed", children: "Please read these Terms of Service carefully before using StrangerWave. These terms govern your access to and use of our platform." }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "glass-card rounded-2xl p-8 sm:p-12 flex flex-col gap-10", children: SECTIONS.map((section, i) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
              motion.section,
              {
                initial: { opacity: 0, y: 16 },
                whileInView: { opacity: 1, y: 0 },
                viewport: { once: true },
                transition: { duration: 0.4, delay: i * 0.05 },
                "data-ocid": `terms.section.${section.num}`,
                children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsxs("h2", { className: "flex items-center gap-3 text-xl font-semibold text-foreground mb-3", children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "flex items-center justify-center w-8 h-8 rounded-lg bg-blue-500/10 border border-blue-500/20 text-blue-400 text-sm font-bold shrink-0", children: section.num }),
                    section.title
                  ] }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-muted-foreground leading-relaxed pl-11", children: section.body })
                ]
              },
              section.num
            )) }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mt-10 text-center text-sm text-muted-foreground", children: [
              "Questions about our terms?",
              " ",
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                "a",
                {
                  href: "mailto:legal@strangerwave.com",
                  className: "text-blue-400 hover:text-blue-300 transition-smooth",
                  children: "Contact us"
                }
              )
            ] })
          ]
        }
      ) })
    }
  );
}
export {
  TermsPage as default
};
