"use client";

import { useState } from "react";

const steps = [
  { number: "01", title: "丢进备选", text: "把想去的餐厅、展览和活动放进同一个清单。" },
  { number: "02", title: "各自心选", text: "在看不到对方答案时，独立表达真实偏好。" },
  { number: "03", title: "一拍即合", text: "自动找出双方都喜欢的方案，直接确认行程。" },
];

export default function Home() {
  const [inviteOpen, setInviteOpen] = useState(false);

  return (
    <main>
      <nav className="nav shell">
        <a className="brand" href="#top" aria-label="DateFlow 首页"><span className="brand-mark">D</span><span>DateFlow</span></a>
        <div className="nav-links"><a href="#how">怎么用</a><a href="#demo">功能</a><a href="https://github.com" target="_blank" rel="noreferrer">GitHub ↗</a></div>
      </nav>

      <section id="top" className="hero shell">
        <div className="hero-copy">
          <div className="eyebrow"><span /> 双人约会计划助手</div>
          <h1>少一点纠结，<br /><em>多一点见面。</em></h1>
          <p>一起收集灵感，独立表达偏好，再让 DateFlow 找到你们都期待的那一个。</p>
          <div className="hero-actions"><a className="button primary" href="/create">创建约会 <span>→</span></a><button className="button secondary" onClick={() => setInviteOpen(true)}>输入邀请码</button></div>
          <div className="trust-row"><span>✓ 无需下载</span><span>✓ 游客可用</span><span>✓ 开源透明</span></div>
        </div>

        <div className="hero-visual" aria-label="DateFlow 产品界面预览">
          <div className="sun-orbit"><span>✦</span></div>
          <div className="phone-card">
            <div className="phone-top"><span>今晚去哪里？</span><b>•••</b></div>
            <div className="date-chip">周六 · 18:30 · 上海</div>
            <article className="option-card featured">
              <div className="option-image image-one"><span>96% 匹配</span></div>
              <div className="option-body"><strong>江边日落野餐</strong><small>滨江大道 · 人均 ¥120</small></div>
              <div className="votes"><i>♥ 你喜欢</i><i>♥ TA 喜欢</i></div>
            </article>
            <article className="option-card compact"><div className="mini-image image-two" /><div><strong>屋顶电影之夜</strong><small>20:00 · 人均 ¥88</small></div><span className="neutral-pill">考虑</span></article>
            <button className="confirm-button">确认这个约会 →</button>
          </div>
          <div className="floating-note note-one">双方都喜欢！<b>Perfect match ✦</b></div>
          <div className="floating-note note-two"><span>☕</span><b>3 个新灵感</b></div>
        </div>
      </section>

      <section id="how" className="how shell">
        <div className="section-heading"><span>HOW IT WORKS</span><h2>三步，把“随便”变成“就这里”</h2></div>
        <div className="steps">{steps.map((step) => <article key={step.number}><span>{step.number}</span><div className="step-icon">{step.number === "01" ? "+" : step.number === "02" ? "♡" : "✦"}</div><h3>{step.title}</h3><p>{step.text}</p></article>)}</div>
      </section>

      <section id="demo" className="quote-band"><div className="shell quote-inner"><p>“最好的约会计划，是两个人都真正期待的计划。”</p><a href="/create">现在开始计划 <span>→</span></a></div></section>
      <footer className="footer shell"><div className="brand"><span className="brand-mark">D</span><span>DateFlow</span></div><p>为更轻松的相见而设计 · MIT 开源</p></footer>

      {inviteOpen && <div className="modal-backdrop" onMouseDown={() => setInviteOpen(false)}><div className="modal" onMouseDown={(event) => event.stopPropagation()} role="dialog" aria-modal="true" aria-labelledby="join-title"><button className="close" onClick={() => setInviteOpen(false)} aria-label="关闭">×</button><span className="modal-icon">✦</span><h2 id="join-title">加入一个约会</h2><p>输入朋友分享给你的 6 位邀请码</p><form action="/invite/demo"><input name="code" maxLength={6} placeholder="例如 DATE26" aria-label="邀请码" /><button className="button primary" type="submit">继续加入 →</button></form></div></div>}
    </main>
  );
}
