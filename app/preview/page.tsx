"use client";

import {
  useMemo,
  useRef,
  useState,
  type FormEvent,
  type ReactNode,
} from "react";
import {
  Activity,
  ArrowDownRight,
  ArrowUpRight,
  Bell,
  CalendarDays,
  Check,
  CheckCheck,
  ChevronDown,
  ChevronRight,
  CircleHelp,
  Clock3,
  Command,
  CreditCard,
  FileText,
  FolderKanban,
  Globe2,
  LayoutDashboard,
  LifeBuoy,
  ListChecks,
  Menu,
  MoreHorizontal,
  PanelLeftClose,
  PanelLeftOpen,
  Plus,
  Search,
  Settings2,
  Sparkles,
  TrendingUp,
  Users,
  X,
  type LucideIcon,
} from "lucide-react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";

 gsap.registerPlugin(ScrollTrigger, useGSAP);

type NavigationItem = {
  label: string;
  icon: LucideIcon;
  section: string;
};

type Project = {
  id: number;
  name: string;
  client: string;
  category: string;
  progress: number;
  due: string;
  status: "In progress" | "At risk" | "Planning";
  color: string;
};

type Task = {
  id: number;
  title: string;
  project: string;
  due: string;
  owner: string;
  mine: boolean;
  priority: "High" | "Medium" | "Low";
  completed: boolean;
};

type RangeKey = "7D" | "30D" | "90D" | "1Y";

const navigationGroups: { title: string; items: NavigationItem[] }[] = [
  {
    title: "WORKSPACE",
    items: [
      { label: "Overview", icon: LayoutDashboard, section: "Workspace" },
      { label: "Clients", icon: Users, section: "Workspace" },
      { label: "Projects", icon: FolderKanban, section: "Workspace" },
      { label: "Tasks", icon: ListChecks, section: "Workspace" },
      { label: "Calendar", icon: CalendarDays, section: "Workspace" },
    ],
  },
  {
    title: "FINANCE",
    items: [
      { label: "Quotations", icon: FileText, section: "Finance" },
      { label: "Invoices", icon: CreditCard, section: "Finance" },
      { label: "Revenue", icon: TrendingUp, section: "Finance" },
    ],
  },
  {
    title: "WEBSITE OPERATIONS",
    items: [
      { label: "Websites", icon: Globe2, section: "Operations" },
      { label: "Maintenance", icon: Activity, section: "Operations" },
      { label: "Renewals", icon: Clock3, section: "Operations" },
    ],
  },
  {
    title: "ORGANIZATION",
    items: [
      { label: "Team", icon: Users, section: "Organization" },
      { label: "Reports", icon: TrendingUp, section: "Organization" },
    ],
  },
];

const initialProjects: Project[] = [
  {
    id: 1,
    name: "E-commerce experience redesign",
    client: "BlisseAllure",
    category: "Shopify development",
    progress: 82,
    due: "18 Dec",
    status: "In progress",
    color: "#7661E8",
  },
  {
    id: 2,
    name: "Corporate website launch",
    client: "Vertex Solutions",
    category: "WordPress development",
    progress: 64,
    due: "21 Dec",
    status: "In progress",
    color: "#4C91DD",
  },
  {
    id: 3,
    name: "Brand identity system",
    client: "Nexa Studio",
    category: "UI/UX design",
    progress: 45,
    due: "24 Dec",
    status: "In progress",
    color: "#D99B4D",
  },
  {
    id: 4,
    name: "Technical SEO sprint",
    client: "Growth Labs",
    category: "Search optimization",
    progress: 28,
    due: "28 Dec",
    status: "At risk",
    color: "#D96F79",
  },
];

const initialTasks: Task[] = [
  {
    id: 1,
    title: "Finalize homepage design",
    project: "BlisseAllure website",
    due: "Today",
    owner: "AK",
    mine: true,
    priority: "High",
    completed: false,
  },
  {
    id: 2,
    title: "Review mobile responsiveness",
    project: "Vertex corporate website",
    due: "Today",
    owner: "VK",
    mine: false,
    priority: "Medium",
    completed: false,
  },
  {
    id: 3,
    title: "Prepare SEO audit report",
    project: "Growth Labs SEO",
    due: "Tomorrow",
    owner: "AK",
    mine: true,
    priority: "High",
    completed: false,
  },
  {
    id: 4,
    title: "Upload product photographs",
    project: "BlisseAllure website",
    due: "18 Dec",
    owner: "AB",
    mine: false,
    priority: "Low",
    completed: false,
  },
];

