import { redirect } from "next/navigation";
import { getSession } from "@/lib/auth";
import AppShell from "@/components/app-shell";
import { Activity, ArrowDownRight, ArrowUpRight, Boxes, CalendarDays, ChartNoAxesCombined, CircleAlert, CreditCard, PackageSearch, Plus, ShoppingCart, TrendingUp } from "lucide-react";

const money = (value:number) => new Intl.NumberFormat("en-PK",{style:"currency",currency:"PKR",maximumFractionDigits:0}).format(value);

export default async function DashboardPage() {
  const user = await getSession();
  if (!user) redirect("/login");

  const stats = [
    {label:"Today's sales",value:money(0),note:"No sales recorded yet",icon:CreditCard,tone:"blue"},
    {label:"Total transactions",value:"0",note:"Today's completed bills",icon:ShoppingCart,tone:"violet"},
    {label:"Inventory items",value:"0",note:"Medicines in catalogue",icon:Boxes,tone:"cyan"},
    {label:"Low stock alerts",value:"0",note:"Items need attention",icon:CircleAlert,tone:"amber"}
  ];

  return <AppShell user={user}>
    <div className="page-heading">
      <div><div className="eyebrow">TUESDAY, DECEMBER 22, 2026</div><h1>Good afternoon, {user.name.split(" ")[0]} <span className="wave">✦</span></h1><p>Here&apos;s what&apos;s happening at your pharmacy today.</p></div>
      <div className="heading-actions"><button className="secondary-button" disabled><CalendarDays size={16}/> Today</button><button className="primary-button" disabled><Plus size={17}/> New sale</button></div>
    </div>
    <div className="welcome-strip"><div className="welcome-icon"><Activity size={21}/></div><div><strong>Your pharmacy workspace is ready.</strong><span>Complete your setup by adding medicines, suppliers, and opening stock.</span></div><span className="setup-progress">Setup · 1 of 5</span></div>
    <section className="stats-grid">
      {stats.map((s)=>{const Icon=s.icon;return <article className="stat-card" key={s.label}><div className={`stat-icon ${s.tone}`}><Icon size={19}/></div><span className="stat-label">{s.label}</span><strong className="stat-value">{s.value}</strong><span className="stat-note">{s.note}</span></article>;})}
    </section>
    <section className="dashboard-grid">
      <article className="panel sales-panel">
        <div className="panel-heading"><div><h2>Sales overview</h2><p>Your sales performance at a glance.</p></div><span className="subtle-select">Last 7 days <ChevronDownIcon/></span></div>
        <div className="empty-chart"><div className="chart-illustration"><ChartNoAxesCombined size={26}/></div><strong>No sales data yet</strong><span>Sales activity will appear here once you start billing.</span><div className="chart-baseline"><i/><i/><i/><i/><i/><i/><i/></div></div>
      </article>
      <article className="panel activity-panel">
        <div className="panel-heading"><div><h2>Quick actions</h2><p>Common pharmacy tasks.</p></div></div>
        <div className="quick-actions">
          <QuickAction icon={<ShoppingCart size={18}/>} title="Start a sale" desc="Create a customer bill"/>
          <QuickAction icon={<PackageSearch size={18}/>} title="Add medicine" desc="Build your medicine catalogue"/>
          <QuickAction icon={<Boxes size={18}/>} title="Update stock" desc="Record opening inventory"/>
          <QuickAction icon={<TrendingUp size={18}/>} title="View reports" desc="Track business performance"/>
        </div>
      </article>
    </section>
    <section className="dashboard-grid lower-grid">
      <article className="panel">
        <div className="panel-heading"><div><h2>Recent transactions</h2><p>Latest sales and payments.</p></div><span className="view-all">View all</span></div>
        <div className="empty-table"><div className="empty-table-icon"><CreditCard size={20}/></div><strong>No transactions yet</strong><span>Your completed sales will show up here.</span></div>
      </article>
      <article className="panel">
        <div className="panel-heading"><div><h2>Inventory health</h2><p>Keep an eye on medicine stock.</p></div></div>
        <div className="inventory-empty">
          <div className="inventory-line"><span><i className="legend-dot green"/> Healthy stock</span><strong>0</strong></div>
          <div className="inventory-line"><span><i className="legend-dot orange"/> Low stock</span><strong>0</strong></div>
          <div className="inventory-line"><span><i className="legend-dot red"/> Near expiry</span><strong>0</strong></div>
          <div className="inventory-note"><CircleAlert size={16}/> Add your medicines to activate inventory monitoring.</div>
        </div>
      </article>
    </section>
  </AppShell>;
}

function ChevronDownIcon(){return <span className="tiny-chevron">⌄</span>}
function QuickAction({icon,title,desc}:{icon:React.ReactNode;title:string;desc:string}) {
  return <button className="quick-action" disabled><span className="quick-icon">{icon}</span><span><strong>{title}</strong><small>{desc}</small></span><span className="quick-arrow">↗</span></button>;
}