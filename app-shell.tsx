"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useState } from "react";
import {
  Activity, Bell, BookOpen, Boxes, ChartNoAxesCombined, ChevronDown, CircleHelp,
  CreditCard, LayoutDashboard, LogOut, Menu, PackagePlus, Pill, Settings, ShoppingCart,
  Truck, Users, Wallet, X
} from "lucide-react";

const nav = [
  { label: "Overview", href: "/dashboard", icon: LayoutDashboard },
  { label: "Point of Sale", href: "/pos", icon: ShoppingCart, tag: "Soon" },
  { label: "Medicines", href: "/medicines", icon: Pill, tag: "Soon" },
  { label: "Inventory", href: "/inventory", icon: Boxes, tag: "Soon" },
  { label: "Purchases", href: "/purchases", icon: PackagePlus, tag: "Soon" },
  { label: "Suppliers", href: "/suppliers", icon: Truck, tag: "Soon" },
  { label: "Customers", href: "/customers", icon: Users, tag: "Soon" },
  { label: "Expenses", href: "/expenses", icon: Wallet, tag: "Soon" },
  { label: "Accounting", href: "/accounting", icon: BookOpen, tag: "Soon" },
  { label: "Reports", href: "/reports", icon: ChartNoAxesCombined, tag: "Soon" }
];

export default function AppShell({ children, user }: { children: React.ReactNode; user: {name:string;email:string;role:string} }) {
  const pathname = usePathname();
  const router = useRouter();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [profileOpen, setProfileOpen] = useState(false);

  async function logout() {
    await fetch("/api/auth/logout", { method: "POST" });
    router.replace("/login"); router.refresh();
  }

  return <div className="app-frame">
    {mobileOpen && <button aria-label="Close navigation" className="mobile-scrim" onClick={()=>setMobileOpen(false)}/>}
    <aside className={`sidebar ${mobileOpen ? "sidebar-open" : ""}`}>
      <div className="sidebar-brand">
        <div className="brand-mark"><Pill size={22}/></div>
        <div><strong>My Pharmacy</strong><span>PHARMACY POS</span></div>
        <button className="mobile-close icon-button" onClick={()=>setMobileOpen(false)} aria-label="Close menu"><X size={19}/></button>
      </div>
      <div className="branch-chip"><span className="online-dot"/> Main Branch <ChevronDown size={14}/></div>
      <div className="nav-label">WORKSPACE</div>
      <nav className="main-nav">
        {nav.map(item => {
          const Icon = item.icon;
          const active = pathname === item.href;
          return <Link key={item.href} href={item.href} onClick={()=>setMobileOpen(false)} className={`nav-link ${active ? "active" : ""}`}>
            <Icon size={18}/><span>{item.label}</span>{item.tag && <small>{item.tag}</small>}
          </Link>;
        })}
      </nav>
      <div className="sidebar-bottom">
        <div className="nav-label">PREFERENCES</div>
        <Link href="/settings" className={`nav-link ${pathname==="/settings"?"active":""}`}><Settings size={18}/><span>Settings</span><small>Soon</small></Link>
        <div className="help-card"><div className="help-icon"><CircleHelp size={17}/></div><strong>Need a hand?</strong><span>Setup guide coming soon.</span></div>
        <div className="sidebar-user">
          <div className="avatar">{user.name.slice(0,1).toUpperCase()}</div>
          <div className="user-meta"><strong>{user.name}</strong><span>{user.role}</span></div>
          <button className="icon-button logout-button" title="Sign out" onClick={logout}><LogOut size={17}/></button>
        </div>
      </div>
    </aside>
    <div className="main-area">
      <header className="topbar">
        <button className="mobile-menu icon-button" aria-label="Open navigation" onClick={()=>setMobileOpen(true)}><Menu size={21}/></button>
        <div className="breadcrumb">Workspace <span>/</span> <strong>{nav.find(n=>n.href===pathname)?.label ?? "Settings"}</strong></div>
        <div className="topbar-right">
          <div className="connection-pill"><span className="online-dot"/> Online</div>
          <button className="icon-button notification-button" aria-label="Notifications"><Bell size={19}/><i/></button>
          <div className="topbar-divider"/>
          <button className="profile-trigger" onClick={()=>setProfileOpen(!profileOpen)}>
            <div className="avatar small">{user.name.slice(0,1).toUpperCase()}</div><span>{user.name}</span><ChevronDown size={15}/>
          </button>
          {profileOpen && <div className="profile-menu"><strong>{user.name}</strong><span>{user.email}</span><button onClick={logout}><LogOut size={15}/> Sign out</button></div>}
        </div>
      </header>
      <main className="content-area">{children}</main>
      <footer className="app-footer"><span>My Pharmacy POS <b>·</b> Phase 1</span><span>PKR · Asia/Karachi</span></footer>
    </div>
  </div>;
}