// Credits Center — full page (充值 + 查看历史 + 数据概览)
function CreditsPage({ route, setRoute }) {
  const sub = route.tab || "overview";
  const setSub = (v) => setRoute({ ...route, tab: v });

  return (
    <div className="scroll-y" style={{ flex: 1, overflowY: "auto" }}>
      {/* Hero */}
      <div style={{ position: "relative", padding: "32px 40px 120px", background: "linear-gradient(135deg,#0b1020 0%, #2e1065 45%, #6d28d9 100%)", color: "#fff", overflow: "hidden" }}>
        <div style={{ position: "absolute", top: -60, left: "20%", width: 360, height: 360, borderRadius: "50%", background: "radial-gradient(circle, rgba(236,72,153,.35), transparent 65%)", filter: "blur(30px)" }}></div>
        <div style={{ position: "absolute", bottom: -100, right: "10%", width: 440, height: 440, borderRadius: "50%", background: "radial-gradient(circle, rgba(99,102,241,.45), transparent 65%)", filter: "blur(40px)" }}></div>
        <div style={{ position: "absolute", inset: 0, backgroundImage: "linear-gradient(rgba(255,255,255,.035) 1px,transparent 1px),linear-gradient(90deg,rgba(255,255,255,.035) 1px,transparent 1px)", backgroundSize: "48px 48px", maskImage: "radial-gradient(ellipse 60% 80% at 50% 30%, #000 30%, transparent 75%)", WebkitMaskImage: "radial-gradient(ellipse 60% 80% at 50% 30%, #000 30%, transparent 75%)" }}></div>

        <div style={{ position: "relative", maxWidth: 1180, margin: "0 auto" }}>
          <button onClick={() => setRoute({ page: "home" })} style={{ fontSize: 12, color: "rgba(255,255,255,.7)", display: "inline-flex", alignItems: "center", gap: 4, marginBottom: 14 }}>
            <I.ChevronLeft size={12} />返回首页
          </button>
          <div style={{ display: "flex", alignItems: "flex-start", gap: 8, marginBottom: 6 }}>
            <div style={{ fontSize: 11, letterSpacing: "0.18em", textTransform: "uppercase", color: "#e9d5ff", fontWeight: 600, display: "inline-flex", alignItems: "center", gap: 6, padding: "4px 10px", borderRadius: 999, background: "rgba(255,255,255,.08)", border: "1px solid rgba(255,255,255,.15)" }}>
              <I.Diamond size={10} />积分中心
            </div>
          </div>
          <div style={{ fontSize: 32, fontWeight: 700, letterSpacing: "-0.025em", marginBottom: 6 }}>你的 AI 能量库</div>
          <div style={{ fontSize: 13.5, color: "rgba(255,255,255,.72)", maxWidth: 560 }}>积分是 OpenClaw 所有 AI 能力的燃料 · 充值一次,横跨所有工作流通用 · 永不过期</div>

          <div style={{ marginTop: 30, display: "grid", gridTemplateColumns: "1.25fr 1fr 1fr 1fr", gap: 14 }}>
            <StatCard big label="当前余额" value="1,760" unit="积分" note="≈ 30 条短视频成片" accent color="#fff" />
            <StatCard label="本月已消耗" value="8,480" unit="积分" note="对比上月 +12.4%" />
            <StatCard label="累计充值" value="52,000" unit="积分" note="2025 年至今" />
            <StatCard label="会员等级" value="Premium" unit="" note="距 Elite 再充 ¥1,512" tag="升级" />
          </div>

          <div style={{ marginTop: 22, display: "flex", gap: 10 }}>
            <button onClick={() => setSub("recharge")} style={{ padding: "12px 22px", background: "#fff", color: "#6d28d9", borderRadius: 10, fontSize: 13.5, fontWeight: 600, display: "inline-flex", alignItems: "center", gap: 6, boxShadow: "0 10px 24px -10px rgba(255,255,255,.5)" }}>
              <I.Plus size={13} />立即充值
            </button>
            <button style={{ padding: "12px 18px", background: "rgba(255,255,255,.1)", border: "1px solid rgba(255,255,255,.22)", color: "#fff", borderRadius: 10, fontSize: 13.5, display: "inline-flex", alignItems: "center", gap: 6 }}>
              <I.Receipt size={13} />申请发票
            </button>
            <button style={{ padding: "12px 18px", background: "rgba(255,255,255,.1)", border: "1px solid rgba(255,255,255,.22)", color: "#fff", borderRadius: 10, fontSize: 13.5, display: "inline-flex", alignItems: "center", gap: 6 }}>
              <I.Sparkles size={13} />兑换码
            </button>
          </div>
        </div>
      </div>

      {/* Tabs + content */}
      <div style={{ maxWidth: 1180, margin: "-80px auto 40px", padding: "0 40px", position: "relative" }}>
        <div style={{ background: "#fff", border: "1px solid var(--line-1)", borderRadius: 16, overflow: "hidden", boxShadow: "0 20px 48px -24px rgba(17,22,45,.18)" }}>
          <div style={{ display: "flex", padding: "0 8px", borderBottom: "1px solid var(--line-1)", background: "var(--bg-2)" }}>
            {[
              { id: "overview", label: "数据概览", ic: <I.Chart size={13} /> },
              { id: "recharge", label: "充值套餐", ic: <I.Plus size={13} /> },
              { id: "history",  label: "消费记录", ic: <I.Receipt size={13} /> },
              { id: "rewards",  label: "积分商城", ic: <I.Sparkles size={13} /> },
            ].map((t) => {
              const active = sub === t.id;
              return (
                <button key={t.id} onClick={() => setSub(t.id)}
                  style={{ padding: "14px 18px", display: "inline-flex", alignItems: "center", gap: 6, fontSize: 13, fontWeight: active ? 600 : 500, color: active ? "#6d28d9" : "var(--fg-2)", position: "relative", borderBottom: "2px solid " + (active ? "#8b5cf6" : "transparent"), marginBottom: -1 }}>
                  {t.ic}{t.label}
                </button>
              );
            })}
          </div>
          <div style={{ padding: 28 }}>
            {sub === "overview" && <CreditsOverview setSub={setSub} />}
            {sub === "recharge" && <CreditsRecharge />}
            {sub === "history"  && <CreditsHistory />}
            {sub === "rewards"  && <CreditsRewards />}
          </div>
        </div>
      </div>
    </div>
  );
}

