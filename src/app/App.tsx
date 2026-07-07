import { useState } from "react";
import {
  LayoutDashboard, MessageSquare, AlertCircle, Search, FileText,
  ClipboardList, User, Settings, Bell, ChevronRight, TrendingUp,
  Shield, Zap, Globe, ArrowRight, CheckCircle, Star, Menu, X,
  Send, Paperclip, Mic, MapPin, Upload, Filter, Download, Eye,
  Clock, ChevronDown, Plus, BarChart2, PieChart, Activity,
  Home, LogOut, HelpCircle, Moon, Sun, Lock, Smartphone, Mail,
  RefreshCw, Sparkles, Building2, FileCheck, AlertTriangle,
  ThumbsUp, ThumbsDown, Copy, RotateCcw, ExternalLink, Hash,
  Calendar, Tag, Phone, Camera, Award, Target
} from "lucide-react";
import {
  AreaChart, Area, BarChart, Bar, XAxis, YAxis, Tooltip,
  ResponsiveContainer, PieChart as RPieChart, Pie, Cell
} from "recharts";

// ─── Design Tokens ──────────────────────────────────────────────────────────
const C = {
  blue: "#1a4fd6",
  blueDark: "#1240b8",
  blueLight: "#eef2ff",
  emerald: "#10b981",
  emeraldLight: "#d1fae5",
  amber: "#f59e0b",
  amberLight: "#fef3c7",
  red: "#ef4444",
  redLight: "#fee2e2",
  purple: "#8b5cf6",
  purpleLight: "#ede9fe",
  bg: "#f8fafc",
  white: "#ffffff",
  ink: "#0f1729",
  ink2: "#334155",
  ink3: "#64748b",
  ink4: "#94a3b8",
  ink5: "#cbd5e1",
  border: "rgba(15,23,41,0.08)",
  glass: "rgba(255,255,255,0.72)",
};

// ─── Mock Data ───────────────────────────────────────────────────────────────
const areaData = [
  { month: "Jan", issues: 42, resolved: 38 },
  { month: "Feb", issues: 58, resolved: 51 },
  { month: "Mar", issues: 47, resolved: 44 },
  { month: "Apr", issues: 73, resolved: 65 },
  { month: "May", issues: 61, resolved: 58 },
  { month: "Jun", issues: 89, resolved: 79 },
  { month: "Jul", issues: 94, resolved: 88 },
];

const barData = [
  { name: "Roads", value: 34 },
  { name: "Water", value: 22 },
  { name: "Parks", value: 18 },
  { name: "Waste", value: 15 },
  { name: "Lights", value: 11 },
];

const pieData = [
  { name: "Resolved", value: 68, color: C.emerald },
  { name: "Pending", value: 21, color: C.amber },
  { name: "Escalated", value: 11, color: C.red },
];

const recentIssues = [
  { id: "CI-2847", title: "Pothole on MG Road near Signal 4", category: "Roads", status: "resolved", time: "2h ago", priority: "high" },
  { id: "CI-2846", title: "Street light outage — Sector 12 Block B", category: "Lights", status: "pending", time: "4h ago", priority: "medium" },
  { id: "CI-2845", title: "Water supply disruption — Koramangala", category: "Water", status: "in-progress", time: "6h ago", priority: "high" },
  { id: "CI-2844", title: "Garbage not collected for 3 days", category: "Waste", status: "pending", time: "1d ago", priority: "low" },
  { id: "CI-2843", title: "Broken park bench — Cubbon Park", category: "Parks", status: "resolved", time: "2d ago", priority: "low" },
];

const schemes = [
  { name: "PM Awas Yojana", category: "Housing", deadline: "Dec 31, 2025", match: 97, icon: Building2, color: C.blue },
  { name: "Skill India Mission", category: "Employment", deadline: "Mar 15, 2026", match: 89, icon: Target, color: C.emerald },
  { name: "Ayushman Bharat", category: "Healthcare", deadline: "Ongoing", match: 82, icon: Shield, color: C.purple },
  { name: "PM Kisan Samman", category: "Agriculture", deadline: "Ongoing", match: 74, icon: Award, color: C.amber },
];

const chatMessages = [
  { role: "assistant", content: "Hello! I'm CivicAI, your government services assistant. How can I help you today? I can help you find schemes, report issues, track complaints, or understand government processes." },
  { role: "user", content: "What documents do I need for PM Awas Yojana application?" },
  { role: "assistant", content: "For PM Awas Yojana (Urban) application, you'll need:\n\n**Identity Proof**\n• Aadhaar Card (mandatory)\n• PAN Card\n\n**Address Proof**\n• Voter ID or Aadhaar\n• Bank passbook with address\n\n**Income Proof**\n• Income certificate from revenue authority\n• Salary slips (last 3 months) for salaried\n• IT returns for self-employed\n\n**Property Documents**\n• Affidavit of no house ownership\n• Site/plot details if applicable\n\n**Bank Details**\n• Cancelled cheque or passbook copy\n\nWould you like me to help you check your eligibility or start an application?" },
];

const complaints = [
  { id: "CMP-1042", title: "Delayed pension disbursement", dept: "Social Welfare", filed: "Jun 15, 2025", status: "under-review", progress: 60 },
  { id: "CMP-1038", title: "Wrong property tax assessment", dept: "Municipal", filed: "Jun 8, 2025", status: "resolved", progress: 100 },
  { id: "CMP-1031", title: "Birth certificate not issued", dept: "Health Dept", filed: "May 28, 2025", status: "escalated", progress: 40 },
  { id: "CMP-1024", title: "Road construction quality complaint", dept: "PWD", filed: "May 12, 2025", status: "closed", progress: 100 },
];

const navItems = [
  { id: "landing", label: "Home", icon: Home },
  { id: "dashboard", label: "Dashboard", icon: LayoutDashboard },
  { id: "chat", label: "AI Chat", icon: MessageSquare },
  { id: "report", label: "Report Issue", icon: AlertCircle },
  { id: "schemes", label: "Scheme Finder", icon: Search },
  { id: "documents", label: "Documents", icon: FileText },
  { id: "complaints", label: "Complaints", icon: ClipboardList },
  { id: "profile", label: "Profile", icon: User },
  { id: "settings", label: "Settings", icon: Settings },
];