const teamMembers = [
  { initials: "AK", name: "Aman Kumar", role: "Project lead", color: "lavender" },
  { initials: "VK", name: "Vikram Shah", role: "Developer", color: "blue" },
  { initials: "AS", name: "Ananya Singh", role: "UI/UX designer", color: "pink" },
  { initials: "AB", name: "Abhigyan Bose", role: "Developer", color: "mint" },
];

const activities = [
  {
    initials: "VK",
    name: "Vikram Shah",
    action: "completed a task in",
    target: "BlisseAllure website",
    time: "12 min ago",
    color: "blue",
  },
  {
    initials: "AS",
    name: "Ananya Singh",
    action: "uploaded new design files to",
    target: "Brand identity system",
    time: "1 hr ago",
    color: "pink",
  },
  {
    initials: "AK",
    name: "Aman Kumar",
    action: "created a project for",
    target: "Growth Labs",
    time: "3 hrs ago",
    color: "lavender",
  },
];

const revenueRanges: Record<RangeKey, { total: string; change: string; labels: string[]; values: number[] }> = {
  "7D": {
    total: "₹1,24,000",
    change: "+6.8%",
    labels: ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"],
    values: [38, 48, 43, 62, 58, 78, 86],
  },
  "30D": {
    total: "₹4,82,500",
    change: "+14.6%",
    labels: ["Week 1", "Week 2", "Week 3", "Week 4", "Week 5"],
    values: [32, 45, 42, 69, 86],
  },
  "90D": {
    total: "₹12,48,000",
    change: "+11.2%",
    labels: ["Oct", "Nov", "Dec"],
    values: [42, 63, 88],
  },
  "1Y": {
    total: "₹32,84,500",
    change: "+18.4%",
    labels: ["Jan", "Mar", "May", "Jul", "Sep", "Nov", "Dec"],
    values: [22, 34, 32, 48, 59, 72, 91],
  },
};

function LogoMark() {
  return (
    <span className="ao-logo-mark" aria-hidden="true">
      <svg viewBox="0 0 32 32" fill="none">
        <path d="M16 2.8 28.1 9.4v13.2L16 29.2 3.9 22.6V9.4L16 2.8Z" stroke="currentColor" strokeWidth="1.6" />
        <path d="m16 8.1 7.1 3.9v8L16 23.9l-7.1-3.9v-8L16 8.1Z" fill="currentColor" />
      </svg>
    </span>
  );
}

function Avatar({ initials, tone = "lavender", size = "normal" }: { initials: string; tone?: string; size?: "normal" | "small" }) {
  return <span className={`ao-avatar ao-avatar--${tone} ${size === "small" ? "ao-avatar--small" : ""}`}>{initials}</span>;
}

function PanelHeading({ title, description, action }: { title: string; description?: string; action?: ReactNode }) {
  return (
    <div className="ao-panel-heading">
      <div>
        <h2>{title}</h2>
        {description ? <p>{description}</p> : null}
      </div>
      {action}
    </div>
  );
}

function MetricCard({
  label,
  value,
  change,
  note,
  icon: Icon,
  tone,
  direction = "up",
}: {
  label: string;
  value: string;
  change: string;
  note: string;
  icon: LucideIcon;
  tone: string;
  direction?: "up" | "down";
}) {
  return (
    <article className="ao-metric-card" data-reveal>
      <div className="ao-metric-topline">
        <span className="ao-eyebrow">{label}</span>
        <span className={`ao-metric-icon ao-tone-${tone}`}><Icon size={18} strokeWidth={1.8} /></span>
      </div>
      <div className="ao-metric-value">{value}</div>
      <div className="ao-metric-foot">
        <span className={`ao-change ${direction === "down" ? "ao-change--down" : ""}`}>
          {direction === "down" ? <ArrowDownRight size={13} /> : <ArrowUpRight size={13} />}
          {change}
        </span>
        <span>{note}</span>
      </div>
    </article>
  );
}

function makeChartPoints(values: number[]) {
  const top = 16;
  const bottom = 178;
  const left = 22;
  const right = 658;
  const min = Math.min(...values) - 8;
  const max = Math.max(...values) + 8;
  const span = Math.max(max - min, 1);
  return values.map((value, index) => ({
    x: left + (index * (right - left)) / Math.max(values.length - 1, 1),
    y: bottom - ((value - min) / span) * (bottom - top),
  }));
}