function StatCard({ label, value, unit, note, big, accent, color, tag }) {
  return (
    <div style={{ padding: big ? 18 : 16, borderRadius: 14, background: accent ? "linear-gradient(160deg, rgba(255,255,255,.22), rgba(255,255,255,.06))" : "rgba(255,255,255,.06)", border: "1px solid rgba(255,255,255,.12)", backdropFilter: "blur(8px)", position: "relative", overflow: "hidden" }}>
      {tag && <div style={{ position: "absolute", top: 10, right: 10, fontSize: 10, padding: "2px 7px", borderRadius: 999, background: "linear-gradient(135deg,#fbbf24,#ec4899)", color: "#fff", fontWeight: 600 }}>{tag}</div>}
      <div style={{ fontSize: 11, color: "rgba(255,255,255,.7)", letterSpacing: "0.04em", fontWeight: 500 }}>{label}</div>
      <div style={{ display: "flex", alignItems: "baseline", gap: 5, marginTop: 6 }}>
        <div style={{ fontSize: big ? 34 : 24, fontWeight: 700, letterSpacing: "-0.025em", color: color || "#fff", lineHeight: 1 }}>{value}</div>
        {unit && <div style={{ fontSize: 11, color: "rgba(255,255,255,.55)" }}>{unit}</div>}
      </div>
      {note && <div style={{ fontSize: 10.5, color: "rgba(255,255,255,.55)", marginTop: 8 }}>{note}</div>}
    </div>
  );
}

