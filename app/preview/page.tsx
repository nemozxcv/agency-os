
"use client";

import { useMemo, useState } from "react";
import {
  Activity,
  ArrowDownRight,
  ArrowUpRight,
  Bell,
  BriefcaseBusiness,
  CalendarDays,
  Check,
  CheckCircle2,
  ChevronDown,
  ChevronRight,
  CircleAlert,
  Clock3,
  Command,
  FileText,
  FolderKanban,
  Globe,
  LayoutDashboard,
  LifeBuoy,
  ListTodo,
  Menu,
  MoreHorizontal,
  PanelLeftClose,
  PanelLeftOpen,
  Plus,
  Search,
  Settings,
  Sparkles,
  TrendingUp,
  Users,
  X,
  type LucideIcon,
} from "lucide-react";

type NavigationItem = {
  label: string;
  icon: LucideIcon;
  available?: boolean;
};

const navigationGroups: {
  title: string;
  items: NavigationItem[];
}[] = [
  {
    title: "WORKSPACE",
    items: [
      { label: "Overview", icon: LayoutDashboard, available: true },
      { label: "Clients", icon: Users },
      { label: "Projects", icon: FolderKanban },
      { label: "Tasks", icon: ListTodo },
      { label: "Calendar", icon: CalendarDays },
    ],
  },
  {
    title: "FINANCE",
    items: [
      { label: "Quotations", icon: FileText },
      { label: "Invoices", icon: BriefcaseBusiness },
      { label: "Revenue", icon: TrendingUp },
    ],
  },
  {
    title: "WEBSITE MANAGEMENT",
    items: [
      { label: "Websites", icon: Globe },
      { label: "Maintenance", icon: Activity },
      { label: "Renewals", icon: Clock3 },
    ],
  },
  {
    title: "MANAGEMENT",
    items: [
      { label: "Team", icon: Users },
      { label: "Reports", icon: TrendingUp },
    ],
  },
];

const metrics = [
  {
    label: "Active Projects",
    value: "24",
    change: "+12.5%",
    positive: true,
    description: "Compared with last month",
    icon: FolderKanban,
    iconStyle: "bg-violet-50 text-violet-600",
  },
  {
    label: "Total Clients",
    value: "38",
    change: "+8.2%",
    positive: true,
    description: "Compared with last month",
    icon: Users,
    iconStyle: "bg-blue-50 text-blue-600",
  },
  {
    label: "Monthly Revenue",
    value: "₹4,82,500",
    change: "+14.6%",
    positive: true,
    description: "Compared with last month",
    icon: TrendingUp,
    iconStyle: "bg-emerald-50 text-emerald-600",
  },
  {
    label: "Outstanding",
    value: "₹1,24,000",
    change: "-4.2%",
    positive: true,
    description: "Compared with last month",
    icon: FileText,
    iconStyle: "bg-amber-50 text-amber-600",
  },
];

const projects = [
  {
    name: "E-commerce Website",
    client: "Bliss & Co.",
    category: "Shopify Development",
    progress: 82,
    due: "18 Dec",
    status: "In progress",
    color: "#7564E8",
  },
  {
    name: "Corporate Website Redesign",
    client: "Vertex Solutions",
    category: "WordPress Development",
    progress: 64,
    due: "21 Dec",
    status: "In progress",
    color: "#3B82F6",
  },
  {
    name: "Brand Identity Design",
    client: "Nexa Studio",
    category: "UI/UX Design",
    progress: 45,
    due: "24 Dec",
    status: "In progress",
    color: "#E89B45",
  },
  {
    name: "SEO Optimization",
    client: "Growth Labs",
    category: "Digital Marketing",
    progress: 28,
    due: "28 Dec",
    status: "At risk",
    color: "#E46C73",
  },
];

const initialTasks = [
  {
    id: 1,
    title: "Finalize homepage design",
    project: "E-commerce Website",
    due: "Today",
    owner: "AK",
    mine: true,
    priority: "High",
  },
  {
    id: 2,
    title: "Review mobile responsiveness",
    project: "Corporate Website",
    due: "Today",
    owner: "VK",
    mine: false,
    priority: "Medium",
  },
  {
    id: 3,
    title: "Prepare SEO audit report",
    project: "SEO Optimization",
    due: "Tomorrow",
    owner: "AK",
    mine: true,
    priority: "High",
  },
  {
    id: 4,
    title: "Upload product photographs",
    project: "E-commerce Website",
    due: "18 Dec",
    owner: "AB",
    mine: false,
    priority: "Low",
  },
];

