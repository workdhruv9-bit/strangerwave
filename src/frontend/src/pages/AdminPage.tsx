import type { Report, UserProfile } from "@/backend";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Skeleton } from "@/components/ui/skeleton";
import {
  Activity,
  Ban,
  BarChart2,
  CheckCircle,
  ChevronLeft,
  ChevronRight,
  Clock,
  Flag,
  Radio,
  Search,
  ShieldAlert,
  Users,
} from "lucide-react";
import { motion } from "motion/react";
import { useState } from "react";
import {
  useBanUser,
  useGetReports,
  useGetStats,
  useGetUsers,
  useResolveReport,
  useUnbanUser,
} from "../hooks/useBackend";

type Tab = "overview" | "users" | "reports" | "sessions";

const MOCK_SESSIONS = [
  {
    id: "sess-001",
    user1: "User#A1B2",
    user2: "User#C3D4",
    duration: "4m 32s",
    status: "active",
  },
  {
    id: "sess-002",
    user1: "User#E5F6",
    user2: "User#G7H8",
    duration: "12m 08s",
    status: "active",
  },
  {
    id: "sess-003",
    user1: "User#I9J0",
    user2: "User#K1L2",
    duration: "1m 55s",
    status: "ending",
  },
];

const MOCK_ACTIVITY = [
  {
    icon: <Ban className="w-4 h-4 text-red-400" />,
    text: "User banned for harassment",
    time: "2m ago",
  },
  {
    icon: <Flag className="w-4 h-4 text-yellow-400" />,
    text: "New report received",
    time: "5m ago",
  },
  {
    icon: <Users className="w-4 h-4 text-blue-400" />,
    text: "New user registered",
    time: "9m ago",
  },
  {
    icon: <CheckCircle className="w-4 h-4 text-green-400" />,
    text: "Report resolved",
    time: "14m ago",
  },
  {
    icon: <Activity className="w-4 h-4 text-purple-400" />,
    text: "System health check passed",
    time: "20m ago",
  },
];

function truncatePrincipal(p: string) {
  if (p.length <= 12) return p;
  return `${p.slice(0, 6)}…${p.slice(-4)}`;
}

function StatCard({
  icon,
  label,
  value,
  color,
}: {
  icon: React.ReactNode;
  label: string;
  value: bigint | number | undefined;
  color: string;
}) {
  return (
    <div className="glass-card rounded-2xl p-6 flex items-center gap-4">
      <div className={`p-3 rounded-xl ${color}`}>{icon}</div>
      <div>
        <p className="text-xs text-muted-foreground uppercase tracking-wider mb-1">
          {label}
        </p>
        <p className="text-3xl font-bold text-foreground">
          {value !== undefined ? value.toString() : "—"}
        </p>
      </div>
    </div>
  );
}

const PAGE_SIZE = 10n;