// ─── Shared UI Components ────────────────────────────────────────────────────
function Badge({ label, color = "blue" }: { label: string; color?: string }) {
  const map: Record<string, string> = {
    resolved: `bg-[${C.emeraldLight}] text-[${C.emerald}]`,
    pending: `bg-[${C.amberLight}] text-[${C.amber}]`,
    "in-progress": `bg-[${C.blueLight}] text-[${C.blue}]`,
    escalated: `bg-[${C.redLight}] text-[${C.red}]`,
    closed: "bg-slate-100 text-slate-500",
    "under-review": `bg-[${C.purpleLight}] text-[${C.purple}]`,
    high: `bg-[${C.redLight}] text-[${C.red}]`,
    medium: `bg-[${C.amberLight}] text-[${C.amber}]`,
    low: "bg-slate-100 text-slate-500",
  };
  const cls = map[label] || `bg-[${C.blueLight}] text-[${C.blue}]`;
  return (
    <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium capitalize ${cls}`}
      style={cls.includes("bg-[") ? {
        backgroundColor: label === "resolved" ? C.emeraldLight : label === "pending" ? C.amberLight : label === "in-progress" ? C.blueLight : label === "escalated" || label === "high" ? C.redLight : label === "under-review" ? C.purpleLight : "#f1f5f9",
        color: label === "resolved" ? C.emerald : label === "pending" ? C.amber : label === "in-progress" ? C.blue : label === "escalated" || label === "high" ? C.red : label === "under-review" ? C.purple : C.ink3,
      } : {}}>
      {label.replace("-", " ")}
    </span>
  );
}

function StatCard({ icon: Icon, label, value, delta, color }: { icon: any; label: string; value: string; delta?: string; color: string }) {
  return (
    <div className="bg-white rounded-2xl p-5 border" style={{ borderColor: C.border }}>
      <div className="flex items-start justify-between mb-3">
        <div className="w-10 h-10 rounded-xl flex items-center justify-center" style={{ backgroundColor: color + "18" }}>
          <Icon size={20} style={{ color }} />
        </div>
        {delta && (
          <span className="text-xs font-medium flex items-center gap-1" style={{ color: C.emerald }}>
            <TrendingUp size={12} /> {delta}
          </span>
        )}
      </div>
      <p className="text-2xl font-bold mt-1" style={{ color: C.ink }}>{value}</p>
      <p className="text-sm mt-0.5" style={{ color: C.ink3 }}>{label}</p>
    </div>
  );
}

function PrimaryButton({ children, onClick, small = false, full = false, icon: Icon }: any) {
  return (
    <button
      onClick={onClick}
      className={`inline-flex items-center justify-center gap-2 font-semibold rounded-xl transition-all active:scale-95 hover:opacity-90 ${small ? "px-3.5 py-1.5 text-sm" : "px-5 py-2.5 text-sm"} ${full ? "w-full" : ""}`}
      style={{ background: `linear-gradient(135deg, ${C.blue}, ${C.blueDark})`, color: C.white, boxShadow: `0 2px 12px ${C.blue}40` }}
    >
      {Icon && <Icon size={16} />}
      {children}
    </button>
  );
}

function GhostButton({ children, onClick, small = false }: any) {
  return (
    <button
      onClick={onClick}
      className={`inline-flex items-center gap-2 font-medium rounded-xl transition-all hover:bg-slate-50 ${small ? "px-3 py-1.5 text-sm" : "px-4 py-2 text-sm"}`}
      style={{ color: C.ink2, border: `1px solid ${C.border}` }}
    >
      {children}
    </button>
  );
}

function Input({ placeholder, type = "text", icon: Icon, value, onChange }: any) {
  return (
    <div className="relative">
      {Icon && (
        <div className="absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none">
          <Icon size={16} style={{ color: C.ink4 }} />
        </div>
      )}
      <input
        type={type}
        placeholder={placeholder}
        value={value}
        onChange={onChange}
        className={`w-full rounded-xl text-sm outline-none transition-all focus:ring-2 py-2.5 ${Icon ? "pl-10 pr-4" : "px-4"}`}
        style={{
          background: C.bg,
          border: `1px solid ${C.border}`,
          color: C.ink,
          ringColor: C.blue,
        }}
      />
    </div>
  );
}

// ─── Sidebar ─────────────────────────────────────────────────────────────────
function Sidebar({ active, setActive }: { active: string; setActive: (s: string) => void }) {
  return (
    <aside className="hidden lg:flex flex-col w-60 min-h-screen border-r sticky top-0 h-screen overflow-y-auto"
      style={{ background: C.white, borderColor: C.border }}>
      <div className="px-5 py-5 flex items-center gap-3 border-b" style={{ borderColor: C.border }}>
        <div className="w-8 h-8 rounded-lg flex items-center justify-center"
          style={{ background: `linear-gradient(135deg, ${C.blue}, ${C.blueDark})` }}>
          <Shield size={16} color="white" />
        </div>
        <span className="font-bold text-base tracking-tight" style={{ color: C.ink }}>CivicAI</span>
        <span className="ml-auto text-[10px] font-semibold px-1.5 py-0.5 rounded-md"
          style={{ background: C.emeraldLight, color: C.emerald }}>Beta</span>
      </div>

      <nav className="flex-1 px-3 py-4 space-y-0.5">
        {navItems.map(({ id, label, icon: Icon }) => {
          const isActive = active === id;
          return (
            <button key={id} onClick={() => setActive(id)}
              className="w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium transition-all text-left"
              style={{
                background: isActive ? C.blueLight : "transparent",
                color: isActive ? C.blue : C.ink2,
              }}>
              <Icon size={16} />
              {label}
              {id === "chat" && (
                <span className="ml-auto w-2 h-2 rounded-full" style={{ background: C.emerald }} />
              )}
            </button>
          );
        })}
      </nav>

      <div className="px-4 py-4 border-t" style={{ borderColor: C.border }}>
        <div className="flex items-center gap-3 p-3 rounded-xl" style={{ background: C.bg }}>
          <div className="w-8 h-8 rounded-full bg-gradient-to-br from-blue-500 to-purple-600 flex items-center justify-center text-white text-xs font-bold">
            AK
          </div>
          <div className="flex-1 min-w-0">
            <p className="text-sm font-semibold truncate" style={{ color: C.ink }}>Arjun Kumar</p>
            <p className="text-xs truncate" style={{ color: C.ink3 }}>Bengaluru, KA</p>
          </div>
          <LogOut size={14} style={{ color: C.ink4 }} className="cursor-pointer hover:opacity-70" />
        </div>
      </div>
    </aside>
  );
}

// ─── Top Nav (mobile + header) ────────────────────────────────────────────────
function TopNav({ title, active, setActive, mobileMenuOpen, setMobileMenuOpen }: any) {
  return (
    <header className="sticky top-0 z-30 flex items-center gap-4 px-5 h-14 border-b"
      style={{ background: C.glass, borderColor: C.border, backdropFilter: "blur(12px)" }}>
      <button className="lg:hidden" onClick={() => setMobileMenuOpen(!mobileMenuOpen)}>
        {mobileMenuOpen ? <X size={20} style={{ color: C.ink }} /> : <Menu size={20} style={{ color: C.ink }} />}
      </button>
      <h1 className="font-bold text-base" style={{ color: C.ink }}>{title}</h1>
      <div className="ml-auto flex items-center gap-2">
        <button className="relative w-9 h-9 rounded-xl flex items-center justify-center hover:bg-slate-100 transition-colors"
          style={{ border: `1px solid ${C.border}` }}>
          <Bell size={16} style={{ color: C.ink2 }} />
          <span className="absolute top-1.5 right-1.5 w-2 h-2 rounded-full" style={{ background: C.red }} />
        </button>
      </div>
    </header>
  );
}

// ─── Landing Page ─────────────────────────────────────────────────────────────
function LandingPage({ setActive }: { setActive: (s: string) => void }) {
  return (
    <div className="min-h-screen" style={{ background: C.bg }}>
      {/* Hero Nav */}
      <nav className="sticky top-0 z-30 flex items-center px-6 md:px-12 h-16 border-b"
        style={{ background: C.glass, borderColor: C.border, backdropFilter: "blur(16px)" }}>
        <div className="flex items-center gap-2.5">
          <div className="w-8 h-8 rounded-lg flex items-center justify-center"
            style={{ background: `linear-gradient(135deg, ${C.blue}, ${C.blueDark})` }}>
            <Shield size={16} color="white" />
          </div>
          <span className="font-bold text-base" style={{ color: C.ink }}>CivicAI</span>
        </div>
        <div className="hidden md:flex items-center gap-6 mx-auto text-sm font-medium" style={{ color: C.ink2 }}>
          {["Features", "How it Works", "Schemes", "About"].map(l => (
            <span key={l} className="hover:text-blue-600 cursor-pointer transition-colors">{l}</span>
          ))}
        </div>
        <div className="ml-auto flex items-center gap-3">
          <span className="text-sm font-medium cursor-pointer hidden md:block" style={{ color: C.ink2 }}>Sign in</span>
          <PrimaryButton onClick={() => setActive("dashboard")} small>Get Started</PrimaryButton>
        </div>
      </nav>

      {/* Hero */}
      <section className="relative overflow-hidden px-6 md:px-12 pt-20 pb-24 text-center">
        {/* Background mesh */}
        <div className="absolute inset-0 pointer-events-none"
          style={{
            background: `radial-gradient(ellipse 80% 60% at 50% -10%, ${C.blue}14 0%, transparent 70%), radial-gradient(ellipse 50% 40% at 80% 60%, ${C.emerald}10 0%, transparent 60%)`
          }} />
        <div className="relative max-w-3xl mx-auto">
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full text-xs font-semibold mb-6"
            style={{ background: C.blueLight, color: C.blue, border: `1px solid ${C.blue}25` }}>
            <Sparkles size={11} />
            AI-Powered Civic Services Platform
          </div>
          <h1 className="text-4xl md:text-6xl font-bold leading-tight mb-6"
            style={{ color: C.ink, fontFamily: "'Inter', sans-serif", letterSpacing: "-0.02em" }}>
            Government Services,{" "}
            <span style={{ background: `linear-gradient(135deg, ${C.blue}, ${C.emerald})`, WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent" }}>
              Reimagined
            </span>
          </h1>
          <p className="text-lg md:text-xl leading-relaxed mb-10 max-w-2xl mx-auto" style={{ color: C.ink2 }}>
            CivicAI connects citizens with government services through intelligent automation. Report issues, find schemes, track complaints — all in one place.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-3">
            <PrimaryButton onClick={() => setActive("dashboard")} icon={ArrowRight}>
              Explore Dashboard
            </PrimaryButton>
            <GhostButton onClick={() => setActive("chat")}>
              <MessageSquare size={16} />
              Try AI Chat
            </GhostButton>
          </div>

          {/* Trust badges */}
          <div className="mt-10 flex flex-wrap items-center justify-center gap-6">
            {[
              { label: "2.4M+ Citizens", icon: Globe },
              { label: "98% Uptime", icon: Activity },
              { label: "ISO 27001 Certified", icon: Lock },
              { label: "Powered by AI", icon: Zap },
            ].map(({ label, icon: Icon }) => (
              <div key={label} className="flex items-center gap-1.5 text-sm font-medium" style={{ color: C.ink3 }}>
                <Icon size={14} style={{ color: C.blue }} />
                {label}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="px-6 md:px-12 py-20" style={{ background: C.white }}>
        <div className="max-w-5xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold mb-3" style={{ color: C.ink, letterSpacing: "-0.02em" }}>
              Everything you need
            </h2>
            <p className="text-base" style={{ color: C.ink3 }}>
              One platform for every citizen-government interaction
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {[
              { icon: MessageSquare, title: "AI Assistant", desc: "Get instant answers about government schemes, procedures, and eligibility.", color: C.blue },
              { icon: AlertCircle, title: "Report Issues", desc: "File civic complaints with geo-tagged photos and get real-time status updates.", color: C.emerald },
              { icon: Search, title: "Scheme Finder", desc: "AI-matched government schemes based on your profile and eligibility.", color: C.purple },
              { icon: FileText, title: "Document Help", desc: "Understand complex government documents in plain language.", color: C.amber },
              { icon: ClipboardList, title: "Complaint Tracker", desc: "Track all your complaints and grievances with live status updates.", color: C.red },
              { icon: Shield, title: "Secure & Private", desc: "End-to-end encryption. Your data stays yours. ISO 27001 certified.", color: C.ink2 },
            ].map(({ icon: Icon, title, desc, color }) => (
              <div key={title} className="p-6 rounded-2xl border hover:shadow-md transition-shadow"
                style={{ borderColor: C.border }}>
                <div className="w-10 h-10 rounded-xl flex items-center justify-center mb-4"
                  style={{ background: color + "15" }}>
                  <Icon size={20} style={{ color }} />
                </div>
                <h3 className="font-semibold text-base mb-1.5" style={{ color: C.ink }}>{title}</h3>
                <p className="text-sm leading-relaxed" style={{ color: C.ink3 }}>{desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Stats Banner */}
      <section className="px-6 md:px-12 py-16"
        style={{ background: `linear-gradient(135deg, ${C.blue}, ${C.blueDark})` }}>
        <div className="max-w-4xl mx-auto grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
          {[
            { value: "2.4M+", label: "Active Citizens" },
            { value: "98.7%", label: "Resolution Rate" },
            { value: "4.2hrs", label: "Avg. Response Time" },
            { value: "340+", label: "Government Schemes" },
          ].map(({ value, label }) => (
            <div key={label}>
              <p className="text-3xl font-bold text-white mb-1">{value}</p>
              <p className="text-sm" style={{ color: "rgba(255,255,255,0.7)" }}>{label}</p>
            </div>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section className="px-6 md:px-12 py-20 text-center" style={{ background: C.bg }}>
        <div className="max-w-xl mx-auto">
          <h2 className="text-3xl font-bold mb-4" style={{ color: C.ink, letterSpacing: "-0.02em" }}>
            Ready to get started?
          </h2>
          <p className="text-base mb-8" style={{ color: C.ink3 }}>
            Join millions of citizens already using CivicAI to navigate government services effortlessly.
          </p>
          <PrimaryButton onClick={() => setActive("dashboard")} icon={ArrowRight}>
            Open Dashboard
          </PrimaryButton>
        </div>
      </section>

      <footer className="px-6 md:px-12 py-6 border-t flex flex-col md:flex-row items-center justify-between gap-3"
        style={{ borderColor: C.border }}>
        <div className="flex items-center gap-2">
          <div className="w-5 h-5 rounded flex items-center justify-center"
            style={{ background: `linear-gradient(135deg, ${C.blue}, ${C.blueDark})` }}>
            <Shield size={10} color="white" />
          </div>
          <span className="text-sm font-semibold" style={{ color: C.ink }}>CivicAI</span>
        </div>
        <p className="text-xs" style={{ color: C.ink4 }}>© 2025 CivicAI. All rights reserved.</p>
        <div className="flex gap-4 text-xs" style={{ color: C.ink3 }}>
          {["Privacy", "Terms", "Contact"].map(l => (
            <span key={l} className="cursor-pointer hover:underline">{l}</span>
          ))}
        </div>
      </footer>
    </div>
  );
}

// ─── Dashboard ────────────────────────────────────────────────────────────────
function Dashboard() {
  return (
    <div className="flex-1 overflow-y-auto px-5 md:px-8 py-6 space-y-6">
      {/* Welcome */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h2 className="text-xl font-bold" style={{ color: C.ink }}>Good morning, Arjun 👋</h2>
          <p className="text-sm mt-0.5" style={{ color: C.ink3 }}>Here's what's happening in your city today.</p>
        </div>
        <PrimaryButton icon={Plus}>Report Issue</PrimaryButton>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <StatCard icon={AlertCircle} label="Issues Reported" value="24" delta="+3 today" color={C.blue} />
        <StatCard icon={CheckCircle} label="Resolved" value="19" delta="79.2%" color={C.emerald} />
        <StatCard icon={Clock} label="Avg. Resolution" value="4.2h" color={C.amber} />
        <StatCard icon={Star} label="Satisfaction" value="4.7/5" color={C.purple} />
      </div>

      {/* Charts */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-5">
        <div className="lg:col-span-2 bg-white rounded-2xl p-5 border" style={{ borderColor: C.border }}>
          <div className="flex items-center justify-between mb-4">
            <h3 className="font-semibold text-sm" style={{ color: C.ink }}>Issues Overview</h3>
            <span className="text-xs font-medium px-2 py-1 rounded-lg" style={{ background: C.blueLight, color: C.blue }}>Last 7 months</span>
          </div>
          <ResponsiveContainer width="100%" height={200}>
            <AreaChart data={areaData}>
              <defs>
                <linearGradient id="gradBlue" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor={C.blue} stopOpacity={0.15} />
                  <stop offset="95%" stopColor={C.blue} stopOpacity={0} />
                </linearGradient>
                <linearGradient id="gradGreen" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor={C.emerald} stopOpacity={0.15} />
                  <stop offset="95%" stopColor={C.emerald} stopOpacity={0} />
                </linearGradient>
              </defs>
              <XAxis dataKey="month" tick={{ fontSize: 11, fill: C.ink4 }} axisLine={false} tickLine={false} />
              <YAxis tick={{ fontSize: 11, fill: C.ink4 }} axisLine={false} tickLine={false} />
              <Tooltip contentStyle={{ borderRadius: 12, border: `1px solid ${C.border}`, fontSize: 12 }} />
              <Area type="monotone" dataKey="issues" stroke={C.blue} fill="url(#gradBlue)" strokeWidth={2} dot={false} name="Reported" />
              <Area type="monotone" dataKey="resolved" stroke={C.emerald} fill="url(#gradGreen)" strokeWidth={2} dot={false} name="Resolved" />
            </AreaChart>
          </ResponsiveContainer>
        </div>

        <div className="bg-white rounded-2xl p-5 border" style={{ borderColor: C.border }}>
          <h3 className="font-semibold text-sm mb-4" style={{ color: C.ink }}>By Category</h3>
          <div className="flex justify-center mb-4">
            <ResponsiveContainer width="100%" height={140}>
              <RPieChart>
                <Pie data={pieData} cx="50%" cy="50%" innerRadius={40} outerRadius={65} paddingAngle={3} dataKey="value">
                  {pieData.map((entry, i) => (
                    <Cell key={i} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip contentStyle={{ borderRadius: 12, border: `1px solid ${C.border}`, fontSize: 11 }} />
              </RPieChart>
            </ResponsiveContainer>
          </div>
          <div className="space-y-2">
            {pieData.map(({ name, value, color }) => (
              <div key={name} className="flex items-center justify-between text-xs">
                <div className="flex items-center gap-2">
                  <div className="w-2.5 h-2.5 rounded-full" style={{ background: color }} />
                  <span style={{ color: C.ink2 }}>{name}</span>
                </div>
                <span className="font-semibold" style={{ color: C.ink }}>{value}%</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Recent Issues */}
      <div className="bg-white rounded-2xl border" style={{ borderColor: C.border }}>
        <div className="flex items-center justify-between px-5 py-4 border-b" style={{ borderColor: C.border }}>
          <h3 className="font-semibold text-sm" style={{ color: C.ink }}>Recent Issues</h3>
          <GhostButton small><Filter size={13} /> Filter</GhostButton>
        </div>
        <div className="divide-y" style={{ borderColor: C.border }}>
          {recentIssues.map(issue => (
            <div key={issue.id} className="flex items-center gap-4 px-5 py-3.5 hover:bg-slate-50 transition-colors">
              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-2 mb-1">
                  <span className="text-xs font-mono font-medium" style={{ color: C.blue }}>{issue.id}</span>
                  <Badge label={issue.priority} />
                </div>
                <p className="text-sm font-medium truncate" style={{ color: C.ink }}>{issue.title}</p>
                <p className="text-xs mt-0.5" style={{ color: C.ink4 }}>{issue.category} · {issue.time}</p>
              </div>
              <Badge label={issue.status} />
            </div>
          ))}
        </div>
      </div>

      {/* Bar Chart */}
      <div className="bg-white rounded-2xl p-5 border" style={{ borderColor: C.border }}>
        <h3 className="font-semibold text-sm mb-4" style={{ color: C.ink }}>Issues by Department</h3>
        <ResponsiveContainer width="100%" height={150}>
          <BarChart data={barData} barSize={32}>
            <XAxis dataKey="name" tick={{ fontSize: 11, fill: C.ink4 }} axisLine={false} tickLine={false} />
            <YAxis tick={{ fontSize: 11, fill: C.ink4 }} axisLine={false} tickLine={false} />
            <Tooltip contentStyle={{ borderRadius: 12, border: `1px solid ${C.border}`, fontSize: 12 }} />
            <Bar dataKey="value" fill={C.blue} radius={[6, 6, 0, 0]} name="Issues" />
          </BarChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}

// ─── AI Chat ─────────────────────────────────────────────────────────────────
function AIChat() {
  const [messages, setMessages] = useState(chatMessages);
  const [input, setInput] = useState("");

  const send = () => {
    if (!input.trim()) return;
    const newMsgs = [...messages, { role: "user", content: input }];
    setMessages(newMsgs);
    setInput("");
    setTimeout(() => {
      setMessages(m => [...m, {
        role: "assistant",
        content: "I understand your query. Let me help you with that. Based on the information available, I can provide you with detailed guidance on this matter. Would you like me to elaborate further or assist with a specific aspect?"
      }]);
    }, 1000);
  };

  return (
    <div className="flex-1 flex flex-col h-full max-h-[calc(100vh-56px)]">
      {/* Suggestions */}
      <div className="px-5 py-3 border-b flex gap-2 overflow-x-auto" style={{ borderColor: C.border }}>
        {["Find schemes for me", "Track my complaint", "Documents needed", "Nearby services"].map(s => (
          <button key={s} onClick={() => setInput(s)}
            className="whitespace-nowrap text-xs font-medium px-3 py-1.5 rounded-full border hover:bg-slate-50 transition-colors flex-shrink-0"
            style={{ borderColor: C.border, color: C.ink2 }}>
            {s}
          </button>
        ))}
      </div>

      {/* Messages */}
      <div className="flex-1 overflow-y-auto px-5 py-5 space-y-5">
        {messages.map((msg, i) => (
          <div key={i} className={`flex gap-3 ${msg.role === "user" ? "flex-row-reverse" : ""}`}>
            <div className={`w-8 h-8 rounded-full flex-shrink-0 flex items-center justify-center ${
              msg.role === "assistant"
                ? "bg-gradient-to-br from-blue-500 to-blue-700"
                : "bg-gradient-to-br from-slate-600 to-slate-800"
            }`}>
              {msg.role === "assistant" ? <Shield size={14} color="white" /> : <span className="text-xs text-white font-bold">AK</span>}
            </div>
            <div className={`max-w-[75%] ${msg.role === "user" ? "items-end" : "items-start"} flex flex-col gap-1`}>
              <div className={`px-4 py-3 rounded-2xl text-sm leading-relaxed whitespace-pre-line ${
                msg.role === "user"
                  ? "rounded-tr-sm text-white"
                  : "rounded-tl-sm"
              }`}
                style={{
                  background: msg.role === "user"
                    ? `linear-gradient(135deg, ${C.blue}, ${C.blueDark})`
                    : C.white,
                  color: msg.role === "user" ? C.white : C.ink,
                  border: msg.role === "assistant" ? `1px solid ${C.border}` : "none",
                }}>
                {msg.content}
              </div>
              {msg.role === "assistant" && (
                <div className="flex items-center gap-2 ml-1">
                  <button className="p-1 rounded hover:bg-slate-100 transition-colors"><ThumbsUp size={12} style={{ color: C.ink4 }} /></button>
                  <button className="p-1 rounded hover:bg-slate-100 transition-colors"><ThumbsDown size={12} style={{ color: C.ink4 }} /></button>
                  <button className="p-1 rounded hover:bg-slate-100 transition-colors"><Copy size={12} style={{ color: C.ink4 }} /></button>
                </div>
              )}
            </div>
          </div>
        ))}
      </div>

      {/* Input */}
      <div className="px-5 py-4 border-t" style={{ borderColor: C.border, background: C.white }}>
        <div className="flex items-end gap-2 p-2 rounded-2xl border" style={{ borderColor: C.border, background: C.bg }}>
          <button className="p-2 rounded-xl hover:bg-white transition-colors">
            <Paperclip size={16} style={{ color: C.ink3 }} />
          </button>
          <textarea
            value={input}
            onChange={e => setInput(e.target.value)}
            onKeyDown={e => { if (e.key === "Enter" && !e.shiftKey) { e.preventDefault(); send(); } }}
            placeholder="Ask anything about government services..."
            rows={1}
            className="flex-1 bg-transparent text-sm outline-none resize-none py-1.5"
            style={{ color: C.ink }}
          />
          <button className="p-2 rounded-xl hover:bg-white transition-colors">
            <Mic size={16} style={{ color: C.ink3 }} />
          </button>
          <button onClick={send}
            className="w-9 h-9 rounded-xl flex items-center justify-center transition-all hover:opacity-90"
            style={{ background: `linear-gradient(135deg, ${C.blue}, ${C.blueDark})` }}>
            <Send size={15} color="white" />
          </button>
        </div>
        <p className="text-center text-xs mt-2" style={{ color: C.ink4 }}>
          CivicAI may make mistakes. Verify important information with official sources.
        </p>
      </div>
    </div>
  );
}

// ─── Report Issue ─────────────────────────────────────────────────────────────
function ReportIssue() {
  const [step, setStep] = useState(1);
  const [category, setCategory] = useState("");

  const categories = [
    { id: "roads", label: "Roads & Traffic", icon: MapPin, color: C.blue },
    { id: "water", label: "Water Supply", icon: Activity, color: C.emerald },
    { id: "electricity", label: "Electricity", icon: Zap, color: C.amber },
    { id: "waste", label: "Waste Management", icon: RefreshCw, color: C.red },
    { id: "parks", label: "Parks & Trees", icon: Globe, color: C.emerald },
    { id: "other", label: "Other", icon: Hash, color: C.ink3 },
  ];

  return (
    <div className="flex-1 overflow-y-auto px-5 md:px-8 py-6 max-w-2xl mx-auto w-full">
      {/* Progress */}
      <div className="mb-8">
        <div className="flex items-center gap-2 mb-4">
          {[1, 2, 3].map(s => (
            <div key={s} className="flex items-center gap-2">
              <div className={`w-7 h-7 rounded-full flex items-center justify-center text-xs font-bold transition-colors`}
                style={{
                  background: s <= step ? `linear-gradient(135deg, ${C.blue}, ${C.blueDark})` : C.muted,
                  color: s <= step ? "white" : C.ink4,
                }}>
                {s < step ? <CheckCircle size={14} /> : s}
              </div>
              {s < 3 && <div className="flex-1 h-0.5 rounded-full w-16"
                style={{ background: s < step ? C.blue : C.border }} />}
            </div>
          ))}
          <span className="ml-2 text-xs font-medium" style={{ color: C.ink3 }}>
            Step {step} of 3
          </span>
        </div>
        <h2 className="text-lg font-bold" style={{ color: C.ink }}>
          {step === 1 ? "Select Category" : step === 2 ? "Describe the Issue" : "Review & Submit"}
        </h2>
      </div>

      {step === 1 && (
        <div className="grid grid-cols-2 gap-3">
          {categories.map(cat => (
            <button key={cat.id}
              onClick={() => { setCategory(cat.id); setStep(2); }}
              className="flex flex-col items-center gap-3 p-5 rounded-2xl border-2 hover:shadow-md transition-all text-center"
              style={{
                borderColor: category === cat.id ? cat.color : C.border,
                background: category === cat.id ? cat.color + "10" : C.white,
              }}>
              <div className="w-12 h-12 rounded-2xl flex items-center justify-center"
                style={{ background: cat.color + "15" }}>
                <cat.icon size={22} style={{ color: cat.color }} />
              </div>
              <span className="text-sm font-semibold" style={{ color: C.ink }}>{cat.label}</span>
            </button>
          ))}
        </div>
      )}

      {step === 2 && (
        <div className="space-y-5">
          <div>
            <label className="block text-sm font-semibold mb-2" style={{ color: C.ink }}>Issue Title</label>
            <Input placeholder="Brief description of the issue..." />
          </div>
          <div>
            <label className="block text-sm font-semibold mb-2" style={{ color: C.ink }}>Detailed Description</label>
            <textarea
              placeholder="Describe the issue in detail — what, when, how severe..."
              rows={4}
              className="w-full rounded-xl text-sm outline-none p-3.5 resize-none focus:ring-2"
              style={{ background: C.bg, border: `1px solid ${C.border}`, color: C.ink }}
            />
          </div>
          <div>
            <label className="block text-sm font-semibold mb-2" style={{ color: C.ink }}>Location</label>
            <Input placeholder="Enter address or use GPS..." icon={MapPin} />
            <p className="text-xs mt-1.5 flex items-center gap-1 cursor-pointer" style={{ color: C.blue }}>
              <MapPin size={11} /> Use my current location
            </p>
          </div>
          <div>
            <label className="block text-sm font-semibold mb-2" style={{ color: C.ink }}>Add Photos (Optional)</label>
            <div className="border-2 border-dashed rounded-2xl p-8 text-center"
              style={{ borderColor: C.border }}>
              <Upload size={24} className="mx-auto mb-2" style={{ color: C.ink4 }} />
              <p className="text-sm font-medium" style={{ color: C.ink2 }}>Drop photos here or browse</p>
              <p className="text-xs mt-1" style={{ color: C.ink4 }}>PNG, JPG up to 10MB</p>
            </div>
          </div>
          <div>
            <label className="block text-sm font-semibold mb-2" style={{ color: C.ink }}>Priority</label>
            <div className="flex gap-3">
              {["low", "medium", "high"].map(p => (
                <button key={p} className="flex-1 py-2 rounded-xl border text-sm font-medium capitalize transition-colors"
                  style={{ borderColor: C.border, color: C.ink2, background: C.bg }}>
                  {p}
                </button>
              ))}
            </div>
          </div>
          <div className="flex gap-3">
            <GhostButton onClick={() => setStep(1)}>Back</GhostButton>
            <PrimaryButton full onClick={() => setStep(3)}>Continue <ArrowRight size={15} /></PrimaryButton>
          </div>
        </div>
      )}

      {step === 3 && (
        <div className="space-y-5">
          <div className="bg-white rounded-2xl border divide-y" style={{ borderColor: C.border }}>
            {[
              ["Category", "Roads & Traffic"],
              ["Title", "Pothole near Central Market"],
              ["Location", "MG Road, Bengaluru - 560001"],
              ["Priority", "High"],
              ["Photos", "2 files attached"],
            ].map(([k, v]) => (
              <div key={k} className="flex justify-between px-5 py-3 text-sm">
                <span style={{ color: C.ink3 }}>{k}</span>
                <span className="font-medium" style={{ color: C.ink }}>{v}</span>
              </div>
            ))}
          </div>
          <div className="p-4 rounded-2xl flex items-start gap-3" style={{ background: C.blueLight }}>
            <AlertTriangle size={16} style={{ color: C.blue, flexShrink: 0, marginTop: 1 }} />
            <p className="text-sm" style={{ color: C.blue }}>
              Your complaint will be assigned a tracking ID. You'll receive SMS and email updates as it progresses.
            </p>
          </div>
          <div className="flex gap-3">
            <GhostButton onClick={() => setStep(2)}>Back</GhostButton>
            <PrimaryButton full icon={CheckCircle} onClick={() => setStep(1)}>Submit Report</PrimaryButton>
          </div>
        </div>
      )}
    </div>
  );
}

// ─── Scheme Finder ────────────────────────────────────────────────────────────
function SchemeFinder() {
  const [query, setQuery] = useState("");

  return (
    <div className="flex-1 overflow-y-auto px-5 md:px-8 py-6">
      {/* Search Banner */}
      <div className="rounded-2xl p-6 mb-6"
        style={{ background: `linear-gradient(135deg, ${C.blue}, ${C.blueDark})` }}>
        <div className="flex items-center gap-2 mb-1">
          <Sparkles size={14} color="white" />
          <span className="text-xs font-semibold text-white opacity-80">AI-Powered Matching</span>
        </div>
        <h2 className="text-xl font-bold text-white mb-4">Find Schemes You Qualify For</h2>
        <div className="flex gap-2">
          <div className="flex-1 flex items-center gap-2 bg-white rounded-xl px-4 py-2.5">
            <Search size={15} style={{ color: C.ink4 }} />
            <input
              value={query}
              onChange={e => setQuery(e.target.value)}
              placeholder="Search by name, category, or describe your need..."
              className="flex-1 text-sm outline-none bg-transparent"
              style={{ color: C.ink }}
            />
          </div>
          <button className="px-4 py-2.5 rounded-xl text-sm font-semibold text-white"
            style={{ background: "rgba(255,255,255,0.2)" }}>
            Search
          </button>
        </div>
      </div>

      {/* Filters */}
      <div className="flex gap-2 mb-5 overflow-x-auto">
        {["All", "Housing", "Healthcare", "Employment", "Education", "Agriculture"].map(f => (
          <button key={f}
            className="whitespace-nowrap px-3.5 py-1.5 rounded-full text-xs font-semibold border transition-colors flex-shrink-0"
            style={{
              borderColor: f === "All" ? C.blue : C.border,
              background: f === "All" ? C.blueLight : "white",
              color: f === "All" ? C.blue : C.ink2,
            }}>
            {f}
          </button>
        ))}
      </div>

      {/* AI Matched */}
      <div className="mb-3 flex items-center gap-2">
        <Sparkles size={13} style={{ color: C.blue }} />
        <span className="text-xs font-semibold" style={{ color: C.blue }}>AI Matched for your profile</span>
      </div>

      <div className="space-y-3 mb-6">
        {schemes.map(s => (
          <div key={s.name} className="bg-white rounded-2xl border p-5 hover:shadow-md transition-shadow"
            style={{ borderColor: C.border }}>
            <div className="flex items-start gap-4">
              <div className="w-11 h-11 rounded-2xl flex items-center justify-center flex-shrink-0"
                style={{ background: s.color + "15" }}>
                <s.icon size={20} style={{ color: s.color }} />
              </div>
              <div className="flex-1 min-w-0">
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <h3 className="font-semibold text-sm" style={{ color: C.ink }}>{s.name}</h3>
                    <div className="flex items-center gap-2 mt-1">
                      <Tag size={11} style={{ color: C.ink4 }} />
                      <span className="text-xs" style={{ color: C.ink3 }}>{s.category}</span>
                      <span className="text-xs" style={{ color: C.ink4 }}>·</span>
                      <Calendar size={11} style={{ color: C.ink4 }} />
                      <span className="text-xs" style={{ color: C.ink3 }}>Deadline: {s.deadline}</span>
                    </div>
                  </div>
                  <div className="flex-shrink-0 text-right">
                    <div className="text-lg font-bold" style={{ color: s.color }}>{s.match}%</div>
                    <div className="text-xs" style={{ color: C.ink4 }}>match</div>
                  </div>
                </div>
                <div className="mt-3 flex items-center gap-2">
                  <div className="flex-1 h-1.5 rounded-full overflow-hidden" style={{ background: C.border }}>
                    <div className="h-full rounded-full transition-all" style={{ width: `${s.match}%`, background: s.color }} />
                  </div>
                  <PrimaryButton small>Apply Now</PrimaryButton>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* More Schemes */}
      <h3 className="text-sm font-semibold mb-3" style={{ color: C.ink }}>All Schemes (340+)</h3>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
        {["Startup India", "Digital India", "Make in India", "Mudra Yojana"].map(name => (
          <div key={name} className="bg-white rounded-xl border p-4 flex items-center justify-between hover:shadow-sm transition-shadow cursor-pointer"
            style={{ borderColor: C.border }}>
            <span className="text-sm font-medium" style={{ color: C.ink }}>{name}</span>
            <ChevronRight size={16} style={{ color: C.ink4 }} />
          </div>
        ))}
      </div>
    </div>
  );
}

// ─── Document Assistant ───────────────────────────────────────────────────────
function DocumentAssistant() {
  const [activeDoc, setActiveDoc] = useState<string | null>(null);

  const docs = [
    { name: "Aadhaar Enrollment Form", type: "PDF", size: "2.1 MB", date: "Jun 10" },
    { name: "Property Tax Receipt FY25", type: "PDF", size: "0.8 MB", date: "Apr 02" },
    { name: "Birth Certificate Draft", type: "PDF", size: "1.2 MB", date: "Mar 18" },
    { name: "Income Certificate", type: "PDF", size: "0.5 MB", date: "Feb 25" },
  ];

  return (
    <div className="flex-1 overflow-y-auto px-5 md:px-8 py-6 max-w-4xl mx-auto w-full">
      {/* Upload Area */}
      <div className="border-2 border-dashed rounded-2xl p-10 text-center mb-6 hover:border-blue-400 transition-colors cursor-pointer"
        style={{ borderColor: C.border, background: C.white }}>
        <div className="w-14 h-14 rounded-2xl mx-auto mb-3 flex items-center justify-center"
          style={{ background: C.blueLight }}>
          <Upload size={24} style={{ color: C.blue }} />
        </div>
        <h3 className="font-semibold text-base mb-1" style={{ color: C.ink }}>Upload a Government Document</h3>
        <p className="text-sm mb-3" style={{ color: C.ink3 }}>Our AI will summarize, explain, and extract key information</p>
        <GhostButton><Upload size={14} /> Browse Files</GhostButton>
        <p className="text-xs mt-3" style={{ color: C.ink4 }}>PDF, JPG, PNG up to 25MB • End-to-end encrypted</p>
      </div>

      {/* AI Capabilities */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 mb-7">
        {[
          { icon: FileCheck, title: "Summarize", desc: "Get a plain-language summary", color: C.blue },
          { icon: MessageSquare, title: "Ask Questions", desc: "Ask anything about your document", color: C.emerald },
          { icon: Download, title: "Extract Data", desc: "Pull out key fields and dates", color: C.purple },
        ].map(item => (
          <div key={item.title} className="bg-white rounded-2xl border p-4 text-center" style={{ borderColor: C.border }}>
            <div className="w-10 h-10 rounded-xl mx-auto mb-2 flex items-center justify-center" style={{ background: item.color + "15" }}>
              <item.icon size={18} style={{ color: item.color }} />
            </div>
            <p className="text-sm font-semibold mb-1" style={{ color: C.ink }}>{item.title}</p>
            <p className="text-xs" style={{ color: C.ink3 }}>{item.desc}</p>
          </div>
        ))}
      </div>

      {/* Recent Documents */}
      <h3 className="text-sm font-semibold mb-3" style={{ color: C.ink }}>Recent Documents</h3>
      <div className="bg-white rounded-2xl border divide-y" style={{ borderColor: C.border }}>
        {docs.map(doc => (
          <div key={doc.name}
            onClick={() => setActiveDoc(activeDoc === doc.name ? null : doc.name)}
            className="flex items-center gap-4 px-5 py-4 hover:bg-slate-50 cursor-pointer transition-colors">
            <div className="w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0"
              style={{ background: C.blueLight }}>
              <FileText size={18} style={{ color: C.blue }} />
            </div>
            <div className="flex-1 min-w-0">
              <p className="text-sm font-semibold truncate" style={{ color: C.ink }}>{doc.name}</p>
              <p className="text-xs mt-0.5" style={{ color: C.ink4 }}>{doc.type} · {doc.size} · Uploaded {doc.date}</p>
            </div>
            <div className="flex items-center gap-2">
              <button className="p-1.5 rounded-lg hover:bg-slate-100 transition-colors"><Eye size={14} style={{ color: C.ink3 }} /></button>
              <button className="p-1.5 rounded-lg hover:bg-slate-100 transition-colors"><Download size={14} style={{ color: C.ink3 }} /></button>
            </div>
          </div>
        ))}
      </div>

      {activeDoc && (
        <div className="mt-4 bg-white rounded-2xl border p-5" style={{ borderColor: C.border }}>
          <div className="flex items-center gap-2 mb-3">
            <Sparkles size={14} style={{ color: C.blue }} />
            <h4 className="font-semibold text-sm" style={{ color: C.ink }}>AI Summary — {activeDoc}</h4>
          </div>
          <p className="text-sm leading-relaxed" style={{ color: C.ink2 }}>
            This document is an official government certificate issued by the relevant authority. It contains key personal identifiers, registration details, and validity information. Key dates: Issue Date, Expiry Date. Action required: Verify details and submit to concerned department within 30 days.
          </p>
          <div className="mt-4 flex gap-2">
            <GhostButton small><MessageSquare size={13} /> Ask about this doc</GhostButton>
            <GhostButton small><Download size={13} /> Export summary</GhostButton>
          </div>
        </div>
      )}
    </div>
  );
}

// ─── Complaint Tracker ────────────────────────────────────────────────────────
function ComplaintTracker() {
  const [selected, setSelected] = useState(complaints[0]);

  return (
    <div className="flex-1 overflow-y-auto px-5 md:px-8 py-6">
      <div className="flex flex-col md:flex-row gap-5">
        {/* List */}
        <div className="md:w-72 flex-shrink-0">
          <div className="flex items-center justify-between mb-3">
            <h3 className="text-sm font-semibold" style={{ color: C.ink }}>My Complaints</h3>
            <PrimaryButton small icon={Plus}>New</PrimaryButton>
          </div>
          <div className="space-y-2">
            {complaints.map(c => (
              <div key={c.id}
                onClick={() => setSelected(c)}
                className="bg-white rounded-xl border p-3.5 cursor-pointer hover:shadow-sm transition-all"
                style={{ borderColor: selected.id === c.id ? C.blue : C.border }}>
                <div className="flex items-start justify-between gap-2 mb-2">
                  <span className="text-xs font-mono font-semibold" style={{ color: C.blue }}>{c.id}</span>
                  <Badge label={c.status} />
                </div>
                <p className="text-xs font-medium leading-snug" style={{ color: C.ink }}>{c.title}</p>
                <p className="text-xs mt-1" style={{ color: C.ink4 }}>{c.dept} · {c.filed}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Detail */}
        <div className="flex-1">
          <div className="bg-white rounded-2xl border p-6" style={{ borderColor: C.border }}>
            <div className="flex items-start justify-between mb-4">
              <div>
                <div className="flex items-center gap-2 mb-1">
                  <span className="font-mono text-sm font-bold" style={{ color: C.blue }}>{selected.id}</span>
                  <Badge label={selected.status} />
                </div>
                <h3 className="text-base font-bold" style={{ color: C.ink }}>{selected.title}</h3>
                <p className="text-sm mt-1" style={{ color: C.ink3 }}>{selected.dept} · Filed on {selected.filed}</p>
              </div>
              <GhostButton small><Download size={13} /> Export</GhostButton>
            </div>

            {/* Progress */}
            <div className="mb-6">
              <div className="flex justify-between text-xs font-medium mb-2">
                <span style={{ color: C.ink3 }}>Progress</span>
                <span style={{ color: C.ink }}>{selected.progress}%</span>
              </div>
              <div className="h-2 rounded-full overflow-hidden" style={{ background: C.border }}>
                <div className="h-full rounded-full transition-all duration-700"
                  style={{
                    width: `${selected.progress}%`,
                    background: selected.progress === 100 ? C.emerald : `linear-gradient(90deg, ${C.blue}, ${C.emerald})`
                  }} />
              </div>
            </div>

            {/* Timeline */}
            <h4 className="text-sm font-semibold mb-4" style={{ color: C.ink }}>Status Timeline</h4>
            <div className="space-y-4">
              {[
                { label: "Complaint Filed", date: selected.filed, done: true },
                { label: "Acknowledged by Department", date: "Within 24 hours", done: selected.progress >= 25 },
                { label: "Under Review", date: "In progress", done: selected.progress >= 50 },
                { label: "Resolution / Closure", date: selected.progress === 100 ? "Completed" : "Pending", done: selected.progress === 100 },
              ].map((step, i) => (
                <div key={i} className="flex gap-3">
                  <div className="flex flex-col items-center">
                    <div className={`w-6 h-6 rounded-full flex items-center justify-center flex-shrink-0`}
                      style={{
                        background: step.done ? C.emerald : C.border,
                      }}>
                      {step.done ? <CheckCircle size={12} color="white" /> : <div className="w-2 h-2 rounded-full" style={{ background: C.ink4 }} />}
                    </div>
                    {i < 3 && <div className="w-0.5 flex-1 mt-1 mb-1" style={{ background: step.done ? C.emerald + "40" : C.border }} />}
                  </div>
                  <div className="pb-4">
                    <p className="text-sm font-medium" style={{ color: step.done ? C.ink : C.ink3 }}>{step.label}</p>
                    <p className="text-xs mt-0.5" style={{ color: C.ink4 }}>{step.date}</p>
                  </div>
                </div>
              ))}
            </div>

            {/* Actions */}
            <div className="flex gap-2 pt-2 border-t mt-2" style={{ borderColor: C.border }}>
              <GhostButton small><ExternalLink size={13} /> View Full Report</GhostButton>
              <GhostButton small><RotateCcw size={13} /> Request Escalation</GhostButton>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

// ─── Profile ──────────────────────────────────────────────────────────────────
function ProfilePage() {
  return (
    <div className="flex-1 overflow-y-auto px-5 md:px-8 py-6 max-w-2xl mx-auto w-full">
      {/* Hero Card */}
      <div className="bg-white rounded-2xl border overflow-hidden mb-5" style={{ borderColor: C.border }}>
        <div className="h-28" style={{ background: `linear-gradient(135deg, ${C.blue}, ${C.blueDark})` }} />
        <div className="px-6 pb-6 -mt-10">
          <div className="flex items-end justify-between mb-4">
            <div className="w-20 h-20 rounded-2xl border-4 border-white bg-gradient-to-br from-blue-500 to-purple-600 flex items-center justify-center">
              <span className="text-2xl font-bold text-white">AK</span>
            </div>
            <GhostButton small><Camera size={14} /> Edit Photo</GhostButton>
          </div>
          <h2 className="text-xl font-bold" style={{ color: C.ink }}>Arjun Kumar</h2>
          <p className="text-sm mt-0.5" style={{ color: C.ink3 }}>Citizen ID: CIV-2025-48271</p>
          <div className="flex flex-wrap gap-2 mt-3">
            <Badge label="verified" color="emerald" />
            <span className="text-xs px-2.5 py-0.5 rounded-full font-medium" style={{ background: C.amberLight, color: C.amber }}>
              Premium Member
            </span>
          </div>
        </div>
      </div>

      {/* Info */}
      <div className="bg-white rounded-2xl border divide-y mb-5" style={{ borderColor: C.border }}>
        {[
          { icon: User, label: "Full Name", value: "Arjun Kumar" },
          { icon: Mail, label: "Email", value: "arjun.kumar@gmail.com" },
          { icon: Phone, label: "Phone", value: "+91 98765 43210" },
          { icon: MapPin, label: "Address", value: "42, 4th Cross, Koramangala, Bengaluru - 560034" },
          { icon: Calendar, label: "Date of Birth", value: "March 15, 1990" },
          { icon: Hash, label: "Aadhaar (masked)", value: "XXXX XXXX 4821" },
        ].map(({ icon: Icon, label, value }) => (
          <div key={label} className="flex items-center gap-4 px-5 py-3.5">
            <div className="w-8 h-8 rounded-lg flex items-center justify-center flex-shrink-0" style={{ background: C.blueLight }}>
              <Icon size={15} style={{ color: C.blue }} />
            </div>
            <div className="flex-1 min-w-0">
              <p className="text-xs" style={{ color: C.ink4 }}>{label}</p>
              <p className="text-sm font-medium" style={{ color: C.ink }}>{value}</p>
            </div>
            <button className="text-xs font-medium" style={{ color: C.blue }}>Edit</button>
          </div>
        ))}
      </div>

      {/* Stats */}
      <div className="grid grid-cols-3 gap-3 mb-5">
        {[
          { label: "Issues Filed", value: "24" },
          { label: "Schemes Applied", value: "7" },
          { label: "Complaints Resolved", value: "18" },
        ].map(({ label, value }) => (
          <div key={label} className="bg-white rounded-2xl border p-4 text-center" style={{ borderColor: C.border }}>
            <p className="text-2xl font-bold" style={{ color: C.ink }}>{value}</p>
            <p className="text-xs mt-1" style={{ color: C.ink3 }}>{label}</p>
          </div>
        ))}
      </div>

      <PrimaryButton full icon={LogOut}>Sign Out</PrimaryButton>
    </div>
  );
}

// ─── Settings ─────────────────────────────────────────────────────────────────
function SettingsPage() {
  const [notifications, setNotifications] = useState(true);
  const [darkMode, setDarkMode] = useState(false);
  const [biometric, setBiometric] = useState(true);
  const [emailAlerts, setEmailAlerts] = useState(true);
  const [smsAlerts, setSmsAlerts] = useState(false);

  function Toggle({ value, onChange }: { value: boolean; onChange: () => void }) {
    return (
      <button onClick={onChange}
        className="relative w-11 h-6 rounded-full transition-colors"
        style={{ background: value ? C.blue : C.ink5 }}>
        <div className="absolute top-0.5 left-0.5 w-5 h-5 rounded-full bg-white shadow transition-transform"
          style={{ transform: `translateX(${value ? "20px" : "0"})` }} />
      </button>
    );
  }

  const sections = [
    {
      title: "Notifications",
      items: [
        { icon: Bell, label: "Push Notifications", desc: "Receive alerts on your device", toggle: notifications, setToggle: () => setNotifications(v => !v) },
        { icon: Mail, label: "Email Alerts", desc: "Get updates via email", toggle: emailAlerts, setToggle: () => setEmailAlerts(v => !v) },
        { icon: Smartphone, label: "SMS Alerts", desc: "Receive SMS for critical updates", toggle: smsAlerts, setToggle: () => setSmsAlerts(v => !v) },
      ]
    },
    {
      title: "Privacy & Security",
      items: [
        { icon: Lock, label: "Biometric Login", desc: "Use fingerprint or Face ID", toggle: biometric, setToggle: () => setBiometric(v => !v) },
        { icon: Moon, label: "Dark Mode", desc: "Switch to dark theme", toggle: darkMode, setToggle: () => setDarkMode(v => !v) },
      ]
    },
  ];

  return (
    <div className="flex-1 overflow-y-auto px-5 md:px-8 py-6 max-w-2xl mx-auto w-full">
      {sections.map(section => (
        <div key={section.title} className="mb-6">
          <h3 className="text-xs font-bold uppercase tracking-wider mb-3" style={{ color: C.ink3 }}>{section.title}</h3>
          <div className="bg-white rounded-2xl border divide-y" style={{ borderColor: C.border }}>
            {section.items.map(item => (
              <div key={item.label} className="flex items-center gap-4 px-5 py-4">
                <div className="w-9 h-9 rounded-xl flex items-center justify-center flex-shrink-0" style={{ background: C.blueLight }}>
                  <item.icon size={16} style={{ color: C.blue }} />
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-semibold" style={{ color: C.ink }}>{item.label}</p>
                  <p className="text-xs mt-0.5" style={{ color: C.ink3 }}>{item.desc}</p>
                </div>
                <Toggle value={item.toggle} onChange={item.setToggle} />
              </div>
            ))}
          </div>
        </div>
      ))}

      {/* Account Actions */}
      <h3 className="text-xs font-bold uppercase tracking-wider mb-3" style={{ color: C.ink3 }}>Account</h3>
      <div className="bg-white rounded-2xl border divide-y" style={{ borderColor: C.border }}>
        {[
          { icon: Lock, label: "Change Password", chevron: true },
          { icon: Smartphone, label: "Linked Devices", chevron: true },
          { icon: Download, label: "Download My Data", chevron: true },
          { icon: HelpCircle, label: "Help & Support", chevron: true },
        ].map(({ icon: Icon, label }) => (
          <div key={label} className="flex items-center gap-4 px-5 py-4 cursor-pointer hover:bg-slate-50 transition-colors">
            <div className="w-9 h-9 rounded-xl flex items-center justify-center flex-shrink-0" style={{ background: C.bg }}>
              <Icon size={16} style={{ color: C.ink2 }} />
            </div>
            <span className="flex-1 text-sm font-medium" style={{ color: C.ink }}>{label}</span>
            <ChevronRight size={16} style={{ color: C.ink4 }} />
          </div>
        ))}
        <div className="flex items-center gap-4 px-5 py-4 cursor-pointer hover:bg-red-50 transition-colors">
          <div className="w-9 h-9 rounded-xl flex items-center justify-center flex-shrink-0" style={{ background: C.redLight }}>
            <LogOut size={16} style={{ color: C.red }} />
          </div>
          <span className="flex-1 text-sm font-medium" style={{ color: C.red }}>Delete Account</span>
          <ChevronRight size={16} style={{ color: C.red }} />
        </div>
      </div>

      <p className="text-center text-xs mt-6" style={{ color: C.ink4 }}>
        CivicAI v2.5.1 · © 2025 CivicAI Inc.
      </p>
    </div>
  );
}

// ─── App Shell ────────────────────────────────────────────────────────────────
const screenTitles: Record<string, string> = {
  landing: "CivicAI",
  dashboard: "Dashboard",
  chat: "AI Assistant",
  report: "Report Issue",
  schemes: "Scheme Finder",
  documents: "Document Assistant",
  complaints: "Complaint Tracker",
  profile: "My Profile",
  settings: "Settings",
};

export default function App() {
  const [active, setActive] = useState("landing");
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  if (active === "landing") {
    return <LandingPage setActive={setActive} />;
  }

  return (
    <div className="flex min-h-screen" style={{ background: C.bg, fontFamily: "'Inter', system-ui, sans-serif" }}>
      <Sidebar active={active} setActive={id => { setActive(id); setMobileMenuOpen(false); }} />

      {/* Mobile overlay */}
      {mobileMenuOpen && (
        <div className="fixed inset-0 z-40 lg:hidden flex">
          <div className="w-64 h-full border-r shadow-xl overflow-y-auto"
            style={{ background: C.white, borderColor: C.border }}>
            <div className="px-4 py-4 border-b flex items-center gap-3" style={{ borderColor: C.border }}>
              <div className="w-7 h-7 rounded-lg flex items-center justify-center"
                style={{ background: `linear-gradient(135deg, ${C.blue}, ${C.blueDark})` }}>
                <Shield size={14} color="white" />
              </div>
              <span className="font-bold text-base" style={{ color: C.ink }}>CivicAI</span>
              <button className="ml-auto" onClick={() => setMobileMenuOpen(false)}>
                <X size={18} style={{ color: C.ink2 }} />
              </button>
            </div>
            <nav className="p-3 space-y-0.5">
              {navItems.map(({ id, label, icon: Icon }) => (
                <button key={id} onClick={() => { setActive(id); setMobileMenuOpen(false); }}
                  className="w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium transition-all text-left"
                  style={{
                    background: active === id ? C.blueLight : "transparent",
                    color: active === id ? C.blue : C.ink2,
                  }}>
                  <Icon size={16} />
                  {label}
                </button>
              ))}
            </nav>
          </div>
          <div className="flex-1" onClick={() => setMobileMenuOpen(false)}
            style={{ background: "rgba(0,0,0,0.3)" }} />
        </div>
      )}

      {/* Main */}
      <div className="flex-1 flex flex-col min-w-0">
        <TopNav
          title={screenTitles[active] || "CivicAI"}
          active={active}
          setActive={setActive}
          mobileMenuOpen={mobileMenuOpen}
          setMobileMenuOpen={setMobileMenuOpen}
        />
        <main className="flex-1 flex flex-col min-h-0">
          {active === "dashboard" && <Dashboard />}
          {active === "chat" && <AIChat />}
          {active === "report" && <ReportIssue />}
          {active === "schemes" && <SchemeFinder />}
          {active === "documents" && <DocumentAssistant />}
          {active === "complaints" && <ComplaintTracker />}
          {active === "profile" && <ProfilePage />}
          {active === "settings" && <SettingsPage />}
        </main>
      </div>
    </div>
  );
}