// ——— Overview ———
function CreditsOverview({ setSub }) {
  // 30-day consumption
  const data = [120, 80, 200, 240, 180, 310, 150, 220, 280, 190, 340, 410, 200, 280, 340, 390, 240, 180, 460, 380, 220, 140, 300, 520, 370, 260, 490, 340, 380, 265];
  const max = Math.max(...data);
  const total = data.reduce((a,b) => a+b, 0);
  const avg = Math.round(total / data.length);

  // By category
  const byCat = [
    { label: "AI 视频生成", pct: 38, credits: 3222, color: "#8b5cf6", ic: <I.Film size={12} /> },
    { label: "真人口播", pct: 22, credits: 1866, color: "#ec4899", ic: <I.Mic size={12} /> },
    { label: "混剪成片", pct: 18, credits: 1527, color: "#2f6feb", ic: <I.Layers size={12} /> },
    { label: "AI 生图", pct: 12, credits: 1018, color: "#10b981", ic: <I.Image size={12} /> },
    { label: "文案 AI", pct: 7, credits: 593,   color: "#f59e0b", ic: <I.Doc size={12} /> },
    { label: "其他", pct: 3, credits: 254,   color: "#64748b", ic: <I.Sparkles size={12} /> },
  ];

  return (
    <div style={{ display: "grid", gridTemplateColumns: "1.55fr 1fr", gap: 22 }}>
      {/* Usage chart */}
      <div>
        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 14 }}>
          <div>
            <div style={{ fontSize: 14, fontWeight: 600 }}>近 30 天积分消耗</div>
            <div style={{ fontSize: 11.5, color: "var(--fg-3)", marginTop: 2 }}>共消耗 <b style={{ color: "var(--fg-0)" }}>{total.toLocaleString()}</b> · 日均 {avg.toLocaleString()}</div>
          </div>
          <div style={{ display: "flex", gap: 4, padding: 3, background: "var(--bg-2)", borderRadius: 8 }}>
            {["7天","30天","90天"].map((t, i) => (
              <button key={t} style={{ padding: "5px 12px", borderRadius: 6, background: i === 1 ? "#fff" : "transparent", fontSize: 11.5, color: i === 1 ? "var(--fg-0)" : "var(--fg-2)", fontWeight: i === 1 ? 600 : 500, boxShadow: i === 1 ? "0 1px 3px rgba(0,0,0,.06)" : "none" }}>{t}</button>
            ))}
          </div>
        </div>
        <div style={{ padding: 16, background: "var(--bg-2)", borderRadius: 12, height: 240, display: "flex", alignItems: "flex-end", gap: 3 }}>
          {data.map((v, i) => {
            const h = (v / max) * 100;
            return (
              <div key={i} style={{ flex: 1, display: "flex", flexDirection: "column", justifyContent: "flex-end", alignItems: "center", gap: 5, height: "100%", position: "relative" }}>
                <div style={{ width: "100%", height: `${h}%`, background: "linear-gradient(180deg,#a78bfa,#6d28d9)", borderRadius: "3px 3px 0 0", minHeight: 3, transition: "all .3s" }}
                  onMouseEnter={(e) => { e.currentTarget.style.background = "linear-gradient(180deg,#ec4899,#8b5cf6)"; }}
                  onMouseLeave={(e) => { e.currentTarget.style.background = "linear-gradient(180deg,#a78bfa,#6d28d9)"; }}
                ></div>
                {i % 5 === 0 && <div style={{ fontSize: 9, color: "var(--fg-3)", position: "absolute", bottom: -14 }}>{30 - i}d</div>}
              </div>
            );
          })}
        </div>
        <div style={{ marginTop: 24 }}>
          <div style={{ fontSize: 14, fontWeight: 600, marginBottom: 12 }}>按能力分布</div>
          <div style={{ display: "flex", height: 10, borderRadius: 999, overflow: "hidden", background: "var(--bg-2)", marginBottom: 14 }}>
            {byCat.map((c, i) => (
              <div key={i} style={{ width: `${c.pct}%`, background: c.color, transition: "all .2s" }} title={`${c.label} ${c.pct}%`}></div>
            ))}
          </div>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(2, 1fr)", gap: 8 }}>
            {byCat.map((c, i) => (
              <div key={i} style={{ display: "flex", alignItems: "center", gap: 8, padding: "8px 10px", borderRadius: 8, background: "var(--bg-2)" }}>
                <div style={{ width: 24, height: 24, borderRadius: 6, background: c.color + "22", color: c.color, display: "flex", alignItems: "center", justifyContent: "center" }}>{c.ic}</div>
                <div style={{ flex: 1, minWidth: 0 }}>
                  <div style={{ fontSize: 12, color: "var(--fg-1)" }}>{c.label}</div>
                  <div style={{ fontSize: 10.5, color: "var(--fg-3)" }}>{c.credits.toLocaleString()} 积分</div>
                </div>
                <div style={{ fontSize: 12.5, fontWeight: 600, color: c.color }}>{c.pct}%</div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Right rail */}
      <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
        <div style={{ padding: 18, background: "linear-gradient(135deg, rgba(139,92,246,.08), rgba(236,72,153,.06))", border: "1px solid rgba(139,92,246,.2)", borderRadius: 14 }}>
          <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 10 }}>
            <div style={{ width: 34, height: 34, borderRadius: 10, background: "linear-gradient(135deg,#8b5cf6,#ec4899)", display: "flex", alignItems: "center", justifyContent: "center", color: "#fff" }}><I.Lightbulb size={16} /></div>
            <div>
              <div style={{ fontSize: 13, fontWeight: 600 }}>本月智能建议</div>
              <div style={{ fontSize: 10.5, color: "var(--fg-3)" }}>基于你的使用习惯</div>
            </div>
          </div>
          <div style={{ fontSize: 12.5, color: "var(--fg-1)", lineHeight: 1.7 }}>
            按当前消耗节奏,预计 <b style={{ color: "#6d28d9" }}>12 天后</b>将用完本月额度。<br/>
            充值 <b style={{ color: "#6d28d9" }}>标准包(¥468)</b> 可覆盖当月剩余使用,单位成本节省约 15%。
          </div>
          <button onClick={() => setSub("recharge")} style={{ marginTop: 12, width: "100%", padding: "9px 12px", background: "linear-gradient(135deg,#8b5cf6,#ec4899)", color: "#fff", borderRadius: 9, fontSize: 12.5, fontWeight: 600 }}>立即充值</button>
        </div>

        <div style={{ padding: 18, background: "#fff", border: "1px solid var(--line-1)", borderRadius: 14 }}>
          <div style={{ fontSize: 13, fontWeight: 600, marginBottom: 12 }}>积分省钱技巧</div>
          {[
            { t: "充值更多单价更低", d: "企业包单积分低至 ¥0.059", ic: <I.Diamond size={13} />, c: "#8b5cf6" },
            { t: "开启自动续充", d: "享受额外 5% 充值赠送", ic: <I.Refresh size={13} />, c: "#10b981" },
            { t: "每日签到", d: "连续 7 天赠送 500 积分", ic: <I.Check size={13} />, c: "#f59e0b" },
          ].map((tip, i) => (
            <div key={i} style={{ display: "flex", gap: 10, padding: "8px 0", borderTop: i > 0 ? "1px solid var(--line-1)" : 0 }}>
              <div style={{ width: 26, height: 26, borderRadius: 7, background: tip.c + "18", color: tip.c, display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>{tip.ic}</div>
              <div style={{ flex: 1 }}>
                <div style={{ fontSize: 12.5, color: "var(--fg-1)", fontWeight: 500 }}>{tip.t}</div>
                <div style={{ fontSize: 11, color: "var(--fg-3)", marginTop: 1 }}>{tip.d}</div>
              </div>
            </div>
          ))}
        </div>

        <div style={{ padding: 16, background: "linear-gradient(135deg,#0b1020,#2e1065)", color: "#fff", borderRadius: 14, position: "relative", overflow: "hidden" }}>
          <div style={{ position: "absolute", top: -40, right: -40, width: 140, height: 140, borderRadius: "50%", background: "radial-gradient(circle, rgba(251,191,36,.4), transparent 70%)", filter: "blur(12px)" }}></div>
          <div style={{ position: "relative" }}>
            <div style={{ fontSize: 11, letterSpacing: "0.1em", textTransform: "uppercase", color: "#fde047", fontWeight: 600 }}>✨ ELITE 会员专享</div>
            <div style={{ fontSize: 15, fontWeight: 600, marginTop: 6 }}>升级获得 2 万积分 + 专属客服</div>
            <div style={{ fontSize: 11.5, color: "rgba(255,255,255,.65)", marginTop: 4, lineHeight: 1.55 }}>含优先生成通道、月度 5000 积分补贴、企业 SLA 保障</div>
            <button style={{ marginTop: 10, padding: "7px 14px", background: "rgba(255,255,255,.15)", border: "1px solid rgba(255,255,255,.3)", color: "#fff", borderRadius: 8, fontSize: 12 }}>查看详情 →</button>
          </div>
        </div>
      </div>
    </div>
  );
}

