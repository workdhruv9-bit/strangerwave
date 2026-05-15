import { Button } from "@/components/ui/button";
import { useInternetIdentity } from "@caffeineai/core-infrastructure";
import { useQueryClient } from "@tanstack/react-query";
import { Link, useRouterState } from "@tanstack/react-router";
import { Crown, LogIn, LogOut, Menu, Shield, X, Zap } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { useState } from "react";

const NAV_LINKS = [
  { href: "/", label: "Home" },
  { href: "/chat", label: "Start Chat" },
  { href: "/premium", label: "Premium" },
];

export function Layout({ children }: { children: React.ReactNode }) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const routerState = useRouterState();
  const {
    isAuthenticated,
    isInitializing,
    isLoggingIn,
    login,
    clear,
    identity,
  } = useInternetIdentity();
  const qc = useQueryClient();

  const isChatPage = routerState.location.pathname === "/chat";
  const _isAdminPage = routerState.location.pathname.startsWith("/admin");

  const handleAuth = () => {
    if (isAuthenticated) {
      clear();
      qc.clear();
    } else {
      login();
    }
  };

  if (isChatPage) {
    return <>{children}</>;
  }

  return (
    <div
      className="min-h-screen flex flex-col"
      style={{ background: "#0a0a0f" }}
    >
      {/* Navbar */}
      <header
        className="sticky top-0 z-50 border-b border-white/10"
        style={{
          backdropFilter: "blur(20px)",
          background: "rgba(10,10,15,0.85)",
        }}
        data-ocid="nav.panel"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            {/* Logo */}
            <Link
              to="/"
              className="flex items-center gap-2 group"
              data-ocid="nav.home_link"
            >
              <div className="w-8 h-8 rounded-lg gradient-neon flex items-center justify-center shadow-neon-blue">
                <Zap className="w-4 h-4 text-white" />
              </div>
              <span className="text-xl font-bold gradient-text">
                StrangerWave
              </span>
            </Link>

            {/* Desktop Nav */}
            <nav
              className="hidden md:flex items-center gap-1"
              aria-label="Main navigation"
            >
              {NAV_LINKS.map((link) => {
                const isActive = routerState.location.pathname === link.href;
                return (
                  <Link
                    key={link.href}
                    to={link.href}
                    className={`px-4 py-2 rounded-lg text-sm font-medium transition-smooth ${
                      isActive
                        ? "text-foreground bg-white/10"
                        : "text-muted-foreground hover:text-foreground hover:bg-white/5"
                    }`}
                    data-ocid={`nav.${link.label.toLowerCase().replace(" ", "_")}_link`}
                  >
                    {link.label}
                  </Link>
                );
              })}
            </nav>

            {/* Auth buttons */}
            <div className="hidden md:flex items-center gap-3">
              {isAuthenticated &&
                identity?.getPrincipal().toString().endsWith("admin") && (
                  <Link
                    to="/admin"
                    className="flex items-center gap-1.5 text-sm text-muted-foreground hover:text-foreground transition-smooth"
                    data-ocid="nav.admin_link"
                  >
                    <Shield className="w-4 h-4" />
                    Admin
                  </Link>
                )}
              <Button
                type="button"
                onClick={handleAuth}
                disabled={isInitializing || isLoggingIn}
                variant={isAuthenticated ? "outline" : "default"}
                size="sm"
                className={
                  isAuthenticated
                    ? "border-white/20 text-foreground hover:bg-white/10"
                    : "gradient-neon text-white shadow-neon-blue"
                }
                data-ocid="nav.auth_button"
              >
                {isInitializing ? (
                  "Loading..."
                ) : isAuthenticated ? (
                  <>
                    <LogOut className="w-4 h-4 mr-1.5" />
                    Logout
                  </>
                ) : (
                  <>
                    <LogIn className="w-4 h-4 mr-1.5" />
                    Login
                  </>
                )}
              </Button>
            </div>

            {/* Mobile hamburger */}
            <button
              type="button"
              className="md:hidden p-2 rounded-lg text-muted-foreground hover:text-foreground hover:bg-white/5 transition-smooth"
              onClick={() => setMobileOpen((o) => !o)}
              aria-label={mobileOpen ? "Close menu" : "Open menu"}
              data-ocid="nav.mobile_menu_button"
            >
              {mobileOpen ? (
                <X className="w-5 h-5" />
              ) : (
                <Menu className="w-5 h-5" />
              )}
            </button>
          </div>
        </div>

        {/* Mobile Nav */}
        <AnimatePresence>
          {mobileOpen && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              exit={{ opacity: 0, height: 0 }}
              className="md:hidden border-t border-white/10 overflow-hidden"
              style={{ background: "rgba(10,10,15,0.95)" }}
              data-ocid="nav.mobile_menu"
            >
              <div className="px-4 py-4 space-y-1">
                {NAV_LINKS.map((link) => (
                  <Link
                    key={link.href}
                    to={link.href}
                    className="flex items-center px-3 py-2.5 rounded-lg text-sm font-medium text-muted-foreground hover:text-foreground hover:bg-white/5 transition-smooth"
                    onClick={() => setMobileOpen(false)}
                    data-ocid={`nav.mobile_${link.label.toLowerCase().replace(" ", "_")}_link`}
                  >
                    {link.label}
                  </Link>
                ))}
                <div className="pt-2 border-t border-white/10">
                  <Button
                    type="button"
                    onClick={() => {
                      handleAuth();
                      setMobileOpen(false);
                    }}
                    disabled={isInitializing || isLoggingIn}
                    variant={isAuthenticated ? "outline" : "default"}
                    className={`w-full ${isAuthenticated ? "border-white/20" : "gradient-neon text-white"}`}
                    data-ocid="nav.mobile_auth_button"
                  >
                    {isInitializing
                      ? "Loading..."
                      : isAuthenticated
                        ? "Logout"
                        : "Login with Internet Identity"}
                  </Button>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </header>

      {/* Page content */}
      <main className="flex-1">{children}</main>

      {/* Footer */}
      <footer
        className="border-t border-white/10 py-8"
        style={{ background: "rgba(255,255,255,0.02)" }}
        data-ocid="footer.panel"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
            <div className="flex items-center gap-2">
              <div className="w-6 h-6 rounded gradient-neon flex items-center justify-center">
                <Zap className="w-3 h-3 text-white" />
              </div>
              <span className="text-sm font-semibold gradient-text">
                StrangerWave
              </span>
            </div>
            <div className="flex items-center gap-4 text-sm text-muted-foreground">
              <Link
                to="/terms"
                className="hover:text-foreground transition-smooth"
                data-ocid="footer.terms_link"
              >
                Terms
              </Link>
              <Link
                to="/privacy"
                className="hover:text-foreground transition-smooth"
                data-ocid="footer.privacy_link"
              >
                Privacy
              </Link>
              <Link
                to="/premium"
                className="hover:text-foreground transition-smooth flex items-center gap-1"
                data-ocid="footer.premium_link"
              >
                <Crown className="w-3 h-3 text-yellow-400" />
                Premium
              </Link>
            </div>
            <p className="text-xs text-muted-foreground">
              © {new Date().getFullYear()}. Built with love using{" "}
              <a
                href={`https://caffeine.ai?utm_source=caffeine-footer&utm_medium=referral&utm_content=${encodeURIComponent(typeof window !== "undefined" ? window.location.hostname : "")}`}
                target="_blank"
                rel="noopener noreferrer"
                className="text-primary hover:underline"
              >
                caffeine.ai
              </a>
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}
