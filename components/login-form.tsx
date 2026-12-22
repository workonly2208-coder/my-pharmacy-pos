"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Activity, Eye, EyeOff, LockKeyhole, Pill } from "lucide-react";

export default function LoginForm() {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [show, setShow] = useState(false);
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);

  async function submit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault(); setError(""); setBusy(true);
    try {
      const res = await fetch("/api/auth/login", {
        method: "POST", headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, password })
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Unable to sign in.");
      router.replace("/dashboard"); router.refresh();
    } catch (err) {
      setError(err instanceof Error ? err.message : "Unable to sign in.");
    } finally { setBusy(false); }
  }

  return <main className="login-shell">
    <section className="login-brand">
      <div className="brand-mark large"><Pill size={29}/></div>
      <div className="login-brand-copy">
        <span className="eyebrow light">PHARMACY MANAGEMENT</span>
        <h1>Care, organized.</h1>
        <p>Manage your pharmacy operations with confidence.</p>
      </div>
      <div className="login-visual-card">
        <div className="visual-icon"><Activity size={20}/></div>
        <div><strong>Your pharmacy, at a glance</strong><span>Sales · Inventory · Accounts</span></div>
      </div>
      <span className="brand-foot">MY PHARMACY POS · PKR</span>
    </section>
    <section className="login-panel">
      <div className="login-form-wrap">
        <div className="mobile-brand"><div className="brand-mark"><Pill size={22}/></div><strong>My Pharmacy</strong></div>
        <span className="eyebrow">WELCOME BACK</span>
        <h2>Sign in to your account</h2>
        <p className="muted">Enter your staff credentials to continue.</p>
        <form onSubmit={submit} className="login-form">
          <label htmlFor="email">Email address</label>
          <input id="email" type="email" autoComplete="username" placeholder="admin@mypharmacy.local" value={email} onChange={e=>setEmail(e.target.value)} required/>
          <label htmlFor="password">Password</label>
          <div className="password-field">
            <input id="password" type={show ? "text" : "password"} autoComplete="current-password" placeholder="Enter your password" value={password} onChange={e=>setPassword(e.target.value)} required/>
            <button type="button" className="icon-button" aria-label={show ? "Hide password" : "Show password"} onClick={()=>setShow(!show)}>{show ? <EyeOff size={18}/> : <Eye size={18}/>}</button>
          </div>
          {error && <div className="form-error" role="alert">{error}</div>}
          <button className="primary-button full" disabled={busy}>{busy ? "Signing in…" : <><LockKeyhole size={17}/> Sign in securely</>}</button>
        </form>
        <div className="login-security"><LockKeyhole size={14}/> Your session is encrypted and protected.</div>
        <p className="login-copyright">© {new Date().getFullYear()} My Pharmacy. All rights reserved.</p>
      </div>
    </section>
  </main>;
}