// ——— Recharge ———
function CreditsRecharge() {
  const [selected, setSelected] = useState("l");
  const [pay, setPay] = useState("wechat");
  const [auto, setAuto] = useState(false);
  const [code, setCode] = useState("");
  const [custom, setCustom] = useState("");
  const toast = useToast();

  const packs = [
    { id: "xs",  credits: 500,   price: 49,    extra: 0,    tag: null },
    { id: "s",   credits: 1000,  price: 99,    extra: 0,    tag: null },
    { id: "m",   credits: 5000,  price: 468,   extra: 500,  tag: "推荐", hot: true },
    { id: "l",   credits: 12000, price: 999,   extra: 2000, tag: "省 22%" },
    { id: "xl",  credits: 30000, price: 2288,  extra: 6000, tag: "省 28%" },
    { id: "ent", credits: 100000,price: 6888,  extra: 25000,tag: "企业专属" },
  ];
  const p = packs.find((x) => x.id === selected);
  const total = p ? p.credits + p.extra : Number(custom) || 0;
  const price = p ? p.price : Math.round((Number(custom) || 0) * 0.1);

  return (
    <div style={{ display: "grid", gridTemplateColumns: "1fr 320px", gap: 24 }}>
      <div>
        <div style={{ fontSize: 13, fontWeight: 600, marginBottom: 10, display: "flex", alignItems: "center", justifyContent: "space-between" }}>
          <span>选择充值套餐</span>
          <span style={{ fontSize: 11, color: "var(--fg-3)", fontWeight: 400 }}>💎 1 元 ≈ 10 积分 · 充得越多单价越低</span>
        </div>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 10 }}>
          {packs.map((pk) => {
            const active = selected === pk.id;
            return (
              <button key={pk.id} onClick={() => { setSelected(pk.id); setCustom(""); }}
                style={{
                  position: "relative", textAlign: "left", padding: 16,
                  background: active ? "linear-gradient(180deg, rgba(139,92,246,.08), #fff)" : "#fff",
                  border: "1.5px solid " + (active ? "#8b5cf6" : "var(--line-1)"),
                  borderRadius: 14,
                  boxShadow: active ? "0 10px 28px -12px rgba(139,92,246,.5)" : "none",
                  transform: active ? "translateY(-2px)" : "none",
                  transition: "all .2s",
                }}
              >
                {pk.tag && <div style={{ position: "absolute", top: -9, right: 14, padding: "3px 10px", background: pk.hot ? "linear-gradient(135deg,#ec4899,#8b5cf6)" : "#1a1040", color: "#fff", fontSize: 10, fontWeight: 600, borderRadius: 999, letterSpacing: "0.03em" }}>{pk.tag}</div>}
                <div style={{ display: "flex", alignItems: "baseline", gap: 4 }}>
                  <div style={{ fontSize: 24, fontWeight: 700, letterSpacing: "-0.025em" }}>{pk.credits.toLocaleString()}</div>
                  <div style={{ fontSize: 11, color: "var(--fg-3)" }}>积分</div>
                </div>
                {pk.extra > 0 && <div style={{ fontSize: 11, color: "#ec4899", fontWeight: 600, marginTop: 3, display: "inline-flex", alignItems: "center", gap: 3 }}>🎁 额外赠 {pk.extra.toLocaleString()}</div>}
                <div style={{ display: "flex", alignItems: "baseline", gap: 5, marginTop: 12 }}>
                  <div style={{ fontSize: 18, fontWeight: 700, color: active ? "#6d28d9" : "var(--fg-0)" }}>¥{pk.price}</div>
                  <div style={{ fontSize: 10.5, color: "var(--fg-3)" }}>≈ ¥{(pk.price / (pk.credits + pk.extra)).toFixed(3)}/积分</div>
                </div>
                {active && <div style={{ position: "absolute", top: 12, right: 12, width: 20, height: 20, borderRadius: 999, background: "#8b5cf6", display: "flex", alignItems: "center", justifyContent: "center", color: "#fff" }}><I.Check size={12} stroke={3} /></div>}
              </button>
            );
          })}
        </div>

        {/* Custom amount */}
        <div style={{ marginTop: 14, padding: 14, background: "var(--bg-2)", borderRadius: 12, border: "1px dashed var(--line-2)" }}>
          <div style={{ fontSize: 12, color: "var(--fg-1)", fontWeight: 500, marginBottom: 6 }}>自定义金额</div>
          <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
            <div style={{ flex: 1, display: "flex", alignItems: "center", gap: 4, padding: "8px 12px", background: "#fff", border: "1px solid var(--line-1)", borderRadius: 8 }}>
              <span style={{ fontSize: 13, color: "var(--fg-2)" }}>¥</span>
              <input value={custom} onChange={(e) => { setCustom(e.target.value.replace(/\D/g, "")); setSelected(""); }} placeholder="最低 10 元"
                style={{ flex: 1, background: "transparent", border: 0, fontSize: 14, color: "var(--fg-0)" }}/>
              <span style={{ fontSize: 11, color: "var(--fg-3)" }}>= {((Number(custom) || 0) * 10).toLocaleString()} 积分</span>
            </div>
          </div>
        </div>

        {/* Payment */}
        <div style={{ marginTop: 20, fontSize: 13, fontWeight: 600, marginBottom: 10 }}>支付方式</div>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: 10 }}>
          {[
            { id: "wechat", label: "微信支付", c: "#10b981", emoji: "💚" },
            { id: "alipay", label: "支付宝",   c: "#0ea5e9", emoji: "💙" },
            { id: "card",   label: "信用卡",   c: "#6366f1", emoji: "💳" },
            { id: "invoice",label: "对公转账", c: "#64748b", emoji: "🏦" },
          ].map((m) => {
            const on = pay === m.id;
            return (
              <button key={m.id} onClick={() => setPay(m.id)}
                style={{ padding: "11px 12px", borderRadius: 10, border: "1.5px solid " + (on ? m.c : "var(--line-1)"), background: on ? m.c + "0d" : "#fff", fontSize: 12.5, color: on ? m.c : "var(--fg-1)", fontWeight: on ? 600 : 500, display: "inline-flex", alignItems: "center", justifyContent: "center", gap: 6 }}>
                <span>{m.emoji}</span>{m.label}
              </button>
            );
          })}
        </div>

        {/* Coupon + auto recharge */}
        <div style={{ marginTop: 16, padding: "10px 12px", background: "var(--bg-2)", border: "1px solid var(--line-1)", borderRadius: 10, display: "flex", alignItems: "center", gap: 8 }}>
          <I.Sparkles size={14} style={{ color: "#8b5cf6" }} />
          <input value={code} onChange={(e) => setCode(e.target.value.toUpperCase())} placeholder="输入兑换码 / 优惠券"
            style={{ flex: 1, background: "transparent", border: 0, fontSize: 12.5, color: "var(--fg-0)", letterSpacing: code ? "0.08em" : 0 }}/>
          <button style={{ padding: "5px 14px", borderRadius: 7, background: code ? "var(--a-grad)" : "var(--bg-3)", color: code ? "#fff" : "var(--fg-3)", fontSize: 11.5, fontWeight: 500 }}>验证</button>
        </div>
        <label style={{ marginTop: 12, display: "flex", alignItems: "center", gap: 8, fontSize: 12.5, color: "var(--fg-2)", cursor: "pointer", padding: "10px 12px", background: auto ? "rgba(16,185,129,.08)" : "transparent", border: "1px solid " + (auto ? "rgba(16,185,129,.25)" : "var(--line-1)"), borderRadius: 10 }}>
          <input type="checkbox" checked={auto} onChange={(e) => setAuto(e.target.checked)} style={{ accentColor: "#10b981" }}/>
          <span style={{ flex: 1 }}>余额低于 200 时自动续充(可随时取消)</span>
          <span style={{ fontSize: 10.5, color: "#10b981", fontWeight: 600, padding: "2px 7px", borderRadius: 999, background: "rgba(16,185,129,.12)" }}>额外赠 5%</span>
        </label>
      </div>

      {/* Sticky summary */}
      <div>
        <div style={{ background: "linear-gradient(180deg, rgba(139,92,246,.06), var(--bg-1))", border: "1px solid var(--line-1)", borderRadius: 16, padding: 20, position: "sticky", top: 20 }}>
          <div style={{ fontSize: 11.5, color: "var(--fg-3)", textTransform: "uppercase", letterSpacing: "0.1em", fontWeight: 600, marginBottom: 14 }}>订单明细</div>
          <div style={{ display: "flex", justifyContent: "space-between", fontSize: 12.5, padding: "7px 0" }}>
            <span style={{ color: "var(--fg-2)" }}>积分套餐</span><span style={{ color: "var(--fg-0)" }}>{p ? p.credits.toLocaleString() : (Number(custom) ? (Number(custom) * 10).toLocaleString() : "—")}</span>
          </div>
          {p && p.extra > 0 && (
            <div style={{ display: "flex", justifyContent: "space-between", fontSize: 12.5, padding: "7px 0" }}>
              <span style={{ color: "var(--fg-2)" }}>🎁 赠送积分</span><span style={{ color: "#ec4899", fontWeight: 600 }}>+{p.extra.toLocaleString()}</span>
            </div>
          )}
          {auto && (
            <div style={{ display: "flex", justifyContent: "space-between", fontSize: 12.5, padding: "7px 0" }}>
              <span style={{ color: "var(--fg-2)" }}>自动续充奖励</span><span style={{ color: "#10b981", fontWeight: 600 }}>+{Math.round(total * 0.05).toLocaleString()}</span>
            </div>
          )}
          {code && (
            <div style={{ display: "flex", justifyContent: "space-between", fontSize: 12.5, padding: "7px 0" }}>
              <span style={{ color: "var(--fg-2)" }}>优惠码 {code}</span><span style={{ color: "#f59e0b", fontWeight: 600 }}>- ¥{Math.round(price * 0.1)}</span>
            </div>
          )}
          <div style={{ display: "flex", justifyContent: "space-between", fontSize: 12.5, padding: "10px 0 0", borderTop: "1px dashed var(--line-1)", marginTop: 6 }}>
            <span style={{ color: "var(--fg-1)", fontWeight: 600 }}>共计获得</span>
            <span style={{ color: "#6d28d9", fontWeight: 700, fontSize: 15 }}>{(total + (auto ? Math.round(total * 0.05) : 0)).toLocaleString()} 积分</span>
          </div>
          <div style={{ margin: "16px 0", padding: "14px 0", borderTop: "1px solid var(--line-1)", borderBottom: "1px solid var(--line-1)", display: "flex", alignItems: "baseline", justifyContent: "space-between" }}>
            <span style={{ fontSize: 12.5, color: "var(--fg-2)" }}>应付金额</span>
            <div style={{ display: "flex", alignItems: "baseline", gap: 2 }}>
              <span style={{ fontSize: 13, fontWeight: 600 }}>¥</span>
              <span style={{ fontSize: 34, fontWeight: 700, letterSpacing: "-0.025em", lineHeight: 1 }}>{code ? price - Math.round(price * 0.1) : price}</span>
            </div>
          </div>
          <button onClick={() => toast({ msg: `已跳转${pay === "wechat" ? "微信" : pay === "alipay" ? "支付宝" : "支付"},¥${price} / ${total}积分`, kind: "success" })} style={{ width: "100%", padding: "13px 16px", background: "linear-gradient(135deg,#8b5cf6,#ec4899)", color: "#fff", borderRadius: 10, fontSize: 14, fontWeight: 600, display: "inline-flex", alignItems: "center", justifyContent: "center", gap: 6, boxShadow: "0 10px 24px -10px rgba(139,92,246,.6)" }}>
            <I.Lock size={13} />确认支付
          </button>
          <div style={{ fontSize: 10.5, color: "var(--fg-3)", textAlign: "center", marginTop: 12, lineHeight: 1.6 }}>
            充值即视为同意《充值服务协议》<br/>积分永久有效 · 支持企业发票
          </div>
          <div style={{ marginTop: 14, padding: 10, background: "var(--bg-2)", borderRadius: 8, display: "flex", alignItems: "center", gap: 8, fontSize: 11, color: "var(--fg-2)" }}>
            <I.Lock size={11} style={{ color: "#10b981" }} />
            <span>支付由微信官方处理 · 全程加密</span>
          </div>
        </div>
      </div>
    </div>
  );
}