export default function AdminPage() {
  const [activeTab, setActiveTab] = useState<Tab>("overview");
  const [userOffset, setUserOffset] = useState(0n);
  const [reportOffset, setReportOffset] = useState(0n);
  const [search, setSearch] = useState("");

  const { data: stats, isLoading: statsLoading } = useGetStats();
  const { data: users, isLoading: usersLoading } = useGetUsers(
    PAGE_SIZE,
    userOffset,
  );
  const { data: reports, isLoading: reportsLoading } = useGetReports(
    PAGE_SIZE,
    reportOffset,
  );

  const banUser = useBanUser();
  const unbanUser = useUnbanUser();
  const resolveReport = useResolveReport();

  const filteredUsers = (users ?? []).filter(
    (u: UserProfile) =>
      search === "" ||
      u.displayName.toLowerCase().includes(search.toLowerCase()) ||
      (u.country[0] ?? "").toLowerCase().includes(search.toLowerCase()),
  );

  const TABS: { id: Tab; label: string; icon: React.ReactNode }[] = [
    {
      id: "overview",
      label: "Overview",
      icon: <BarChart2 className="w-4 h-4" />,
    },
    { id: "users", label: "Users", icon: <Users className="w-4 h-4" /> },
    { id: "reports", label: "Reports", icon: <Flag className="w-4 h-4" /> },
    { id: "sessions", label: "Sessions", icon: <Radio className="w-4 h-4" /> },
  ];

  return (
    <div
      className="min-h-screen"
      style={{ background: "#0a0a0f" }}
      data-ocid="admin.page"
    >
      <div className="flex flex-col lg:flex-row max-w-[1400px] mx-auto">
        {/* Sidebar */}
        <aside className="lg:w-60 lg:min-h-screen border-b lg:border-b-0 lg:border-r border-white/10 bg-white/[0.02] p-4 lg:p-6">
          <div className="flex items-center gap-2 mb-8">
            <ShieldAlert className="w-5 h-5 text-blue-400" />
            <span className="font-bold text-foreground">Admin Panel</span>
          </div>
          <nav
            className="flex flex-row lg:flex-col gap-2 overflow-x-auto lg:overflow-x-visible"
            data-ocid="admin.sidebar.nav"
          >
            {TABS.map((tab) => (
              <button
                key={tab.id}
                type="button"
                onClick={() => setActiveTab(tab.id)}
                className={`flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium transition-smooth whitespace-nowrap ${
                  activeTab === tab.id
                    ? "gradient-neon text-white shadow-lg"
                    : "text-muted-foreground hover:bg-white/10 hover:text-foreground"
                }`}
                data-ocid={`admin.sidebar.${tab.id}.tab`}
              >
                {tab.icon}
                {tab.label}
              </button>
            ))}
          </nav>
        </aside>

        {/* Main content */}
        <main className="flex-1 p-4 sm:p-6 lg:p-8 min-w-0">
          <motion.div
            key={activeTab}
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3 }}
          >
            {/* OVERVIEW */}
            {activeTab === "overview" && (
              <div data-ocid="admin.overview.section">
                <h1 className="text-2xl font-bold text-foreground mb-8">
                  Overview
                </h1>
                {statsLoading ? (
                  <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-10">
                    {Array.from({ length: 4 }, (_, i) => i).map((i) => (
                      <Skeleton
                        key={`skeleton-stat-${i}`}
                        className="h-28 rounded-2xl bg-white/5"
                      />
                    ))}
                  </div>
                ) : (
                  <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-10">
                    <StatCard
                      icon={<Users className="w-5 h-5 text-blue-400" />}
                      label="Total Users"
                      value={stats?.totalUsers}
                      color="bg-blue-500/10"
                    />
                    <StatCard
                      icon={<Activity className="w-5 h-5 text-green-400" />}
                      label="Active Now"
                      value={stats?.activeUsers}
                      color="bg-green-500/10"
                    />
                    <StatCard
                      icon={<Flag className="w-5 h-5 text-yellow-400" />}
                      label="Pending Reports"
                      value={stats?.pendingReports}
                      color="bg-yellow-500/10"
                    />
                    <StatCard
                      icon={<Ban className="w-5 h-5 text-red-400" />}
                      label="Bans Today"
                      value={stats?.bansToday}
                      color="bg-red-500/10"
                    />
                  </div>
                )}
                <div className="glass-card rounded-2xl p-6">
                  <h2 className="text-sm font-semibold text-muted-foreground uppercase tracking-wider mb-4">
                    Recent Activity
                  </h2>
                  <div className="flex flex-col gap-4">
                    {MOCK_ACTIVITY.map((item, i) => (
                      <div
                        key={item.text}
                        className="flex items-center gap-3"
                        data-ocid={`admin.activity.item.${i + 1}`}
                      >
                        <div className="p-2 rounded-lg bg-white/5">
                          {item.icon}
                        </div>
                        <span className="text-sm text-foreground/80 flex-1">
                          {item.text}
                        </span>
                        <span className="text-xs text-muted-foreground flex items-center gap-1">
                          <Clock className="w-3 h-3" />
                          {item.time}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            )}

            {/* USERS */}
            {activeTab === "users" && (
              <div data-ocid="admin.users.section">
                <div className="flex flex-col sm:flex-row sm:items-center gap-4 mb-6">
                  <h1 className="text-2xl font-bold text-foreground">Users</h1>
                  <div className="relative flex-1 max-w-xs">
                    <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                    <Input
                      value={search}
                      onChange={(e) => setSearch(e.target.value)}
                      placeholder="Search by name or country…"
                      className="pl-9 bg-white/5 border-white/10 text-foreground placeholder:text-muted-foreground"
                      data-ocid="admin.users.search_input"
                    />
                  </div>
                </div>
                {usersLoading ? (
                  <div className="flex flex-col gap-2">
                    {Array.from({ length: 5 }, (_, i) => i).map((i) => (
                      <Skeleton
                        key={`skeleton-user-${i}`}
                        className="h-14 rounded-xl bg-white/5"
                      />
                    ))}
                  </div>
                ) : (
                  <div className="glass-card rounded-2xl overflow-hidden">
                    <div className="overflow-x-auto scrollbar-thin">
                      <table className="w-full">
                        <thead>
                          <tr className="border-b border-white/10">
                            <th className="text-left px-4 py-3 text-xs text-muted-foreground font-semibold uppercase tracking-wider">
                              Principal
                            </th>
                            <th className="text-left px-4 py-3 text-xs text-muted-foreground font-semibold uppercase tracking-wider">
                              Name
                            </th>
                            <th className="text-left px-4 py-3 text-xs text-muted-foreground font-semibold uppercase tracking-wider hidden sm:table-cell">
                              Country
                            </th>
                            <th className="text-center px-4 py-3 text-xs text-muted-foreground font-semibold uppercase tracking-wider hidden md:table-cell">
                              Premium
                            </th>
                            <th className="text-center px-4 py-3 text-xs text-muted-foreground font-semibold uppercase tracking-wider">
                              Banned
                            </th>
                            <th className="text-right px-4 py-3 text-xs text-muted-foreground font-semibold uppercase tracking-wider">
                              Actions
                            </th>
                          </tr>
                        </thead>
                        <tbody>
                          {filteredUsers.length === 0 ? (
                            <tr>
                              <td
                                colSpan={6}
                                className="px-4 py-12 text-center text-muted-foreground text-sm"
                                data-ocid="admin.users.empty_state"
                              >
                                No users found.
                              </td>
                            </tr>
                          ) : (
                            filteredUsers.map(
                              (user: UserProfile, i: number) => {
                                const principal =
                                  typeof user.id === "object"
                                    ? user.id.toString()
                                    : String(user.id);
                                const isBanned = user.isBanned;
                                const isPremium = user.isPremium;
                                return (
                                  <tr
                                    key={principal}
                                    className="border-b border-white/5 hover:bg-white/[0.02] transition-smooth"
                                    data-ocid={`admin.users.row.${i + 1}`}
                                  >
                                    <td className="px-4 py-3 font-mono text-xs text-muted-foreground">
                                      {truncatePrincipal(principal)}
                                    </td>
                                    <td className="px-4 py-3 text-sm text-foreground font-medium">
                                      {user.displayName}
                                    </td>
                                    <td className="px-4 py-3 text-sm text-muted-foreground hidden sm:table-cell">
                                      {user.country[0] ?? "—"}
                                    </td>
                                    <td className="px-4 py-3 text-center hidden md:table-cell">
                                      <Badge
                                        variant={
                                          isPremium ? "default" : "secondary"
                                        }
                                        className={
                                          isPremium
                                            ? "bg-yellow-500/20 text-yellow-300 border-yellow-500/30"
                                            : "bg-white/5 text-muted-foreground border-white/10"
                                        }
                                      >
                                        {isPremium ? "Pro" : "Free"}
                                      </Badge>
                                    </td>
                                    <td className="px-4 py-3 text-center">
                                      <Badge
                                        variant={
                                          isBanned ? "destructive" : "secondary"
                                        }
                                        className={
                                          isBanned
                                            ? ""
                                            : "bg-white/5 text-muted-foreground border-white/10"
                                        }
                                      >
                                        {isBanned ? "Banned" : "Active"}
                                      </Badge>
                                    </td>
                                    <td className="px-4 py-3 text-right">
                                      {isBanned ? (
                                        <Button
                                          size="sm"
                                          variant="outline"
                                          className="border-green-500/30 text-green-400 hover:bg-green-500/10"
                                          onClick={() =>
                                            unbanUser.mutate(user.id as never)
                                          }
                                          disabled={unbanUser.isPending}
                                          data-ocid={`admin.users.unban_button.${i + 1}`}
                                        >
                                          Unban
                                        </Button>
                                      ) : (
                                        <Button
                                          size="sm"
                                          variant="outline"
                                          className="border-red-500/30 text-red-400 hover:bg-red-500/10"
                                          onClick={() =>
                                            banUser.mutate({
                                              userId: user.id as never,
                                              reason: "Admin action",
                                            })
                                          }
                                          disabled={banUser.isPending}
                                          data-ocid={`admin.users.ban_button.${i + 1}`}
                                        >
                                          Ban
                                        </Button>
                                      )}
                                    </td>
                                  </tr>
                                );
                              },
                            )
                          )}
                        </tbody>
                      </table>
                    </div>
                    <div className="flex items-center justify-between px-4 py-3 border-t border-white/10">
                      <span className="text-xs text-muted-foreground">
                        Page {Number(userOffset / PAGE_SIZE) + 1}
                      </span>
                      <div className="flex gap-2">
                        <Button
                          size="sm"
                          variant="outline"
                          className="border-white/10 text-foreground"
                          disabled={userOffset === 0n}
                          onClick={() =>
                            setUserOffset((p) =>
                              p >= PAGE_SIZE ? p - PAGE_SIZE : 0n,
                            )
                          }
                          data-ocid="admin.users.pagination_prev"
                        >
                          <ChevronLeft className="w-4 h-4" />
                        </Button>
                        <Button
                          size="sm"
                          variant="outline"
                          className="border-white/10 text-foreground"
                          disabled={(users?.length ?? 0) < Number(PAGE_SIZE)}
                          onClick={() => setUserOffset((p) => p + PAGE_SIZE)}
                          data-ocid="admin.users.pagination_next"
                        >
                          <ChevronRight className="w-4 h-4" />
                        </Button>
                      </div>
                    </div>
                  </div>
                )}
              </div>
            )}

            {/* REPORTS */}
            {activeTab === "reports" && (
              <div data-ocid="admin.reports.section">
                <h1 className="text-2xl font-bold text-foreground mb-6">
                  Reports
                </h1>
                {reportsLoading ? (
                  <div className="flex flex-col gap-2">
                    {Array.from({ length: 5 }, (_, i) => i).map((i) => (
                      <Skeleton
                        key={`skeleton-report-${i}`}
                        className="h-14 rounded-xl bg-white/5"
                      />
                    ))}
                  </div>
                ) : (
                  <div className="glass-card rounded-2xl overflow-hidden">
                    <div className="overflow-x-auto scrollbar-thin">
                      <table className="w-full">
                        <thead>
                          <tr className="border-b border-white/10">
                            <th className="text-left px-4 py-3 text-xs text-muted-foreground font-semibold uppercase tracking-wider">
                              ID
                            </th>
                            <th className="text-left px-4 py-3 text-xs text-muted-foreground font-semibold uppercase tracking-wider hidden sm:table-cell">
                              Reporter
                            </th>
                            <th className="text-left px-4 py-3 text-xs text-muted-foreground font-semibold uppercase tracking-wider hidden sm:table-cell">
                              Reported
                            </th>
                            <th className="text-left px-4 py-3 text-xs text-muted-foreground font-semibold uppercase tracking-wider">
                              Reason
                            </th>
                            <th className="text-center px-4 py-3 text-xs text-muted-foreground font-semibold uppercase tracking-wider">
                              Status
                            </th>
                            <th className="text-right px-4 py-3 text-xs text-muted-foreground font-semibold uppercase tracking-wider">
                              Actions
                            </th>
                          </tr>
                        </thead>
                        <tbody>
                          {(reports ?? []).length === 0 ? (
                            <tr>
                              <td
                                colSpan={6}
                                className="px-4 py-12 text-center text-muted-foreground text-sm"
                                data-ocid="admin.reports.empty_state"
                              >
                                No reports found.
                              </td>
                            </tr>
                          ) : (
                            (reports ?? []).map((report: Report, i: number) => {
                              const isResolved = report.status === "resolved";
                              const reportId =
                                typeof report.id === "string"
                                  ? report.id
                                  : String(report.id);
                              const reporterId =
                                typeof report.reporterId === "object"
                                  ? report.reporterId.toString()
                                  : String(report.reporterId);
                              const reportedId =
                                typeof report.reportedId === "object"
                                  ? report.reportedId.toString()
                                  : String(report.reportedId);
                              return (
                                <tr
                                  key={reportId}
                                  className="border-b border-white/5 hover:bg-white/[0.02] transition-smooth"
                                  data-ocid={`admin.reports.row.${i + 1}`}
                                >
                                  <td className="px-4 py-3 font-mono text-xs text-muted-foreground">
                                    {reportId.slice(0, 8)}…
                                  </td>
                                  <td className="px-4 py-3 font-mono text-xs text-muted-foreground hidden sm:table-cell">
                                    {truncatePrincipal(reporterId)}
                                  </td>
                                  <td className="px-4 py-3 font-mono text-xs text-muted-foreground hidden sm:table-cell">
                                    {truncatePrincipal(reportedId)}
                                  </td>
                                  <td className="px-4 py-3 text-sm text-foreground/80 max-w-[160px] truncate">
                                    {report.reason}
                                  </td>
                                  <td className="px-4 py-3 text-center">
                                    <Badge
                                      variant={
                                        isResolved ? "secondary" : "default"
                                      }
                                      className={
                                        isResolved
                                          ? "bg-green-500/20 text-green-300 border-green-500/30"
                                          : "bg-yellow-500/20 text-yellow-300 border-yellow-500/30"
                                      }
                                    >
                                      {isResolved ? "Resolved" : "Pending"}
                                    </Badge>
                                  </td>
                                  <td className="px-4 py-3 text-right">
                                    <div className="flex items-center justify-end gap-2">
                                      {!isResolved && (
                                        <Button
                                          size="sm"
                                          variant="outline"
                                          className="border-green-500/30 text-green-400 hover:bg-green-500/10"
                                          onClick={() =>
                                            resolveReport.mutate({
                                              reportId,
                                              action: "resolved",
                                            })
                                          }
                                          disabled={resolveReport.isPending}
                                          data-ocid={`admin.reports.resolve_button.${i + 1}`}
                                        >
                                          Resolve
                                        </Button>
                                      )}
                                      <Button
                                        size="sm"
                                        variant="outline"
                                        className="border-red-500/30 text-red-400 hover:bg-red-500/10"
                                        onClick={() =>
                                          banUser.mutate({
                                            userId: report.reportedId as never,
                                            reason: report.reason,
                                          })
                                        }
                                        disabled={banUser.isPending}
                                        data-ocid={`admin.reports.ban_button.${i + 1}`}
                                      >
                                        Ban
                                      </Button>
                                    </div>
                                  </td>
                                </tr>
                              );
                            })
                          )}
                        </tbody>
                      </table>
                    </div>
                    <div className="flex items-center justify-between px-4 py-3 border-t border-white/10">
                      <span className="text-xs text-muted-foreground">
                        Page {Number(reportOffset / PAGE_SIZE) + 1}
                      </span>
                      <div className="flex gap-2">
                        <Button
                          size="sm"
                          variant="outline"
                          className="border-white/10 text-foreground"
                          disabled={reportOffset === 0n}
                          onClick={() =>
                            setReportOffset((p) =>
                              p >= PAGE_SIZE ? p - PAGE_SIZE : 0n,
                            )
                          }
                          data-ocid="admin.reports.pagination_prev"
                        >
                          <ChevronLeft className="w-4 h-4" />
                        </Button>
                        <Button
                          size="sm"
                          variant="outline"
                          className="border-white/10 text-foreground"
                          disabled={(reports?.length ?? 0) < Number(PAGE_SIZE)}
                          onClick={() => setReportOffset((p) => p + PAGE_SIZE)}
                          data-ocid="admin.reports.pagination_next"
                        >
                          <ChevronRight className="w-4 h-4" />
                        </Button>
                      </div>
                    </div>
                  </div>
                )}
              </div>
            )}

            {/* SESSIONS */}
            {activeTab === "sessions" && (
              <div data-ocid="admin.sessions.section">
                <h1 className="text-2xl font-bold text-foreground mb-6">
                  Live Sessions
                </h1>
                <div className="flex flex-col gap-4">
                  {MOCK_SESSIONS.map((sess, i) => (
                    <motion.div
                      key={sess.id}
                      initial={{ opacity: 0, x: -16 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: i * 0.08 }}
                      className="glass-card rounded-2xl p-6 flex flex-col sm:flex-row sm:items-center gap-4"
                      data-ocid={`admin.sessions.row.${i + 1}`}
                    >
                      <div className="flex items-center gap-3 flex-1 min-w-0">
                        <div
                          className={`w-2 h-2 rounded-full ${sess.status === "active" ? "bg-green-400 animate-pulse" : "bg-yellow-400"}`}
                        />
                        <span className="font-mono text-xs text-muted-foreground">
                          {sess.id}
                        </span>
                      </div>
                      <div className="flex items-center gap-2 text-sm text-foreground/80">
                        <span className="font-medium">{sess.user1}</span>
                        <span className="text-muted-foreground">↔</span>
                        <span className="font-medium">{sess.user2}</span>
                      </div>
                      <div className="flex items-center gap-2 text-xs text-muted-foreground">
                        <Clock className="w-3 h-3" />
                        {sess.duration}
                      </div>
                      <Badge
                        variant="secondary"
                        className={
                          sess.status === "active"
                            ? "bg-green-500/20 text-green-300 border-green-500/30"
                            : "bg-yellow-500/20 text-yellow-300 border-yellow-500/30"
                        }
                      >
                        {sess.status}
                      </Badge>
                    </motion.div>
                  ))}
                </div>
              </div>
            )}
          </motion.div>
        </main>
      </div>
    </div>
  );
}