const teamMembers = [
  { initials: "AK", name: "Alex Kumar", role: "Project Manager", color: "#EDE9FE" },
  { initials: "VK", name: "Vikram Shah", role: "Developer", color: "#DBEAFE" },
  { initials: "AS", name: "Ananya Singh", role: "UI Designer", color: "#FCE7F3" },
  { initials: "RM", name: "Rahul Mehta", role: "Marketing", color: "#D1FAE5" },
];

const activities = [
  {
    initials: "VK",
    name: "Vikram Shah",
    action: "completed a task in",
    target: "E-commerce Website",
    time: "12 minutes ago",
    color: "#DBEAFE",
  },
  {
    initials: "AS",
    name: "Ananya Singh",
    action: "uploaded new designs to",
    target: "Brand Identity",
    time: "1 hour ago",
    color: "#FCE7F3",
  },
  {
    initials: "AK",
    name: "Alex Kumar",
    action: "created a new project",
    target: "SEO Optimization",
    time: "3 hours ago",
    color: "#EDE9FE",
  },
];

function LogoMark() {
  return (
    <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-violet-600 text-white shadow-lg shadow-violet-950/20">
      <svg
        width="21"
        height="21"
        viewBox="0 0 24 24"
        fill="none"
        aria-hidden="true"
      >
        <path
          d="M12 2.5L21 7.4V16.6L12 21.5L3 16.6V7.4L12 2.5Z"
          stroke="currentColor"
          strokeWidth="1.7"
        />
        <path
          d="M12 7L16.5 9.5V14.5L12 17L7.5 14.5V9.5L12 7Z"
          fill="currentColor"
        />
      </svg>
    </div>
  );
}

function SectionHeading({
  title,
  description,
  action,
}: {
  title: string;
  description?: string;
  action?: React.ReactNode;
}) {
  return (
    <div className="mb-5 flex items-center justify-between gap-3">
      <div>
        <h2 className="text-[15px] font-semibold tracking-tight text-slate-900">
          {title}
        </h2>
        {description && (
          <p className="mt-1 text-xs text-slate-500">{description}</p>
        )}
      </div>
      {action}
    </div>
  );
}