// ——— History ———
function CreditsHistory() {
  const [filter, setFilter] = useState("all");
  const [q, setQ] = useState("");
  const allItems = [
    { id: 1, type: "spend", desc: "AI 视频生成 · 10秒 · 横屏 16:9", credits: -120, time: "2026-04-25 14:22", cat: "video", status: "success" },
    { id: 2, type: "spend", desc: "真人口播 · 45秒 · 粤语", credits: -85, time: "2026-04-25 11:08", cat: "speech", status: "success" },
    { id: 3, type: "recharge", desc: "套餐充值 · 标准包", credits: +5500, time: "2026-04-24 19:30", cat: "recharge", status: "success", order: "OC20260424193001" },
    { id: 4, type: "spend", desc: "AI 生图 · 小红书封面 × 4", credits: -32, time: "2026-04-24 16:45", cat: "image", status: "success" },
    { id: 5, type: "spend", desc: "混剪工厂 · 60秒 成片", credits: -160, time: "2026-04-24 10:02", cat: "mix", status: "success" },
    { id: 6, type: "spend", desc: "文案 AI · 小红书 × 3", credits: -15, time: "2026-04-23 22:18", cat: "text", status: "success" },
    { id: 7, type: "refund", desc: "生成失败退款 · AI 视频", credits: +120, time: "2026-04-23 15:11", cat: "refund", status: "success" },
    { id: 8, type: "spend", desc: "超级IP · 口播 30s × 2", credits: -220, time: "2026-04-23 09:44", cat: "ip", status: "success" },
    { id: 9, type: "reward", desc: "连续签到 7 天奖励", credits: +500, time: "2026-04-22 00:12", cat: "reward", status: "success" },
    { id: 10, type: "spend", desc: "全球AI助手 · Claude 4.5 长对话", credits: -48, time: "2026-04-21 20:05", cat: "chat", status: "success" },
    { id: 11, type: "spend", desc: "AI 视频生成 · 15秒 · 竖屏", credits: -180, time: "2026-04-21 14:18", cat: "video", status: "success" },
    { id: 12, type: "recharge", desc: "套餐充值 · 轻量包", credits: +1000, time: "2026-04-20 10:02", cat: "recharge", status: "success", order: "OC20260420100209" },
  ];

  const filters = [
    { id: "all",      label: "全部", n: allItems.length },
    { id: "spend",    label: "消费", n: allItems.filter((x) => x.type === "spend").length },
    { id: "recharge", label: "充值", n: allItems.filter((x) => x.type === "recharge").length },
    { id: "reward",   label: "奖励", n: allItems.filter((x) => x.type === "reward" || x.type === "refund").length },
  ];
  const items = allItems.filter((x) => {
    if (filter === "spend" && x.type !== "spend") return false;
    if (filter === "recharge" && x.type !== "recharge") return false;
    if (filter === "reward" && !(x.type === "reward" || x.type === "refund")) return false;
    if (q && !x.desc.includes(q)) return false;
    return true;
  });

  const typeMap = {
    spend:    { label: "消费", c: "#fb7185", bg: "rgba(251,113,133,.1)", ic: <I.Sparkles size={13} /> },
    recharge: { label: "充值", c: "#10b981", bg: "rgba(16,185,129,.12)", ic: <I.Plus size={13} /> },
    refund:   { label: "退款", c: "#0ea5e9", bg: "rgba(14,165,233,.12)", ic: <I.Refresh size={13} /> },
    reward:   { label: "奖励", c: "#f59e0b", bg: "rgba(245,158,11,.12)", ic: <I.Diamond size={13} /> },
  };

  return (
    <div>
      {/* Summary row */}
      <div style={{ display: "grid", gridTemplateColumns: "repeat(4,1fr)", gap: 12, marginBottom: 20 }}>
        {[
          { label: "本月消费", value: "8,480", color: "#fb7185" },
          { label: "本月充值", value: "6,500", color: "#10b981" },
          { label: "本月奖励", value: "620",   color: "#f59e0b" },
          { label: "净变化",   value: "-1,360",color: "#8b5cf6" },
        ].map((s, i) => (
          <div key={i} style={{ padding: 14, background: "var(--bg-2)", borderRadius: 12 }}>
            <div style={{ fontSize: 11, color: "var(--fg-3)" }}>{s.label}</div>
            <div style={{ fontSize: 22, fontWeight: 700, letterSpacing: "-0.02em", color: s.color, marginTop: 4 }}>{s.value}</div>
          </div>
        ))}
      </div>

      {/* Filter bar */}
      <div style={{ display: "flex", alignItems: "center", gap: 12, marginBottom: 14 }}>
        <div style={{ display: "flex", gap: 4, padding: 3, background: "var(--bg-2)", borderRadius: 8 }}>
          {filters.map((f) => {
            const active = filter === f.id;
            return (
              <button key={f.id} onClick={() => setFilter(f.id)}
                style={{ padding: "6px 14px", borderRadius: 6, background: active ? "#fff" : "transparent", fontSize: 12.5, color: active ? "var(--fg-0)" : "var(--fg-2)", fontWeight: active ? 600 : 500, boxShadow: active ? "0 1px 3px rgba(0,0,0,.06)" : "none", display: "inline-flex", alignItems: "center", gap: 5 }}>
                {f.label}<span style={{ fontSize: 10.5, color: "var(--fg-3)" }}>{f.n}</span>
              </button>
            );
          })}
        </div>
        <div style={{ flex: 1, display: "flex", alignItems: "center", gap: 6, padding: "6px 12px", background: "var(--bg-2)", border: "1px solid var(--line-1)", borderRadius: 8 }}>
          <I.Search size={13} style={{ color: "var(--fg-3)" }} />
          <input value={q} onChange={(e) => setQ(e.target.value)} placeholder="搜索记录描述"
            style={{ flex: 1, background: "transparent", border: 0, fontSize: 12.5, color: "var(--fg-0)" }}/>
        </div>
        <button style={{ padding: "7px 12px", background: "#fff", border: "1px solid var(--line-1)", borderRadius: 8, fontSize: 12.5, color: "var(--fg-1)", display: "inline-flex", alignItems: "center", gap: 5 }}>
          <I.Calendar size={12} />时间范围
        </button>
        <button style={{ padding: "7px 12px", background: "#fff", border: "1px solid var(--line-1)", borderRadius: 8, fontSize: 12.5, color: "var(--fg-1)", display: "inline-flex", alignItems: "center", gap: 5 }}>
          <I.Download size={12} />导出
        </button>
      </div>

      {/* Table */}
      <div style={{ border: "1px solid var(--line-1)", borderRadius: 12, overflow: "hidden" }}>
        <div style={{ display: "grid", gridTemplateColumns: "60px 1fr 120px 180px 140px 80px", padding: "10px 16px", background: "var(--bg-2)", fontSize: 11, color: "var(--fg-3)", fontWeight: 600, letterSpacing: "0.03em" }}>
          <div>类型</div><div>描述</div><div>类别</div><div>时间</div><div style={{ textAlign: "right" }}>积分变动</div><div style={{ textAlign: "right" }}>操作</div>
        </div>
        {items.map((it, i) => {
          const t = typeMap[it.type];
          return (
            <div key={it.id} style={{ display: "grid", gridTemplateColumns: "60px 1fr 120px 180px 140px 80px", padding: "14px 16px", borderTop: "1px solid var(--line-1)", fontSize: 12.5, alignItems: "center", background: "#fff", transition: "background .15s" }}
              onMouseEnter={(e) => { e.currentTarget.style.background = "var(--bg-2)"; }}
              onMouseLeave={(e) => { e.currentTarget.style.background = "#fff"; }}
            >
              <div>
                <span style={{ display: "inline-flex", alignItems: "center", gap: 4, padding: "3px 8px", borderRadius: 999, background: t.bg, color: t.c, fontSize: 11, fontWeight: 600 }}>{t.ic}{t.label}</span>
              </div>
              <div>
                <div style={{ color: "var(--fg-0)" }}>{it.desc}</div>
                {it.order && <div style={{ fontSize: 10.5, color: "var(--fg-3)", marginTop: 2, fontFamily: "SF Mono, Menlo, monospace" }}>订单号 {it.order}</div>}
              </div>
              <div style={{ color: "var(--fg-2)" }}>{it.cat}</div>
              <div style={{ color: "var(--fg-2)", fontFamily: "SF Mono, Menlo, monospace", fontSize: 11.5 }}>{it.time}</div>
              <div style={{ textAlign: "right", fontWeight: 700, fontSize: 13.5, color: it.credits > 0 ? "#10b981" : "var(--fg-0)" }}>{it.credits > 0 ? "+" : ""}{it.credits.toLocaleString()}</div>
              <div style={{ textAlign: "right" }}>
                <button style={{ fontSize: 11.5, color: "#8b5cf6", fontWeight: 500 }}>详情</button>
              </div>
            </div>
          );
        })}
        {items.length === 0 && (
          <div style={{ padding: 40, textAlign: "center", color: "var(--fg-3)", fontSize: 13 }}>没有匹配的记录</div>
        )}
      </div>

      {/* Pagination */}
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginTop: 16 }}>
        <div style={{ fontSize: 11.5, color: "var(--fg-3)" }}>共 {items.length} 条记录 · 按时间倒序</div>
        <div style={{ display: "flex", alignItems: "center", gap: 4 }}>
          <button style={{ padding: "6px 10px", border: "1px solid var(--line-1)", background: "#fff", borderRadius: 6, fontSize: 12, color: "var(--fg-3)" }}><I.ChevronLeft size={12} /></button>
          {[1,2,3,"...",12].map((n, i) => (
            <button key={i} style={{ minWidth: 28, padding: "6px 10px", border: "1px solid " + (n === 1 ? "#8b5cf6" : "var(--line-1)"), background: n === 1 ? "#8b5cf6" : "#fff", color: n === 1 ? "#fff" : "var(--fg-1)", borderRadius: 6, fontSize: 12, fontWeight: n === 1 ? 600 : 500 }}>{n}</button>
          ))}
          <button style={{ padding: "6px 10px", border: "1px solid var(--line-1)", background: "#fff", borderRadius: 6, fontSize: 12, color: "var(--fg-1)" }}><I.ArrowRight size={12} /></button>
        </div>
      </div>
    </div>
  );
}

