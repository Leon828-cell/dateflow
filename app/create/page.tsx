"use client";
/* eslint-disable @next/next/no-html-link-for-pages */
import { FormEvent, useState } from "react";

export default function CreatePage() {
  const [error, setError] = useState(""); const [loading, setLoading] = useState(false);
  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault(); setLoading(true); setError(""); const form = new FormData(event.currentTarget);
    const payload = Object.fromEntries(form); const response = await fetch("/api/plans", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(payload) });
    const data = await response.json() as { id?: string; error?: string }; if (!response.ok || !data.id) { setError(data.error ?? "创建失败"); setLoading(false); return; }
    window.location.href = `/date/${data.id}`;
  }
  return <main className="app-page">
    <header className="app-header shell"><a className="brand" href="/"><span className="brand-mark">D</span><span>DateFlow</span></a><span className="progress-label">创建约会 · 1/1</span></header>
    <section className="form-wrap"><div className="form-intro"><span className="kicker">LET&apos;S MEET</span><h1>这次，想怎么见面？</h1><p>先定下大方向，具体去哪里可以邀请 TA 一起决定。</p></div>
      <form className="date-form" onSubmit={submit}>
        <label className="full"><span>约会标题 *</span><input required name="title" maxLength={80} placeholder="例如：周六晚上的小约会" /></label>
        <label><span>日期 *</span><input required name="date" type="date" /></label><label><span>所在城市 *</span><input required name="city" placeholder="上海" /></label>
        <label><span>你的昵称 *</span><input required name="ownerName" placeholder="Leon" /></label><label><span>约会类型 *</span><select name="dateType" defaultValue="吃饭"><option>吃饭</option><option>看电影</option><option>户外活动</option><option>咖啡聊天</option><option>展览或博物馆</option><option>短途旅行</option><option>自定义</option></select></label>
        <label><span>最低预算</span><input name="budgetMin" type="number" min="0" placeholder="100" /></label><label><span>最高预算</span><input name="budgetMax" type="number" min="0" placeholder="500" /></label>
        <label className="full"><span>想对 TA 说</span><textarea name="notes" maxLength={500} placeholder="不用太正式，写下一点小期待……" /></label>
        {error && <p className="form-error">{error}</p>}<button className="button primary submit-button" disabled={loading}>{loading ? "正在创建…" : "创建并生成邀请 →"}</button>
      </form>
    </section>
  </main>;
}