export default function AgencyOSPreviewPage() {
  const [collapsed, setCollapsed] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [search, setSearch] = useState("");
  const [taskFilter, setTaskFilter] = useState<"all" | "mine">("all");
  const [completedTasks, setCompletedTasks] = useState<number[]>([]);
  const [notice, setNotice] = useState("");

  const visibleTasks = useMemo(() => {
    return initialTasks.filter((task) => {
      const matchesSearch =
        task.title.toLowerCase().includes(search.toLowerCase()) ||
        task.project.toLowerCase().includes(search.toLowerCase());

      const matchesOwner =
        taskFilter === "all" || task.mine;

      return matchesSearch && matchesOwner;
    });
  }, [search, taskFilter]);

  function showNotice(message: string) {
    setNotice(message);
  }

  function handleNavigation(item: NavigationItem) {
    if (!item.available) {
      showNotice(
        `${item.label} is planned for an upcoming Agency OS development milestone.`
      );
      return;
    }

    setMobileOpen(false);
  }

  function toggleTask(id: number) {
    setCompletedTasks((current) =>
      current.includes(id)
        ? current.filter((taskId) => taskId !== id)
        : [...current, id]
    );
  }

  return (
    <div className="min-h-screen bg-[#F6F7FB] text-slate-900">
      {mobileOpen && (
        <button
          aria-label="Close navigation"
          onClick={() => setMobileOpen(false)}
          className="fixed inset-0 z-40 bg-slate-950/40 lg:hidden"
        />
      )}

      {/* SIDEBAR */}
      <aside
        className={`fixed inset-y-0 left-0 z-50 flex w-[254px] flex-col border-r border-white/10 bg-[#171923] text-white transition-all duration-300 ${
          mobileOpen ? "translate-x-0" : "-translate-x-full"
        } lg:translate-x-0 ${
          collapsed ? "lg:w-[78px]" : "lg:w-[254px]"
        }`}
      >
        {/* BRAND */}
        <div className="flex h-[72px] items-center justify-between border-b border-white/[0.07] px-5">
          <div className="flex items-center gap-3 overflow-hidden">
            <LogoMark />
            <span
              className={`whitespace-nowrap text-[17px] font-semibold tracking-tight ${
                collapsed ? "lg:hidden" : ""
              }`}
            >
              Agency<span className="text-violet-400">OS</span>
            </span>
          </div>

          <button
            onClick={() => setMobileOpen(false)}
            className="rounded-lg p-2 text-slate-400 hover:bg-white/10 lg:hidden"
            aria-label="Close sidebar"
          >
            <X size={18} />
          </button>
        </div>

        {/* WORKSPACE */}
        <div className="px-3 pt-5">
          <button
            onClick={() =>
              showNotice("Workspace switching will be connected to Better Auth organizations.")
            }
            className="flex w-full items-center gap-3 rounded-xl border border-white/10 bg-white/[0.05] p-3 text-left hover:bg-white/[0.09]"
          >
            <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-gradient-to-br from-violet-500 to-indigo-600 text-xs font-bold">
              NS
            </div>
            <div className={`min-w-0 flex-1 ${collapsed ? "lg:hidden" : ""}`}>
              <p className="truncate text-xs font-semibold">Northstar Studio</p>
              <p className="mt-1 text-[10px] text-slate-400">
                Agency workspace
              </p>
            </div>
            <ChevronDown
              size={15}
              className={`text-slate-400 ${collapsed ? "lg:hidden" : ""}`}
            />
          </button>
        </div>

        {/* NAVIGATION */}
        <nav className="mt-6 flex-1 space-y-6 overflow-y-auto px-3 pb-4">
          {navigationGroups.map((group) => (
            <div key={group.title}>
              <p
                className={`mb-2 px-3 text-[9px] font-semibold tracking-[0.16em] text-slate-500 ${
                  collapsed ? "lg:hidden" : ""
                }`}
              >
                {group.title}
              </p>

              <div className="space-y-1">
                {group.items.map((item) => {
                  const Icon = item.icon;
                  const active = item.label === "Overview";

                  return (
                    <button
                      key={item.label}
                      onClick={() => handleNavigation(item)}
                      title={collapsed ? item.label : undefined}
                      className={`group flex w-full items-center gap-3 rounded-lg px-3 py-[10px] text-left text-[12px] transition-colors ${
                        active
                          ? "bg-violet-600 text-white shadow-md shadow-violet-950/30"
                          : "text-slate-400 hover:bg-white/[0.07] hover:text-white"
                      }`}
                    >
                      <Icon size={17} className="shrink-0" />
                      <span
                        className={`flex-1 whitespace-nowrap ${
                          collapsed ? "lg:hidden" : ""
                        }`}
                      >
                        {item.label}
                      </span>

                      {!item.available && !collapsed && (
                        <span className="text-[9px] text-slate-600">
                          Soon
                        </span>
                      )}
                    </button>
                  );
                })}
              </div>
            </div>
          ))}
        </nav>

        {/* SIDEBAR FOOTER */}
        <div className="space-y-2 border-t border-white/[0.07] p-3">
          <button
            onClick={() => showNotice("Help center will be added in a later milestone.")}
            className="flex w-full items-center gap-3 rounded-lg px-3 py-2.5 text-xs text-slate-400 hover:bg-white/[0.07] hover:text-white"
          >
            <LifeBuoy size={17} />
            <span className={collapsed ? "lg:hidden" : ""}>Help & Support</span>
          </button>

          <button
            onClick={() => showNotice("Agency settings are planned for a later milestone.")}
            className="flex w-full items-center gap-3 rounded-lg px-3 py-2.5 text-xs text-slate-400 hover:bg-white/[0.07] hover:text-white"
          >
            <Settings size={17} />
            <span className={collapsed ? "lg:hidden" : ""}>Settings</span>
          </button>

          <button
            onClick={() => setCollapsed((value) => !value)}
            className="hidden w-full items-center gap-3 rounded-lg px-3 py-3 text-xs text-slate-500 hover:bg-white/[0.07] hover:text-white lg:flex"
          >
            {collapsed ? (
              <PanelLeftOpen size={17} />
            ) : (
              <PanelLeftClose size={17} />
            )}
            <span className={collapsed ? "lg:hidden" : ""}>
              Collapse sidebar
            </span>
          </button>

          <div className="flex items-center gap-3 border-t border-white/[0.07] px-2 pt-4">
            <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[#F1D8C7] text-xs font-bold text-[#563C32]">
              AM
            </div>
            <div className={`min-w-0 flex-1 ${collapsed ? "lg:hidden" : ""}`}>
              <p className="truncate text-xs font-semibold">Admin User</p>
              <p className="mt-0.5 truncate text-[10px] text-slate-500">
                Workspace Owner
              </p>
            </div>
            <MoreHorizontal
              size={17}
              className={`text-slate-500 ${collapsed ? "lg:hidden" : ""}`}
            />
          </div>
        </div>
      </aside>

      {/* MAIN APPLICATION */}
      <div
        className={`min-h-screen transition-[margin] duration-300 ${
          collapsed ? "lg:ml-[78px]" : "lg:ml-[254px]"
        }`}
      >
        {/* TOPBAR */}
        <header className="sticky top-0 z-30 flex h-[72px] items-center justify-between border-b border-slate-200/80 bg-white/90 px-4 backdrop-blur-xl sm:px-7">
          <div className="flex min-w-0 items-center gap-3">
            <button
              onClick={() => setMobileOpen(true)}
              className="rounded-lg border border-slate-200 p-2 text-slate-600 lg:hidden"
              aria-label="Open navigation"
            >
              <Menu size={19} />
            </button>

            <div className="hidden items-center gap-2 text-xs text-slate-400 sm:flex">
              <span>Workspace</span>
              <ChevronRight size={13} />
              <span className="font-medium text-slate-700">Overview</span>
            </div>

            <div className="flex items-center gap-2 sm:hidden">
              <LogoMark />
              <span className="text-sm font-semibold">
                Agency<span className="text-violet-600">OS</span>
              </span>
            </div>
          </div>

          <div className="flex items-center gap-2 sm:gap-4">
            <div className="relative hidden w-[220px] md:block xl:w-[280px]">
              <Search
                size={15}
                className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400"
              />
              <input
                value={search}
                onChange={(event) => setSearch(event.target.value)}
                placeholder="Search tasks and projects..."
                className="h-9 w-full rounded-lg border border-slate-200 bg-[#F9FAFC] pl-9 pr-12 text-xs outline-none transition focus:border-violet-300 focus:ring-2 focus:ring-violet-100"
              />
              <span className="absolute right-2 top-1/2 -translate-y-1/2 rounded border border-slate-200 bg-white px-1.5 py-0.5 text-[9px] text-slate-400">
                <Command size={10} className="inline" /> K
              </span>
            </div>

            <button
              onClick={() => showNotice("You are all caught up. Notifications will be connected later.")}
              aria-label="Notifications"
              className="relative rounded-lg p-2 text-slate-500 hover:bg-slate-100"
            >
              <Bell size={19} />
              <span className="absolute right-1.5 top-1.5 h-2 w-2 rounded-full border-2 border-white bg-violet-500" />
            </button>

            <div className="hidden h-7 w-px bg-slate-200 sm:block" />

            <button
              onClick={() => showNotice("Account settings will be connected in a later milestone.")}
              className="flex items-center gap-2"
            >
              <div className="flex h-8 w-8 items-center justify-center rounded-full bg-[#F1D8C7] text-[10px] font-bold text-[#563C32]">
                AM
              </div>
              <ChevronDown size={14} className="hidden text-slate-400 sm:block" />
            </button>
          </div>
        </header>

        {/* DASHBOARD CONTENT */}
        <main className="mx-auto max-w-[1500px] p-4 sm:p-7 lg:p-9">
          <div className="mb-7 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <div className="mb-2 flex items-center gap-2">
                <span className="rounded-full border border-violet-100 bg-violet-50 px-2.5 py-1 text-[9px] font-semibold tracking-wide text-violet-700">
                  AGENCY OVERVIEW
                </span>
                <span className="text-[10px] text-slate-400">
                  Demo data
                </span>
              </div>

              <h1 className="text-[25px] font-semibold tracking-[-0.8px] text-slate-900 sm:text-[29px]">
                Good afternoon, Admin
              </h1>
              <p className="mt-1.5 text-xs text-slate-500 sm:text-sm">
                Here&apos;s what&apos;s happening with your agency today.
              </p>
            </div>

            <button
              onClick={() => showNotice("The project creation form will be built in the Projects module.")}
              className="flex h-10 items-center justify-center gap-2 rounded-lg bg-violet-600 px-4 text-xs font-semibold text-white shadow-sm shadow-violet-200 transition hover:bg-violet-700"
            >
              <Plus size={16} />
              New Project
            </button>
          </div>

          {notice && (
            <div
              role="status"
              className="mb-5 flex items-center justify-between gap-3 rounded-lg border border-violet-100 bg-violet-50 px-4 py-3 text-xs text-violet-800"
            >
              <span>{notice}</span>
              <button
                onClick={() => setNotice("")}
                aria-label="Dismiss message"
                className="shrink-0 rounded p-1 hover:bg-violet-100"
              >
                <X size={15} />
              </button>
            </div>
          )}

          {/* KPI CARDS */}
          <section className="grid grid-cols-1 gap-4 sm:grid-cols-2 2xl:grid-cols-4">
            {metrics.map((metric) => {
              const Icon = metric.icon;

              return (
                <div
                  key={metric.label}
                  className="rounded-xl border border-slate-200/80 bg-white p-5 shadow-[0_2px_8px_rgba(15,23,42,0.025)] transition hover:-translate-y-0.5 hover:shadow-md"
                >
                  <div className="flex items-start justify-between">
                    <p className="text-xs font-medium text-slate-500">
                      {metric.label}
                    </p>
                    <div
                      className={`flex h-9 w-9 items-center justify-center rounded-lg ${metric.iconStyle}`}
                    >
                      <Icon size={18} />
                    </div>
                  </div>

                  <p className="mt-4 text-[25px] font-semibold tracking-[-1px] text-slate-900">
                    {metric.value}
                  </p>

                  <div className="mt-3 flex flex-wrap items-center gap-2">
                    <span className="flex items-center gap-0.5 text-[10px] font-semibold text-emerald-600">
                      {metric.positive ? (
                        <ArrowUpRight size={13} />
                      ) : (
                        <ArrowDownRight size={13} />
                      )}
                      {metric.change}
                    </span>
                    <span className="text-[10px] text-slate-400">
                      {metric.description}
                    </span>
                  </div>
                </div>
              );
            })}
          </section>

          {/* MAIN CONTENT GRID */}
          <div className="mt-6 grid grid-cols-1 gap-5 2xl:grid-cols-[minmax(0,1.5fr)_minmax(320px,0.9fr)]">
            {/* LEFT COLUMN */}
            <div className="space-y-5">
              {/* REVENUE CHART */}
              <section className="rounded-xl border border-slate-200/80 bg-white p-5 shadow-[0_2px_8px_rgba(15,23,42,0.025)] sm:p-6">
                <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
                  <div>
                    <h2 className="text-sm font-semibold text-slate-900">
                      Revenue Overview
                    </h2>
                    <p className="mt-1 text-[11px] text-slate-400">
                      Your agency&apos;s revenue performance
                    </p>
                  </div>

                  <button
                    onClick={() => showNotice("Revenue reporting filters will be connected to real financial records later.")}
                    className="flex items-center gap-2 rounded-lg border border-slate-200 px-3 py-2 text-[10px] font-medium text-slate-600 hover:bg-slate-50"
                  >
                    Last 7 months
                    <ChevronDown size={13} />
                  </button>
                </div>

                <div className="mb-5 flex flex-wrap items-end justify-between gap-3">
                  <div>
                    <p className="text-[25px] font-semibold tracking-tight text-slate-900">
                      ₹32,84,500
                    </p>
                    <p className="mt-1 flex items-center gap-1 text-[10px] text-emerald-600">
                      <TrendingUp size={13} />
                      14.6% growth in revenue
                    </p>
                  </div>

                  <div className="flex items-center gap-2 text-[10px] text-slate-400">
                    <span className="h-2 w-2 rounded-full bg-violet-500" />
                    Revenue
                    <span className="ml-2 h-2 w-2 rounded-full bg-slate-300" />
                    Previous period
                  </div>
                </div>

                <div className="w-full overflow-hidden">
                  <svg
                    viewBox="0 0 680 220"
                    className="h-auto w-full overflow-visible"
                    role="img"
                    aria-label="Illustrative revenue chart showing growth over seven months"
                  >
                    <defs>
                      <linearGradient
                        id="agencyRevenueFill"
                        x1="0"
                        y1="0"
                        x2="0"
                        y2="1"
                      >
                        <stop offset="0%" stopColor="#7564E8" stopOpacity="0.20" />
                        <stop offset="100%" stopColor="#7564E8" stopOpacity="0" />
                      </linearGradient>
                    </defs>

                    {[30, 75, 120, 165].map((y) => (
                      <line
                        key={y}
                        x1="35"
                        y1={y}
                        x2="660"
                        y2={y}
                        stroke="#EEF0F5"
                        strokeDasharray="4 5"
                      />
                    ))}

                    <path
                      d="M35 159 C75 152 90 145 125 150 S185 125 215 135 S270 117 305 124 S365 94 395 109 S455 78 485 92 S540 59 575 77 S625 37 660 33 L660 190 L35 190 Z"
                      fill="url(#agencyRevenueFill)"
                    />

                    <path
                      d="M35 159 C75 152 90 145 125 150 S185 125 215 135 S270 117 305 124 S365 94 395 109 S455 78 485 92 S540 59 575 77 S625 37 660 33"
                      fill="none"
                      stroke="#7564E8"
                      strokeWidth="3"
                      strokeLinecap="round"
                    />

                    {[35, 125, 215, 305, 395, 485, 575, 660].map(
                      (x, index) => {
                        const y = [159, 150, 135, 124, 109, 92, 77, 33][index];
                        return (
                          <circle
                            key={x}
                            cx={x}
                            cy={y}
                            r="4"
                            fill="white"
                            stroke="#7564E8"
                            strokeWidth="2"
                          />
                        );
                      }
                    )}

                    {["Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"].map(
                      (month, index) => (
                        <text
                          key={month}
                          x={80 + index * 93}
                          y="214"
                          fontSize="10"
                          fill="#94A3B8"
                          textAnchor="middle"
                        >
                          {month}
                        </text>
                      )
                    )}
                  </svg>
                </div>
              </section>

              {/* PROJECTS */}
              <section className="rounded-xl border border-slate-200/80 bg-white p-5 shadow-[0_2px_8px_rgba(15,23,42,0.025)] sm:p-6">
                <SectionHeading
                  title="Active Projects"
                  description="Monitor your team's ongoing work"
                  action={
                    <button
                      onClick={() => showNotice("The full project workspace is coming in the next development milestone.")}
                      className="flex items-center gap-1 text-[10px] font-semibold text-violet-600 hover:text-violet-800"
                    >
                      View all <ChevronRight size={13} />
                    </button>
                  }
                />

                <div className="space-y-5">
                  {projects.map((project) => (
                    <div key={project.name}>
                      <div className="flex flex-wrap items-start justify-between gap-2">
                        <div className="flex min-w-0 items-start gap-3">
                          <div
                            className="mt-1 h-8 w-1 shrink-0 rounded-full"
                            style={{ backgroundColor: project.color }}
                          />
                          <div className="min-w-0">
                            <p className="truncate text-xs font-semibold text-slate-800">
                              {project.name}
                            </p>
                            <p className="mt-1 text-[10px] text-slate-400">
                              {project.client} · {project.category}
                            </p>
                          </div>
                        </div>

                        <div className="text-right">
                          <p className="text-xs font-semibold text-slate-800">
                            {project.progress}%
                          </p>
                          <p className="mt-1 text-[10px] text-slate-400">
                            Due {project.due}
                          </p>
                        </div>
                      </div>

                      <div className="ml-4 mt-3 h-1.5 overflow-hidden rounded-full bg-slate-100">
                        <div
                          className="h-full rounded-full transition-all"
                          style={{
                            width: `${project.progress}%`,
                            backgroundColor: project.color,
                          }}
                        />
                      </div>
                    </div>
                  ))}
                </div>
              </section>

              {/* TEAM */}
              <section className="rounded-xl border border-slate-200/80 bg-white p-5 shadow-[0_2px_8px_rgba(15,23,42,0.025)] sm:p-6">
                <SectionHeading
                  title="Your Team"
                  description="People working across your projects"
                  action={
                    <button
                      onClick={() => showNotice("Team management will be connected to workspace memberships later.")}
                      className="flex items-center gap-1 text-[10px] font-semibold text-violet-600"
                    >
                      Manage team <ChevronRight size={13} />
                    </button>
                  }
                />

                <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                  {teamMembers.map((member) => (
                    <div
                      key={member.initials}
                      className="flex items-center gap-3 rounded-lg border border-slate-100 p-3"
                    >
                      <div
                        className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full text-[10px] font-bold text-slate-700"
                        style={{ backgroundColor: member.color }}
                      >
                        {member.initials}
                      </div>
                      <div className="min-w-0">
                        <p className="truncate text-xs font-semibold text-slate-800">
                          {member.name}
                        </p>
                        <p className="mt-1 text-[10px] text-slate-400">
                          {member.role}
                        </p>
                      </div>
                      <span className="ml-auto h-2 w-2 rounded-full bg-emerald-400" />
                    </div>
                  ))}
                </div>
              </section>
            </div>

            {/* RIGHT COLUMN */}
            <div className="space-y-5">
              {/* TASKS */}
              <section className="rounded-xl border border-slate-200/80 bg-white p-5 shadow-[0_2px_8px_rgba(15,23,42,0.025)] sm:p-6">
                <SectionHeading
                  title="My Tasks"
                  description="Stay on top of your priorities"
                  action={
                    <button
                      onClick={() => showNotice("Task management will be developed as a separate module.")}
                      className="rounded-lg border border-slate-200 p-2 text-slate-500 hover:bg-slate-50"
                      aria-label="Task options"
                    >
                      <MoreHorizontal size={17} />
                    </button>
                  }
                />

                <div className="mb-4 flex items-center gap-1 rounded-lg bg-slate-100 p-1">
                  <button
                    onClick={() => setTaskFilter("all")}
                    className={`flex-1 rounded-md px-3 py-2 text-[10px] font-semibold ${
                      taskFilter === "all"
                        ? "bg-white text-slate-800 shadow-sm"
                        : "text-slate-500"
                    }`}
                  >
                    All tasks
                  </button>
                  <button
                    onClick={() => setTaskFilter("mine")}
                    className={`flex-1 rounded-md px-3 py-2 text-[10px] font-semibold ${
                      taskFilter === "mine"
                        ? "bg-white text-slate-800 shadow-sm"
                        : "text-slate-500"
                    }`}
                  >
                    Assigned to me
                  </button>
                </div>

                <div className="space-y-1">
                  {visibleTasks.map((task) => {
                    const isCompleted = completedTasks.includes(task.id);

                    return (
                      <div
                        key={task.id}
                        className="flex items-start gap-3 border-b border-slate-100 py-3 last:border-0"
                      >
                        <button
                          onClick={() => toggleTask(task.id)}
                          aria-label={
                            isCompleted ? "Mark task incomplete" : "Complete task"
                          }
                          className={`mt-0.5 flex h-[17px] w-[17px] shrink-0 items-center justify-center rounded-full border transition ${
                            isCompleted
                              ? "border-emerald-500 bg-emerald-500 text-white"
                              : "border-slate-300 hover:border-violet-500"
                          }`}
                        >
                          {isCompleted && <Check size={11} />}
                        </button>

                        <div className="min-w-0 flex-1">
                          <p
                            className={`text-[11px] font-medium ${
                              isCompleted
                                ? "text-slate-400 line-through"
                                : "text-slate-800"
                            }`}
                          >
                            {task.title}
                          </p>
                          <p className="mt-1 text-[10px] text-slate-400">
                            {task.project}
                          </p>
                          <div className="mt-2 flex flex-wrap items-center gap-2">
                            <span className="flex items-center gap-1 text-[9px] text-slate-400">
                              <CalendarDays size={11} /> {task.due}
                            </span>
                            <span
                              className={`rounded px-1.5 py-0.5 text-[9px] font-semibold ${
                                task.priority === "High"
                                  ? "bg-rose-50 text-rose-600"
                                  : task.priority === "Medium"
                                    ? "bg-amber-50 text-amber-600"
                                    : "bg-slate-100 text-slate-500"
                              }`}
                            >
                              {task.priority}
                            </span>
                          </div>
                        </div>

                        <div className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-violet-100 text-[9px] font-bold text-violet-700">
                          {task.owner}
                        </div>
                      </div>
                    );
                  })}

                  {visibleTasks.length === 0 && (
                    <div className="py-8 text-center text-xs text-slate-400">
                      No matching tasks found.
                    </div>
                  )}
                </div>

                <button
                  onClick={() => showNotice("The full task list will be available in the Tasks module.")}
                  className="mt-4 flex w-full items-center justify-center gap-1 rounded-lg border border-slate-200 py-2.5 text-[10px] font-semibold text-slate-600 hover:bg-slate-50"
                >
                  View all tasks <ChevronRight size={13} />
                </button>
              </section>

              {/* UPCOMING DEADLINES */}
              <section className="rounded-xl border border-slate-200/80 bg-white p-5 shadow-[0_2px_8px_rgba(15,23,42,0.025)] sm:p-6">
                <SectionHeading
                  title="Upcoming Deadlines"
                  description="Important dates to remember"
                  action={
                    <button
                      onClick={() => showNotice("Calendar functionality is planned for a future milestone.")}
                      aria-label="Open calendar"
                      className="rounded-lg border border-slate-200 p-2 text-slate-500 hover:bg-slate-50"
                    >
                      <CalendarDays size={16} />
                    </button>
                  }
                />

                <div className="space-y-4">
                  {[
                    {
                      day: "15",
                      month: "DEC",
                      title: "Monthly SEO Report",
                      subtitle: "Growth Labs",
                      color: "bg-violet-50 text-violet-700",
                    },
                    {
                      day: "18",
                      month: "DEC",
                      title: "Website Delivery",
                      subtitle: "Bliss & Co.",
                      color: "bg-blue-50 text-blue-700",
                    },
                    {
                      day: "21",
                      month: "DEC",
                      title: "Design Presentation",
                      subtitle: "Vertex Solutions",
                      color: "bg-amber-50 text-amber-700",
                    },
                  ].map((deadline) => (
                    <div
                      key={deadline.title}
                      className="flex items-center gap-3"
                    >
                      <div
                        className={`flex h-11 w-11 shrink-0 flex-col items-center justify-center rounded-lg ${deadline.color}`}
                      >
                        <span className="text-sm font-bold leading-none">
                          {deadline.day}
                        </span>
                        <span className="mt-1 text-[8px] font-semibold tracking-wide">
                          {deadline.month}
                        </span>
                      </div>
                      <div className="min-w-0">
                        <p className="truncate text-[11px] font-semibold text-slate-800">
                          {deadline.title}
                        </p>
                        <p className="mt-1 text-[10px] text-slate-400">
                          {deadline.subtitle}
                        </p>
                      </div>
                      <ChevronRight
                        size={14}
                        className="ml-auto shrink-0 text-slate-300"
                      />
                    </div>
                  ))}
                </div>
              </section>

              {/* ACTIVITY */}
              <section className="rounded-xl border border-slate-200/80 bg-white p-5 shadow-[0_2px_8px_rgba(15,23,42,0.025)] sm:p-6">
                <SectionHeading
                  title="Recent Activity"
                  description="Latest updates from your team"
                  action={
                    <Activity size={16} className="text-slate-400" />
                  }
                />

                <div className="space-y-5">
                  {activities.map((activity) => (
                    <div
                      key={activity.name}
                      className="flex items-start gap-3"
                    >
                      <div
                        className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full text-[9px] font-bold text-slate-700"
                        style={{ backgroundColor: activity.color }}
                      >
                        {activity.initials}
                      </div>

                      <div className="min-w-0">
                        <p className="text-[10px] leading-[1.8] text-slate-600">
                          <strong className="font-semibold text-slate-800">
                            {activity.name}
                          </strong>{" "}
                          {activity.action}{" "}
                          <strong className="font-semibold text-slate-800">
                            {activity.target}
                          </strong>
                        </p>
                        <p className="mt-1 text-[9px] text-slate-400">
                          {activity.time}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>

                <button
                  onClick={() => showNotice("The complete activity timeline will be added later.")}
                  className="mt-5 flex w-full items-center justify-center gap-1 border-t border-slate-100 pt-4 text-[10px] font-semibold text-violet-600 hover:text-violet-800"
                >
                  View activity history <ChevronRight size={13} />
                </button>
              </section>
            </div>
          </div>

          {/* FOOTER */}
          <footer className="mt-9 flex flex-col items-center justify-between gap-2 border-t border-slate-200/80 pt-5 text-[10px] text-slate-400 sm:flex-row">
            <p>
              © 2026 Agency OS. Built for agencies that build.
            </p>
            <div className="flex items-center gap-4">
              <span className="flex items-center gap-1">
                <CheckCircle2 size={12} className="text-emerald-500" />
                Preview environment
              </span>
              <span>Version 0.1.0</span>
            </div>
          </footer>
        </main>
      </div>
    </div>
  );
}