// ——— Rewards / 积分商城 ———
function CreditsRewards() {
  const rewards = [
    { t: "月度会员 × 30天", p: 3000, d: "享受专属会员权益", c: "#8b5cf6", ic: "🎖️" },
    { t: "优先生成通道", p: 500, d: "一次,跳过排队", c: "#ec4899", ic: "⚡" },
    { t: "AI 视频 额外 10 次", p: 800, d: "高级模型生成券", c: "#2f6feb", ic: "🎬" },
    { t: "专属音色定制", p: 5000, d: "克隆你的声音", c: "#10b981", ic: "🎤" },
    { t: "品牌水印去除 × 30 天", p: 1200, d: "成片纯净输出", c: "#f59e0b", ic: "✨" },
    { t: "OpenClaw 联名周边", p: 2000, d: "T 恤 / 帆布包二选一", c: "#f43f5e", ic: "🎁" },
  ];
  return (
    <div>
      <div style={{ padding: 20, background: "linear-gradient(135deg, rgba(139,92,246,.08), rgba(236,72,153,.06))", border: "1px solid rgba(139,92,246,.2)", borderRadius: 14, marginBottom: 20, display: "flex", alignItems: "center", gap: 14 }}>
        <div style={{ width: 44, height: 44, borderRadius: 12, background: "linear-gradient(135deg,#8b5cf6,#ec4899)", color: "#fff", display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}><I.Sparkles size={20} /></div>
        <div style={{ flex: 1 }}>
          <div style={{ fontSize: 14, fontWeight: 600 }}>积分还能这样用</div>
          <div style={{ fontSize: 12, color: "var(--fg-2)", marginTop: 3 }}>除了生成内容,积分还可以兑换会员、道具、周边</div>
        </div>
        <div style={{ padding: "7px 12px", borderRadius: 8, background: "#fff", border: "1px solid rgba(139,92,246,.3)", fontSize: 12, color: "#6d28d9", fontWeight: 600, display: "inline-flex", alignItems: "center", gap: 4 }}>
          <I.Diamond size={11} />可用 1,760
        </div>
      </div>

      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(240px, 1fr))", gap: 14 }}>
        {rewards.map((r, i) => (
          <div key={i} style={{ padding: 18, background: "#fff", border: "1px solid var(--line-1)", borderRadius: 14 }}>
            <div style={{ width: 46, height: 46, borderRadius: 12, background: r.c + "18", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 22, marginBottom: 10 }}>{r.ic}</div>
            <div style={{ fontSize: 13.5, fontWeight: 600 }}>{r.t}</div>
            <div style={{ fontSize: 11.5, color: "var(--fg-3)", marginTop: 3, minHeight: 16 }}>{r.d}</div>
            <div style={{ marginTop: 12, display: "flex", alignItems: "center", justifyContent: "space-between" }}>
              <div style={{ display: "inline-flex", alignItems: "center", gap: 3, fontSize: 14, fontWeight: 700, color: r.c }}><I.Diamond size={12} />{r.p.toLocaleString()}</div>
              <button style={{ padding: "6px 12px", background: r.c, color: "#fff", borderRadius: 7, fontSize: 12, fontWeight: 500 }}>立即兑换</button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

window.CreditsPage = CreditsPage;
