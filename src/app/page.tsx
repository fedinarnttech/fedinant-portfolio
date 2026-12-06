"use client";

export default function Home() {
  const photo = "/WhatsApp%20Image%202026-12-05%20at%2001.29.21.jpeg";
  return (
    <main style={{ fontFamily: "system-ui", background: "#0D1117", color: "#E6EDF3", minHeight: "100vh" }}>
      <header style={{ borderBottom: "1px solid #30363D", padding: "14px 32px", display: "flex", justifyContent: "space-between", alignItems: "center" }}>
        <div style={{ display: "flex", gap: 12, alignItems: "center" }}>
          <img src={photo} alt="Fedinant Okuku" style={{ width: 40, height: 40, borderRadius: "50%", objectFit: "cover", border: "2px solid #30363D" }} />
          <b>fedinarnttech</b>
          <span style={{ background: "#21262D", border: "1px solid #30363D", padding: "2px 10px", borderRadius: 20, fontSize: 12 }}>Full-Stack Engineer</span>
        </div>
        <div style={{ display: "flex", gap: 8 }}>
          <a href="https://github.com/fedinarnttech" target="_blank" style={{ background: "#21262D", border: "1px solid #30363D", color: "white", padding: "8px 16px", borderRadius: 6, textDecoration: "none", fontSize: 13 }}>{"Git" + "Hub"}</a>
          <a href="https://www.linkedin.com/in/fedinarnt-okuku-bb34561a3/" target="_blank" style={{ background: "#1F6FEB", color: "white", padding: "8px 16px", borderRadius: 6, textDecoration: "none", fontSize: 13 }}>LinkedIn</a>
        </div>
      </header>

      <div style={{ maxWidth: 1000, margin: "0 auto", padding: "32px", display: "grid", gridTemplateColumns: "280px 1fr", gap: 24 }}>
        <div>
          <img src={photo} alt="Fedinant Okuku" style={{ width: 240, height: 240, borderRadius: "50%", objectFit: "cover", border: "4px solid #30363D" }} />
          <h1 style={{ margin: "16px 0 4px" }}>Fedinant Okuku</h1>
          <p style={{ color: "#7D8590", margin: 0 }}>fedinarnttech • Full-Stack Software Engineer</p>
          <p style={{ color: "#E6EDF3", lineHeight: 1.6, fontSize: 14, marginTop: 12 }}>
            Building real web apps + grading AI. BSc Computer Science, Kibabii University. 7 years Ubuntu/Linux. AI Trainer @ Outlier / Handshake / Mercor / Micro1.
          </p>
          <div style={{ marginTop: 16, fontSize: 13, color: "#7D8590", lineHeight: 2 }}>
            📍 Kenya • Sayreville, NJ<br />📧 okukufedinarnt@gmail.com<br />🔗 github.com/fedinarnttech
          </div>
          <div style={{ marginTop: 16 }}>
            <div style={{ fontSize: 12, color: "#7D8590", marginBottom: 8 }}>LANGUAGES & TOOLS</div>
            {["TypeScript", "React / Next.js", "Node.js", "Firebase", "Rust", "Ubuntu / Linux", "AI Evaluation"].map((s) => (
              <span key={s} style={{ display: "inline-block", background: "#21262D", border: "1px solid #30363D", padding: "4px 10px", borderRadius: 20, fontSize: 12, margin: "0 6px 6px 0" }}>{s}</span>
            ))}
          </div>
          <a href="mailto:okukufedinarnt@gmail.com" style={{ display: "block", background: "#238636", color: "white", padding: "10px", borderRadius: 8, textAlign: "center", textDecoration: "none", fontWeight: 700, fontSize: 14, marginTop: 16 }}>Email Me</a>
        </div>

        <div>
          <div style={{ background: "#0D1117", border: "1px solid #30363D", borderRadius: 12, padding: 24 }}>
            <h2 style={{ marginTop: 0 }}>Hi there 👋 I&apos;m Fedinant</h2>
            <p style={{ color: "#7D8590", lineHeight: 1.7 }}>
              ✅ Built <b style={{ color: "white" }}>NHIF Pro</b> + <b style={{ color: "white" }}>PromptGrade AI</b> — both live and deployed<br />
              💼 AI Trainer / Evaluator — prompts, rubrics, grading, A/B evaluation<br />
              🏥 Ex-NHIF Kisumu Attachment — ICT, Accounts, Benefits, Registration<br />
              🎯 Goal: Full-Stack + AI Evaluation roles
            </p>
            <div style={{ display: "grid", gridTemplateColumns: "repeat(4,1fr)", gap: 10, marginTop: 16 }}>
              {[["2+", "Live Projects"], ["7 Yrs", "Ubuntu/Linux"], ["47", "Counties"], ["100%", "Deployed"]].map(([v, l]) => (
                <div key={l} style={{ background: "#161B22", border: "1px solid #30363D", padding: 14, borderRadius: 10, textAlign: "center" }}>
                  <div style={{ fontSize: 22, fontWeight: 900, color: "#58A6FF" }}>{v}</div>
                  <div style={{ fontSize: 12, color: "#7D8590" }}>{l}</div>
                </div>
              ))}
            </div>
          </div>

          <h3 style={{ marginTop: 24 }}>📌 Pinned Projects</h3>
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 14 }}>
            <div style={{ background: "#0D1117", border: "1px solid #30363D", borderRadius: 12, padding: 20 }}>
              <div style={{ display: "flex", justifyContent: "space-between" }}><b style={{ color: "#58A6FF" }}>📁 nhif-pro</b><span style={{ fontSize: 12, border: "1px solid #30363D", padding: "2px 8px", borderRadius: 20 }}>Public</span></div>
              <p style={{ color: "#7D8590", fontSize: 13, lineHeight: 1.6 }}>NHIF Member Portal — Auth, verification, balance, dependants, top-up, hospitals, claims + Admin approve/reject. All 47 counties.</p>
              <div style={{ fontSize: 12, color: "#7D8590", marginBottom: 12 }}>🟢 TypeScript • Firebase • Next.js</div>
              <div style={{ fontSize: 12, color: "#7D8590", background: "#161B22", padding: 8, borderRadius: 6 }}>Demo Admin: admin@nhif.co.ke / Admin123</div>
              <div style={{ display: "flex", gap: 8, marginTop: 12 }}>
                <a href="https://nhif-pro-15r8.vercel.app/" target="_blank" style={{ background: "#238636", color: "white", padding: "8px 12px", borderRadius: 6, textDecoration: "none", fontSize: 13, fontWeight: 700, flex: 1, textAlign: "center" }}>Live Demo</a>
                <a href="https://github.com/fedinarnttech/nhif-pro" target="_blank" style={{ background: "#21262D", border: "1px solid #30363D", color: "white", padding: "8px 12px", borderRadius: 6, textDecoration: "none", fontSize: 13, flex: 1, textAlign: "center" }}>View Code</a>
              </div>
            </div>
            <div style={{ background: "#0D1117", border: "1px solid #30363D", borderRadius: 12, padding: 20 }}>
              <div style={{ display: "flex", justifyContent: "space-between" }}><b style={{ color: "#58A6FF" }}>📁 promptgrade-ai</b><span style={{ fontSize: 12, border: "1px solid #30363D", padding: "2px 8px", borderRadius: 20 }}>Public</span></div>
              <p style={{ color: "#7D8590", fontSize: 13, lineHeight: 1.6 }}>AI Evaluation Tool — Prompt + Response A vs B, rubric grading (Accuracy, Helpfulness, Clarity, Safety), auto score, winner, history.</p>
              <div style={{ fontSize: 12, color: "#7D8590", marginBottom: 12 }}>🟣 TypeScript • Next.js • AI Evaluation</div>
              <div style={{ fontSize: 12, color: "#7D8590", background: "#161B22", padding: 8, borderRadius: 6 }}>Try: Move sliders → Winner updates live</div>
              <div style={{ display: "flex", gap: 8, marginTop: 12 }}>
                <a href="https://promptgrade-ai.vercel.app/" target="_blank" style={{ background: "#238636", color: "white", padding: "8px 12px", borderRadius: 6, textDecoration: "none", fontSize: 13, fontWeight: 700, flex: 1, textAlign: "center" }}>Live Demo</a>
                <a href="https://github.com/fedinarnttech/promptgrade-ai" target="_blank" style={{ background: "#21262D", border: "1px solid #30363D", color: "white", padding: "8px 12px", borderRadius: 6, textDecoration: "none", fontSize: 13, flex: 1, textAlign: "center" }}>View Code</a>
              </div>
            </div>
          </div>

          <div style={{ background: "#161B22", border: "1px solid #30363D", borderRadius: 12, padding: 20, marginTop: 16, textAlign: "center" }}>
            <b>More coming soon:</b> <span style={{ color: "#7D8590" }}>Rust Rate-Limiter • SecureWeb Lab • Cloud IoT Dashboard</span>
          </div>
          <p style={{ textAlign: "center", color: "#484F58", fontSize: 12, marginTop: 24 }}>© 2026 Fedinant Okuku — Built with Next.js • Inspired by {"Git" + "Hub"} Profile</p>
        </div>
      </div>
    </main>
  );
}