export default function AgencyOSPreviewPage() {
  const rootRef = useRef<HTMLDivElement>(null);
  const [collapsed, setCollapsed] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [workspaceOpen, setWorkspaceOpen] = useState(false);
  const [selectedWorkspace, setSelectedWorkspace] = useState("Full Stack Digitals");
  const [activeNav, setActiveNav] = useState("Overview");
  const [search, setSearch] = useState("");
  const [range, setRange] = useState<RangeKey>("30D");
  const [taskFilter, setTaskFilter] = useState<"all" | "mine">("all");
  const [tasks, setTasks] = useState(initialTasks);
  const [projects, setProjects] = useState(initialProjects);
  const [notice, setNotice] = useState("");
  const [notificationsOpen, setNotificationsOpen] = useState(false);
  const [projectModalOpen, setProjectModalOpen] = useState(false);
  const [projectName, setProjectName] = useState("");
  const [projectClient, setProjectClient] = useState("");

  useGSAP(() => {
    const media = gsap.matchMedia();

    media.add("(prefers-reduced-motion: no-preference)", () => {
      gsap.utils.toArray<HTMLElement>("[data-reveal]").forEach((element) => {
        gsap.fromTo(
          element,
          { autoAlpha: 0, y: 22 },
          {
            autoAlpha: 1,
            y: 0,
            duration: 0.72,
            ease: "power3.out",
            scrollTrigger: {
              trigger: element,
              start: "top 94%",
              once: true,
            },
          },
        );
      });

      gsap.to("[data-parallax]", {
        yPercent: 14,
        ease: "none",
        scrollTrigger: {
          trigger: rootRef.current,
          start: "top top",
          end: "bottom top",
          scrub: 0.8,
        },
      });

      gsap.fromTo(
        ".ao-hero-copy > *",
        { y: 16, autoAlpha: 0 },
        { y: 0, autoAlpha: 1, duration: 0.7, stagger: 0.08, ease: "power3.out", delay: 0.1 },
      );
    });

    return () => media.revert();
  }, { scope: rootRef });

  const filteredTasks = useMemo(() => {
    const query = search.trim().toLowerCase();
    return tasks.filter((task) => {
      const matchesSearch = !query || `${task.title} ${task.project}`.toLowerCase().includes(query);
      const matchesOwner = taskFilter === "all" || task.mine;
      return matchesSearch && matchesOwner;
    });
  }, [search, taskFilter, tasks]);

  const chart = revenueRanges[range];
  const chartPoints = useMemo(() => makeChartPoints(chart.values), [chart.values]);
  const polyline = chartPoints.map((point) => `${point.x},${point.y}`).join(" ");
  const firstPoint = chartPoints[0] ?? { x: 22, y: 178 };
  const lastPoint = chartPoints[chartPoints.length - 1] ?? { x: 658, y: 178 };
  const areaPoints = `${firstPoint.x},190 ${polyline} ${lastPoint.x},190`;

  function announce(message: string) {
    setNotice(message);
    window.setTimeout(() => setNotice((current) => current === message ? "" : current), 3600);
  }

  function handleNavigation(item: NavigationItem) {
    setActiveNav(item.label);
    setMobileOpen(false);
    if (item.label !== "Overview") {
      announce(`${item.label} will be opened when that module is implemented.`);
    }
  }

  function toggleTask(id: number) {
    setTasks((current) => current.map((task) => task.id === id ? { ...task, completed: !task.completed } : task));
  }

  function createProject(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const cleanName = projectName.trim();
    const cleanClient = projectClient.trim();
    if (!cleanName || !cleanClient) return;
    setProjects((current) => [
      {
        id: Date.now(),
        name: cleanName,
        client: cleanClient,
        category: "New project",
        progress: 0,
        due: "To schedule",
        status: "Planning",
        color: "#7661E8",
      },
      ...current,
    ]);
    setProjectName("");
    setProjectClient("");
    setProjectModalOpen(false);
    announce("Project added to this preview session. It is not saved to a database.");
  }

  return (
    <div className="agency-os" ref={rootRef}>
      <div className="ao-ambient ao-ambient--one" data-parallax aria-hidden="true" />
      <div className="ao-ambient ao-ambient--two" data-parallax aria-hidden="true" />

      {mobileOpen ? <button className="ao-mobile-scrim" onClick={() => setMobileOpen(false)} aria-label="Close navigation" /> : null}

      <aside className={`ao-sidebar ${collapsed ? "ao-sidebar--collapsed" : ""} ${mobileOpen ? "ao-sidebar--mobile-open" : ""}`}>
        <div className="ao-brand-row">
          <div className="ao-brand-lockup"><LogoMark /><span>Agency<span className="ao-brand-accent">OS</span></span></div>
          <button className="ao-icon-button ao-sidebar-close" onClick={() => setMobileOpen(false)} aria-label="Close sidebar"><X size={18} /></button>
        </div>

        <div className="ao-workspace-wrap">
          <button className="ao-workspace-switcher" onClick={() => setWorkspaceOpen((value) => !value)} aria-expanded={workspaceOpen}>
            <span className="ao-workspace-mark">{selectedWorkspace.slice(0, 2).toUpperCase()}</span>
            <span className="ao-workspace-text"><strong>{selectedWorkspace}</strong><small>Agency workspace</small></span>
            <ChevronDown size={15} className={workspaceOpen ? "ao-rotate" : ""} />
          </button>
          {workspaceOpen ? (
            <div className="ao-workspace-menu">
              {["Full Stack Digitals", "AmanWebHead", "Demo Workspace"].map((workspace) => (
                <button key={workspace} onClick={() => { setSelectedWorkspace(workspace); setWorkspaceOpen(false); announce(`Preview workspace changed to ${workspace}.`); }}>
                  <span className="ao-workspace-menu-mark">{workspace.slice(0, 2).toUpperCase()}</span>
                  <span>{workspace}</span>
                  {selectedWorkspace === workspace ? <Check size={14} /> : null}
                </button>
              ))}
              <p>Workspace switching is a local preview interaction.</p>
            </div>
          ) : null}
        </div>

        <nav className="ao-nav" aria-label="Main navigation">
          {navigationGroups.map((group) => (
            <div className="ao-nav-group" key={group.title}>
              <p className="ao-nav-label">{group.title}</p>
              {group.items.map((item) => {
                const Icon = item.icon;
                return (
                  <button key={item.label} className={`ao-nav-item ${activeNav === item.label ? "is-active" : ""}`} onClick={() => handleNavigation(item)} title={collapsed ? item.label : undefined}>
                    <Icon size={17} strokeWidth={1.8} />
                    <span>{item.label}</span>
                    {item.label !== "Overview" ? <span className="ao-nav-soon">Soon</span> : null}
                  </button>
                );
              })}
            </div>
          ))}
        </nav>

        <div className="ao-sidebar-bottom">
          <button className="ao-nav-item" onClick={() => announce("Help and support will be added in a future milestone.")}><LifeBuoy size={17} /><span>Help & Support</span></button>
          <button className="ao-nav-item" onClick={() => announce("Workspace settings will be added in a future milestone.")}><Settings2 size={17} /><span>Settings</span></button>
          <button className="ao-collapse-button" onClick={() => setCollapsed((value) => !value)}>
            {collapsed ? <PanelLeftOpen size={17} /> : <PanelLeftClose size={17} />}
            <span>{collapsed ? "Expand sidebar" : "Collapse sidebar"}</span>
          </button>
          <div className="ao-user-card">
            <Avatar initials="AM" tone="sand" />
            <div className="ao-user-copy"><strong>Aman Kumar</strong><small>Workspace owner</small></div>
            <button className="ao-user-more" onClick={() => announce("Profile settings will be connected later.")} aria-label="User menu"><MoreHorizontal size={18} /></button>
          </div>
        </div>
      </aside>

      <div className={`ao-main ${collapsed ? "ao-main--collapsed" : ""}`}>
        <header className="ao-topbar">
          <div className="ao-topbar-left">
            <button className="ao-icon-button ao-menu-toggle" onClick={() => setMobileOpen(true)} aria-label="Open navigation"><Menu size={19} /></button>
            <div className="ao-breadcrumb"><span>Workspace</span><ChevronRight size={13} /><strong>{activeNav}</strong></div>
          </div>
          <div className="ao-topbar-actions">
            <label className="ao-global-search">
              <Search size={15} />
              <input value={search} onChange={(event) => setSearch(event.target.value)} placeholder="Search tasks and projects" aria-label="Search tasks and projects" />
              <kbd><Command size={10} /> K</kbd>
            </label>
            <div className="ao-notification-wrap">
              <button className={`ao-icon-button ao-notification-button ${notificationsOpen ? "is-active" : ""}`} onClick={() => setNotificationsOpen((value) => !value)} aria-label="Notifications" aria-expanded={notificationsOpen}>
                <Bell size={18} /><span className="ao-notification-dot" />
              </button>
              {notificationsOpen ? (
                <div className="ao-notification-popover">
                  <div className="ao-popover-heading"><strong>Notifications</strong><span>2 new</span></div>
                  <div className="ao-notification-item"><span className="ao-notification-icon"><CheckCheck size={15} /></span><div><strong>Task completed</strong><p>Vikram completed a project task.</p><small>12 minutes ago</small></div></div>
                  <div className="ao-notification-item"><span className="ao-notification-icon ao-notification-icon--warm"><CalendarDays size={15} /></span><div><strong>Upcoming deadline</strong><p>SEO report is due tomorrow.</p><small>1 hour ago</small></div></div>
                  <button className="ao-popover-footer" onClick={() => { setNotificationsOpen(false); announce("You are viewing the latest demo notifications."); }}>View all notifications</button>
                </div>
              ) : null}
            </div>
            <span className="ao-topbar-divider" />
            <button className="ao-profile-button" onClick={() => announce("Profile settings will be connected later.")}><Avatar initials="AM" tone="sand" size="small" /><ChevronDown size={13} /></button>
          </div>
        </header>

        <main className="ao-content">
          <section className="ao-page-intro ao-hero-copy">
            <div>
              <div className="ao-intro-meta"><span className="ao-overline">AGENCY OVERVIEW</span><span className="ao-demo-pill"><span /> Demo environment</span></div>
              <h1>Good afternoon, Aman<span className="ao-heading-period">.</span></h1>
              <p>Here&apos;s the latest pulse of your agency. Make today count.</p>
            </div>
            <div className="ao-intro-actions">
              <span className="ao-date-label"><CalendarDays size={14} /> Saturday, 12 December 2026</span>
              <button className="ao-primary-button" onClick={() => setProjectModalOpen(true)}><Plus size={16} /> New project</button>
            </div>
          </section>

          {notice ? <div className="ao-toast" role="status"><Sparkles size={16} /><span>{notice}</span><button onClick={() => setNotice("")} aria-label="Dismiss notification"><X size={15} /></button></div> : null}

          <section className="ao-metric-grid" aria-label="Agency key metrics">
            <MetricCard label="Active projects" value={String(projects.length + 20)} change="12.5%" note="vs. previous month" icon={FolderKanban} tone="purple" />
            <MetricCard label="Total clients" value="38" change="8.2%" note="vs. previous month" icon={Users} tone="blue" />
            <MetricCard label="Monthly revenue" value="₹4,82,500" change="14.6%" note="vs. previous month" icon={TrendingUp} tone="green" />
            <MetricCard label="Outstanding" value="₹1,24,000" change="4.2%" note="lower than last month" icon={FileText} tone="amber" direction="down" />
          </section>

          <section className="ao-main-grid">
            <div className="ao-primary-column">
              <article className="ao-panel ao-revenue-panel" data-reveal>
                <PanelHeading title="Revenue overview" description="A clear view of your agency's financial momentum." action={<div className="ao-range-control" aria-label="Revenue chart range">{(["7D", "30D", "90D", "1Y"] as RangeKey[]).map((key) => <button key={key} className={range === key ? "is-active" : ""} onClick={() => setRange(key)}>{key}</button>)}</div>} />
                <div className="ao-revenue-summary"><div><strong>{chart.total}</strong><span className="ao-change"><ArrowUpRight size={13} /> {chart.change} <small>over selected period</small></span></div><div className="ao-chart-legend"><span><i /> Revenue</span><span><i /> Previous period</span></div></div>
                <div className="ao-chart-wrap">
                  <svg viewBox="0 0 680 220" role="img" aria-label={`Revenue trend for ${range}`} className="ao-revenue-chart" preserveAspectRatio="none">
                    <defs>
                      <linearGradient id="ao-chart-fill" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stopColor="#8069E8" stopOpacity=".23" /><stop offset="100%" stopColor="#8069E8" stopOpacity="0" /></linearGradient>
                      <linearGradient id="ao-chart-line" x1="0" y1="0" x2="1" y2="0"><stop offset="0%" stopColor="#9A88F0" /><stop offset="100%" stopColor="#6D55D8" /></linearGradient>
                    </defs>
                    {[36, 80, 124, 168].map((y) => <line key={y} x1="22" y1={y} x2="658" y2={y} className="ao-chart-gridline" />)}
                    <polygon points={areaPoints} fill="url(#ao-chart-fill)" />
                    <polyline points={polyline} fill="none" stroke="url(#ao-chart-line)" strokeWidth="3.3" strokeLinecap="round" strokeLinejoin="round" />
                    {chartPoints.map((point, index) => <circle key={`${point.x}-${index}`} cx={point.x} cy={point.y} r="4.2" className="ao-chart-point" />)}
                    {chart.labels.map((label, index) => <text key={`${label}-${index}`} x={chartPoints[index]?.x ?? 22} y="213" textAnchor="middle" className="ao-chart-label">{label}</text>)}
                  </svg>
                </div>
              </article>

              <article className="ao-panel ao-projects-panel" data-reveal>
                <PanelHeading title="Projects in motion" description="Keep an eye on the work moving your agency forward." action={<button className="ao-text-action" onClick={() => announce("The full Projects module is the next delivery milestone.")}>View projects <ChevronRight size={14} /></button>} />
                <div className="ao-project-list">
                  {projects.slice(0, 5).map((project) => (
                    <div className="ao-project-row" key={project.id}>
                      <span className="ao-project-accent" style={{ background: project.color }} />
                      <div className="ao-project-main"><strong>{project.name}</strong><span>{project.client} <i /> {project.category}</span><div className="ao-progress-track"><span style={{ width: `${project.progress}%`, background: project.color }} /></div></div>
                      <div className="ao-project-end"><strong>{project.progress}%</strong><span>{project.due}</span><em className={`ao-status ao-status--${project.status === "At risk" ? "risk" : project.status === "Planning" ? "planning" : "active"}`}>{project.status}</em></div>
                    </div>
                  ))}
                </div>
              </article>

              <article className="ao-panel ao-team-panel" data-reveal>
                <PanelHeading title="Your team" description="The people behind the progress." action={<button className="ao-text-action" onClick={() => announce("Team management will be introduced in a later milestone.")}>Manage team <ChevronRight size={14} /></button>} />
                <div className="ao-team-grid">
                  {teamMembers.map((member) => <div className="ao-team-member" key={member.initials}><Avatar initials={member.initials} tone={member.color} /><div><strong>{member.name}</strong><span>{member.role}</span></div><span className="ao-online-dot" title="Available" /></div>)}
                </div>
              </article>
            </div>

            <div className="ao-secondary-column">
              <article className="ao-panel ao-tasks-panel" data-reveal>
                <PanelHeading title="Your tasks" description="A little progress every day adds up." action={<button className="ao-icon-button ao-small-icon-button" onClick={() => announce("Task options will be available in the Tasks module.")} aria-label="Task options"><MoreHorizontal size={18} /></button>} />
                <div className="ao-task-tabs"><button className={taskFilter === "all" ? "is-active" : ""} onClick={() => setTaskFilter("all")}>All tasks</button><button className={taskFilter === "mine" ? "is-active" : ""} onClick={() => setTaskFilter("mine")}>Assigned to me</button></div>
                <div className="ao-task-list">
                  {filteredTasks.map((task) => <div className={`ao-task-row ${task.completed ? "is-complete" : ""}`} key={task.id}><button className={`ao-task-check ${task.completed ? "is-checked" : ""}`} onClick={() => toggleTask(task.id)} aria-label={task.completed ? "Mark task incomplete" : "Mark task complete"}>{task.completed ? <Check size={12} /> : null}</button><div className="ao-task-copy"><strong>{task.title}</strong><span>{task.project}</span><div className="ao-task-meta"><small><CalendarDays size={11} /> {task.due}</small><em className={`ao-priority ao-priority--${task.priority.toLowerCase()}`}>{task.priority}</em></div></div><Avatar initials={task.owner} tone="lavender" size="small" /></div>)}
                  {filteredTasks.length === 0 ? <div className="ao-empty-state">No tasks match your search.</div> : null}
                </div>
                <button className="ao-panel-bottom-link" onClick={() => announce("The dedicated Tasks module is coming next.")}>Open task manager <ChevronRight size={14} /></button>
              </article>

              <article className="ao-panel ao-deadlines-panel" data-reveal>
                <PanelHeading title="Coming up" description="Key dates worth keeping in sight." action={<button className="ao-icon-button ao-small-icon-button" onClick={() => announce("Calendar will be introduced as a dedicated module.")} aria-label="Calendar"><CalendarDays size={16} /></button>} />
                <div className="ao-deadline-list">
                  {[
                    { day: "15", month: "DEC", title: "Monthly SEO report", client: "Growth Labs", tone: "purple" },
                    { day: "18", month: "DEC", title: "Website handover", client: "BlisseAllure", tone: "blue" },
                    { day: "21", month: "DEC", title: "Design presentation", client: "Vertex Solutions", tone: "amber" },
                  ].map((deadline) => <div className="ao-deadline-row" key={deadline.title}><div className={`ao-date-tile ao-date-tile--${deadline.tone}`}><strong>{deadline.day}</strong><span>{deadline.month}</span></div><div><strong>{deadline.title}</strong><span>{deadline.client}</span></div><ChevronRight size={15} /></div>)}
                </div>
              </article>

              <article className="ao-panel ao-activity-panel" data-reveal>
                <PanelHeading title="Latest activity" description="The latest updates from your workspace." action={<Activity size={17} className="ao-muted-icon" />} />
                <div className="ao-activity-list">
                  {activities.map((activity) => <div className="ao-activity-row" key={`${activity.name}-${activity.target}`}><Avatar initials={activity.initials} tone={activity.color} size="small" /><div><p><strong>{activity.name}</strong> {activity.action} <b>{activity.target}</b></p><span>{activity.time}</span></div></div>)}
                </div>
                <button className="ao-panel-bottom-link" onClick={() => announce("The workspace activity timeline will be added later.")}>Explore activity <ChevronRight size={14} /></button>
              </article>

              <article className="ao-insight-card" data-reveal>
                <div className="ao-insight-orb" data-parallax aria-hidden="true" />
                <span className="ao-insight-kicker"><Sparkles size={13} /> WORKSPACE INSIGHT</span>
                <h3>Momentum looks good.</h3>
                <p>Your active projects are moving forward. Keep priorities clear and deadlines visible.</p>
                <button onClick={() => announce("Workspace insights will use live project data once connected.")}>Explore insights <ArrowUpRight size={14} /></button>
              </article>
            </div>
          </section>

          <footer className="ao-footer"><span>© 2026 Agency OS. Built for agencies that build.</span><span><i /> Preview environment <b>·</b> V2.0 design system</span></footer>
        </main>
      </div>

      {projectModalOpen ? (
        <div className="ao-modal-backdrop" role="presentation" onMouseDown={(event) => { if (event.target === event.currentTarget) setProjectModalOpen(false); }}>
          <section className="ao-modal" role="dialog" aria-modal="true" aria-labelledby="ao-project-modal-title">
            <div className="ao-modal-heading"><div><span className="ao-modal-icon"><FolderKanban size={18} /></span><h2 id="ao-project-modal-title">Create a project</h2><p>Start a new piece of client work.</p></div><button className="ao-icon-button" onClick={() => setProjectModalOpen(false)} aria-label="Close dialog"><X size={18} /></button></div>
            <form onSubmit={createProject}>
              <label className="ao-form-field"><span>Project name</span><input autoFocus value={projectName} onChange={(event) => setProjectName(event.target.value)} placeholder="e.g. Website redesign" required maxLength={80} /></label>
              <label className="ao-form-field"><span>Client or organization</span><input value={projectClient} onChange={(event) => setProjectClient(event.target.value)} placeholder="e.g. Acme Studio" required maxLength={80} /></label>
              <div className="ao-modal-note"><CircleHelp size={14} /> This is a frontend preview. The new project will remain in this browser session only.</div>
              <div className="ao-modal-actions"><button type="button" className="ao-secondary-button" onClick={() => setProjectModalOpen(false)}>Cancel</button><button type="submit" className="ao-primary-button"><Plus size={15} /> Create project</button></div>
            </form>
          </section>
        </div>
      ) : null}

      <div className="ao-preview-stamp"><span /> Frontend preview · Demo data</div>
    </div>
  );
}
