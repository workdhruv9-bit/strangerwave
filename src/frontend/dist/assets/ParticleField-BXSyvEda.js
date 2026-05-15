import { c as createLucideIcon, a as reactExports, j as jsxRuntimeExports, m as motion } from "./index-Dqk2AH9K.js";
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode = [
  ["circle", { cx: "12", cy: "12", r: "10", key: "1mglay" }],
  ["path", { d: "M12 2a14.5 14.5 0 0 0 0 20 14.5 14.5 0 0 0 0-20", key: "13o1zl" }],
  ["path", { d: "M2 12h20", key: "9i4pu4" }]
];
const Globe = createLucideIcon("globe", __iconNode);
const PARTICLE_COLORS = [
  "rgba(96, 165, 250, 0.6)",
  "rgba(147, 51, 234, 0.5)",
  "rgba(59, 130, 246, 0.7)",
  "rgba(168, 85, 247, 0.4)",
  "rgba(139, 92, 246, 0.6)",
  "rgba(96, 165, 250, 0.3)"
];
function generateParticles(count) {
  return Array.from({ length: count }, (_, i) => ({
    id: i,
    x: Math.random() * 100,
    y: Math.random() * 100,
    size: 2 + Math.random() * 4,
    color: PARTICLE_COLORS[Math.floor(Math.random() * PARTICLE_COLORS.length)],
    duration: 6 + Math.random() * 8,
    delay: Math.random() * 5
  }));
}
function ParticleField({
  count = 24,
  className = ""
}) {
  const particles = reactExports.useMemo(() => generateParticles(count), [count]);
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
    "div",
    {
      className: `absolute inset-0 overflow-hidden pointer-events-none ${className}`,
      "aria-hidden": "true",
      children: [
        particles.map((p) => /* @__PURE__ */ jsxRuntimeExports.jsx(
          motion.div,
          {
            className: "absolute rounded-full",
            style: {
              left: `${p.x}%`,
              top: `${p.y}%`,
              width: p.size,
              height: p.size,
              background: p.color,
              boxShadow: `0 0 ${p.size * 3}px ${p.color}`
            },
            animate: {
              y: ["-0px", "-24px", "-0px"],
              opacity: [0.4, 1, 0.4],
              scale: [1, 1.3, 1]
            },
            transition: {
              duration: p.duration,
              delay: p.delay,
              repeat: Number.POSITIVE_INFINITY,
              ease: "easeInOut"
            }
          },
          p.id
        )),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          motion.div,
          {
            className: "absolute rounded-full blur-3xl opacity-20",
            style: {
              width: 400,
              height: 400,
              left: "10%",
              top: "20%",
              background: "oklch(0.6 0.2 250 / 0.4)"
            },
            animate: { scale: [1, 1.2, 1], opacity: [0.15, 0.25, 0.15] },
            transition: {
              duration: 8,
              repeat: Number.POSITIVE_INFINITY,
              ease: "easeInOut"
            }
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          motion.div,
          {
            className: "absolute rounded-full blur-3xl opacity-15",
            style: {
              width: 300,
              height: 300,
              right: "15%",
              bottom: "25%",
              background: "oklch(0.4 0.15 280 / 0.5)"
            },
            animate: { scale: [1, 1.3, 1], opacity: [0.1, 0.2, 0.1] },
            transition: {
              duration: 10,
              repeat: Number.POSITIVE_INFINITY,
              ease: "easeInOut",
              delay: 3
            }
          }
        )
      ]
    }
  );
}
export {
  Globe as G,
  ParticleField as P
};
