"use client";
/* eslint-disable @next/next/no-html-link-for-pages */
import { FormEvent, use, useState } from "react";

export default function InvitePage({ params }: { params: Promise<{ code: string }> }) {
  const { code } = use(params); const [inviteCode, setInviteCode] = useState(code === "demo" ? "" : code.toUpperCase()); const [error, setError] = useState(""); const [loading, setLoading] = useState(false);
  async function join(event: FormEvent<HTMLFormElement>) { event.preventDefault(); setLoading(true); setError(""); const form = new FormData(event.currentTarget); const response = await fetch("/api/join", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ code: inviteCode, name: form.get("name") }) }); const data = await response.json() as { id?: string; error?: string }; if (!response.ok || !data.id) { setError(data.error ?? "加入失败"); setLoading(false); return; } window.location.href = `/date/${data.id}`; }
  return <main className="join-page"><a className="brand join-brand" href="/"><span className="brand-mark">D</span><span>DateFlow</span></a><section className="join-card"><span className="join-spark">✦</span><p className="kicker">YOU&apos;RE INVITED</p><h1>有人在等你一起决定</h1><p>输入邀请码和昵称，看看 TA 为这次见面准备了什么。</p><form onSubmit={join}><label><span>6 位邀请码</span><input required value={inviteCode} onChange={(event) => setInviteCode(event.target.value.toUpperCase())} maxLength={6} placeholder="DATE26" /></label><label><span>你的昵称</span><input required name="name" maxLength={30} placeholder="怎么称呼你？" /></label>{error && <p className="form-error">{error}</p>}<button className="button primary" disabled={loading}>{loading ? "正在加入…" : "进入约会 →"}</button></form></section></main>;
}
