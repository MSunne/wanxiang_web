// Profile, Notifications popover, Credits popover, Publish flow modal
function ProfilePage({ route, setRoute }) {
  const sub = route.tab || "account";
  const setSub = (v) => setRoute({ ...route, tab: v });
  const tabs = [
    { id: "account", label: "账户信息", icon: <I.User size={14} /> },
    { id: "password", label: "修改密码", icon: <I.Lock size={14} /> },
    { id: "billing", label: "消费记录", icon: <I.Receipt size={14} /> },
    { id: "recharge", label: "充值记录", icon: <I.Diamond size={14} /> },
    { id: "plan", label: "我的套餐", icon: <I.Crown size={14} /> },
  ];
  return (
    <div style={{ padding: "24px 36px 40px", maxWidth: 1100, margin: "0 auto", width: "100%" }}>
      <div style={{ fontSize: 22, fontWeight: 600, letterSpacing: "-0.025em", marginBottom: 18 }}>个人中心</div>
      <div style={{ display: "grid", gridTemplateColumns: "220px 1fr", gap: 24, alignItems: "flex-start" }}>
        <div style={{ display: "flex", flexDirection: "column", gap: 2 }}>
          <div style={{ padding: 16, background: "var(--bg-1)", border: "1px solid var(--line-1)", borderRadius: 12, marginBottom: 12, textAlign: "center" }}>
            <div style={{ width: 56, height: 56, borderRadius: 999, background: "var(--a-grad)", margin: "0 auto 10px", display: "flex", alignItems: "center", justifyContent: "center", color: "#fff", fontWeight: 600 }}>K</div>
            <div style={{ fontSize: 14, fontWeight: 600 }}>KevinWang</div>
            <div style={{ fontSize: 11, color: "var(--fg-3)", marginTop: 2 }}>企业版 · Premium</div>
          </div>
          {tabs.map((t) => {
            const active = sub === t.id;
            return (
              <button key={t.id} onClick={() => setSub(t.id)} style={{ display: "flex", alignItems: "center", gap: 9, padding: "10px 12px", borderRadius: 8, fontSize: 13, color: active ? "var(--fg-0)" : "var(--fg-2)", background: active ? "var(--bg-3)" : "transparent", textAlign: "left" }}>
                <span style={{ color: active ? "#a78bfa" : "inherit" }}>{t.icon}</span>{t.label}
              </button>
            );
          })}
        </div>
        <div>{sub === "account" && <AccountInfo />}{sub === "password" && <PasswordChange />}{sub === "billing" && <BillingList />}{sub === "recharge" && <RechargeList />}{sub === "plan" && <PlanInfo />}</div>
      </div>
    </div>
  );
}

function AccountInfo() {
  return (
    <Card padding={24}>
      <SectionHeader title="账户信息" />
      <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
        {[["用户名", "KevinWang"], ["邮箱", "kevin@openclaw.ai"], ["手机号", "138****8888"], ["企业", "上海星河科技"], ["注册时间", "2025-08-12"]].map(([k, v], i) => (
          <div key={i} style={{ display: "flex", alignItems: "center", padding: "10px 0", borderBottom: "1px solid var(--line-1)" }}>
            <div style={{ width: 120, fontSize: 12.5, color: "var(--fg-3)" }}>{k}</div>
            <div style={{ flex: 1, fontSize: 13.5 }}>{v}</div>
            <Button variant="ghost" size="sm">编辑</Button>
          </div>
        ))}
      </div>
    </Card>
  );
}
function PasswordChange() {
  return (
    <Card padding={24}>
      <SectionHeader title="修改密码" />
      <div style={{ display: "flex", flexDirection: "column", gap: 14, maxWidth: 420 }}>
        <Field label="当前密码" required><TextInput type="password" placeholder="请输入当前密码" /></Field>
        <Field label="新密码" required hint="至少 8 位,包含字母与数字"><TextInput type="password" placeholder="请输入新密码" /></Field>
        <Field label="确认新密码" required><TextInput type="password" placeholder="再次输入新密码" /></Field>
        <div><Button variant="primary">保存修改</Button></div>
      </div>
    </Card>
  );
}
function BillingList() {
  const rows = [
    { d: "2026-04-24 21:12", i: "真人口播 · 夏季护肤 15s", a: "-85" },
    { d: "2026-04-24 18:05", i: "AI 生图 · 小红书封面 x4", a: "-32" },
    { d: "2026-04-24 14:32", i: "AI 视频 · Seedance 2.0 · 8s", a: "-100" },
    { d: "2026-04-23 22:40", i: "混剪工厂 · 30s", a: "-160" },
    { d: "2026-04-23 10:21", i: "全球 AI · Claude 4.5 对话", a: "-8" },
  ];
  return (
    <Card padding={0}>
      <div style={{ padding: 20 }}><SectionHeader title="消费记录" subtitle="最近 30 天" /></div>
      <div>
        {rows.map((r, i) => (
          <div key={i} style={{ display: "grid", gridTemplateColumns: "180px 1fr 100px", padding: "14px 20px", borderTop: "1px solid var(--line-1)", fontSize: 13, alignItems: "center" }}>
            <div style={{ color: "var(--fg-3)" }}>{r.d}</div><div>{r.i}</div><div style={{ textAlign: "right", color: "#fb7185", fontWeight: 500 }}>{r.a} 积分</div>
          </div>
        ))}
      </div>
    </Card>
  );
}
function RechargeList() {
  const rows = [
    { d: "2026-04-20 10:15", i: "Pro 月度套餐", a: "+5000" },
    { d: "2026-03-25 09:20", i: "补充积分包 · 3000", a: "+3000" },
    { d: "2026-03-20 10:15", i: "Pro 月度套餐", a: "+5000" },
  ];
  return (
    <Card padding={0}>
      <div style={{ padding: 20 }}><SectionHeader title="充值记录" /></div>
      {rows.map((r, i) => (
        <div key={i} style={{ display: "grid", gridTemplateColumns: "180px 1fr 100px", padding: "14px 20px", borderTop: "1px solid var(--line-1)", fontSize: 13, alignItems: "center" }}>
          <div style={{ color: "var(--fg-3)" }}>{r.d}</div><div>{r.i}</div><div style={{ textAlign: "right", color: "#34d399", fontWeight: 500 }}>{r.a} 积分</div>
        </div>
      ))}
    </Card>
  );
}
function PlanInfo() {
  return (
    <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 14 }}>
      {[
        { n: "Free", p: "¥0", f: ["每月 100 积分", "基础模型", "3 个账号"], cta: "当前免费版" },
        { n: "Pro", p: "¥299", f: ["每月 5000 积分", "全部模型", "无限账号", "自动化任务"], cta: "当前套餐", active: true },
        { n: "Enterprise", p: "联系我们", f: ["独立部署", "私有模型", "无限额度", "专属顾问"], cta: "联系销售" },
      ].map((p, i) => (
        <Card key={i} padding={22} style={{ borderColor: p.active ? "rgba(139,92,246,.5)" : "var(--line-1)", background: p.active ? "linear-gradient(180deg, rgba(139,92,246,.08), transparent 60%), var(--bg-1)" : "var(--bg-1)" }}>
          <div style={{ fontSize: 14, fontWeight: 600, color: p.active ? "#c4b5fd" : "var(--fg-1)" }}>{p.n}</div>
          <div style={{ fontSize: 26, fontWeight: 700, margin: "10px 0", letterSpacing: "-0.02em" }}>{p.p}<span style={{ fontSize: 12, color: "var(--fg-3)", fontWeight: 400 }}> / 月</span></div>
          <div style={{ display: "flex", flexDirection: "column", gap: 8, fontSize: 12.5, color: "var(--fg-1)", marginBottom: 16 }}>
            {p.f.map((x, j) => <div key={j} style={{ display: "flex", gap: 8, alignItems: "center" }}><I.Check size={12} style={{ color: "#34d399" }} />{x}</div>)}
          </div>
          <Button variant={p.active ? "subtle" : "primary"} full>{p.cta}</Button>
        </Card>
      ))}
    </div>
  );
}

// ——— Notifications popover ———
function NotificationsPopover({ open, anchor, onClose }) {
  if (!open) return null;
  const items = [
    { k: "success", t: "真人口播 · 夏季护肤 15s 已发布成功到 4 个平台", ago: "3 分钟前", unread: true },
    { k: "warn", t: "@美妆日记本_视频号 认证已过期,请在 OmniBull 重新登录", ago: "2 小时前", unread: true },
    { k: "info", t: "本月积分已消耗 3240/5000,建议关注用量", ago: "今天 09:12", unread: true },
    { k: "success", t: "混剪工厂 · 30s 视频生成完成,已保存到资产中心", ago: "昨天 22:40" },
    { k: "info", t: "Seedance 3.0 模型已上线,点击体验新效果", ago: "3 天前" },
    { k: "info", t: "本周运营日报已生成,可在 OpenClaw 办公查看", ago: "4 天前" },
  ];
  const cMap = { success: "#34d399", warn: "#fbbf24", info: "#60a5fa" };
  return (
    <Popover anchor={anchor} onClose={onClose} width={400}>
      <div style={{ padding: "14px 18px", borderBottom: "1px solid var(--line-1)", display: "flex", alignItems: "center" }}>
        <div style={{ fontSize: 14, fontWeight: 600 }}>通知</div>
        <div style={{ marginLeft: 10, padding: "2px 7px", background: "rgba(251,113,133,.15)", color: "#fb7185", borderRadius: 999, fontSize: 10.5, fontWeight: 600 }}>3 未读</div>
        <div style={{ flex: 1 }}></div>
        <button style={{ fontSize: 12, color: "var(--fg-2)" }}>全部已读</button>
      </div>
      <div className="scroll-y" style={{ maxHeight: 420, overflowY: "auto" }}>
        {items.map((n, i) => (
          <div key={i} style={{ display: "flex", gap: 10, padding: "12px 18px", borderBottom: i < items.length - 1 ? "1px solid var(--line-1)" : 0, background: n.unread ? "rgba(139,92,246,.04)" : "transparent", cursor: "pointer" }}>
            <div style={{ width: 8, height: 8, borderRadius: 999, background: cMap[n.k], marginTop: 6, flexShrink: 0, boxShadow: `0 0 8px ${cMap[n.k]}88` }}></div>
            <div style={{ flex: 1, minWidth: 0 }}>
              <div style={{ fontSize: 12.5, color: "var(--fg-1)", lineHeight: 1.55 }}>{n.t}</div>
              <div style={{ fontSize: 10.5, color: "var(--fg-3)", marginTop: 4 }}>{n.ago}</div>
            </div>
          </div>
        ))}
      </div>
    </Popover>
  );
}

// ——— Credits popover ———
function CreditsPopover({ open, anchor, onClose }) {
  const [showRecharge, setShowRecharge] = useState(false);
  if (!open && !showRecharge) return null;

  // 近 7 天消耗(sparkline)
  const spark = [180, 95, 240, 310, 120, 480, 265];
  const max = Math.max(...spark);
  const balance = 1760;
  const monthSpent = 8480;
  const monthQuota = 15000;
  const pct = (monthSpent / monthQuota) * 100;

  const history = MOCK.creditHistory.slice(0, 5);

  return (
    <>
      {open && (
        <Popover anchor={anchor} onClose={onClose} width={360}>
          {/* Gradient hero */}
          <div style={{ position: "relative", padding: "18px 18px 16px", background: "linear-gradient(135deg, #1a1040 0%, #3b1b6b 55%, #6d28d9 100%)", color: "#fff", overflow: "hidden" }}>
            <div style={{ position: "absolute", top: -40, right: -30, width: 160, height: 160, borderRadius: "50%", background: "radial-gradient(circle, rgba(236,72,153,.5), transparent 70%)", filter: "blur(20px)" }}></div>
            <div style={{ position: "absolute", bottom: -50, left: -20, width: 180, height: 180, borderRadius: "50%", background: "radial-gradient(circle, rgba(99,102,241,.4), transparent 70%)", filter: "blur(24px)" }}></div>
            <div style={{ position: "relative" }}>
              <div style={{ display: "flex", alignItems: "center", gap: 6, fontSize: 11, color: "rgba(255,255,255,.7)" }}>
                <I.Diamond size={11} style={{ color: "#e9d5ff" }} />积分余额 · Credits
              </div>
              <div style={{ display: "flex", alignItems: "baseline", gap: 8, marginTop: 4 }}>
                <div style={{ fontSize: 34, fontWeight: 700, letterSpacing: "-0.03em", lineHeight: 1 }}>{balance.toLocaleString()}</div>
                <div style={{ fontSize: 11, color: "rgba(255,255,255,.6)" }}>≈ 30 条短视频</div>
              </div>
              {/* monthly quota bar */}
              <div style={{ marginTop: 14 }}>
                <div style={{ display: "flex", justifyContent: "space-between", fontSize: 10.5, color: "rgba(255,255,255,.7)", marginBottom: 5 }}>
                  <span>本月已用 {monthSpent.toLocaleString()}</span>
                  <span>套餐额度 {monthQuota.toLocaleString()}</span>
                </div>
                <div style={{ height: 5, background: "rgba(255,255,255,.15)", borderRadius: 999, overflow: "hidden" }}>
                  <div style={{ height: "100%", width: `${pct}%`, background: "linear-gradient(90deg,#fbbf24,#ec4899)", borderRadius: 999 }}></div>
                </div>
              </div>
              <div style={{ display: "flex", gap: 8, marginTop: 14 }}>
                <button onClick={() => { setShowRecharge(true); onClose(); }} style={{ flex: 1, padding: "8px 12px", borderRadius: 9, background: "#fff", color: "#6d28d9", fontSize: 12.5, fontWeight: 600, display: "inline-flex", alignItems: "center", justifyContent: "center", gap: 5 }}>
                  <I.Plus size={12} />充值积分
                </button>
                <button style={{ padding: "8px 12px", borderRadius: 9, background: "rgba(255,255,255,.15)", color: "#fff", fontSize: 12.5, border: "1px solid rgba(255,255,255,.25)" }}>兑换码</button>
              </div>
            </div>
          </div>

          {/* 7-day sparkline */}
          <div style={{ padding: "14px 18px 8px" }}>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 10 }}>
              <div style={{ fontSize: 11.5, color: "var(--fg-2)", fontWeight: 500 }}>近 7 天消耗趋势</div>
              <div style={{ fontSize: 10.5, color: "var(--fg-3)" }}>总计 {spark.reduce((a,b) => a+b, 0)} 积分</div>
            </div>
            <div style={{ display: "flex", alignItems: "flex-end", gap: 6, height: 44 }}>
              {spark.map((v, i) => {
                const h = (v / max) * 100;
                const days = ["一","二","三","四","五","六","日"];
                const today = i === 6;
                return (
                  <div key={i} style={{ flex: 1, display: "flex", flexDirection: "column", alignItems: "center", gap: 4 }}>
                    <div style={{ width: "100%", height: `${h}%`, minHeight: 3, background: today ? "linear-gradient(180deg,#a78bfa,#6d28d9)" : "linear-gradient(180deg,rgba(139,92,246,.4),rgba(139,92,246,.15))", borderRadius: "3px 3px 0 0" }}></div>
                    <div style={{ fontSize: 9.5, color: today ? "#8b5cf6" : "var(--fg-3)", fontWeight: today ? 600 : 400 }}>{days[i]}</div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Recent history */}
          <div style={{ padding: "12px 18px 4px", borderTop: "1px solid var(--line-1)" }}>
            <div style={{ fontSize: 11.5, color: "var(--fg-2)", fontWeight: 500, marginBottom: 4 }}>最近 5 笔记录</div>
          </div>
          <div style={{ maxHeight: 200, overflowY: "auto", paddingBottom: 6 }} className="scroll-y">
            {history.map((h, i) => (
              <div key={i} style={{ display: "flex", alignItems: "center", gap: 10, padding: "8px 18px", fontSize: 12 }}>
                <div style={{ width: 26, height: 26, borderRadius: 7, background: h.type === "recharge" ? "rgba(16,185,129,.12)" : "rgba(251,113,133,.1)", color: h.type === "recharge" ? "#10b981" : "#fb7185", display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>
                  {h.type === "recharge" ? <I.Plus size={12} /> : <I.Sparkles size={11} />}
                </div>
                <div style={{ flex: 1, minWidth: 0 }}>
                  <div style={{ color: "var(--fg-1)", whiteSpace: "nowrap", textOverflow: "ellipsis", overflow: "hidden" }}>{h.desc}</div>
                  <div style={{ fontSize: 10, color: "var(--fg-3)", marginTop: 1 }}>{h.time}</div>
                </div>
                <div style={{ color: h.credits > 0 ? "#10b981" : "var(--fg-1)", fontWeight: 600, fontSize: 12.5 }}>{h.credits > 0 ? "+" : ""}{h.credits}</div>
              </div>
            ))}
          </div>
          <div style={{ padding: "10px 18px 14px", borderTop: "1px solid var(--line-1)", display: "flex", justifyContent: "space-between", alignItems: "center" }}>
            <button style={{ fontSize: 11.5, color: "#8b5cf6", fontWeight: 500, display: "inline-flex", alignItems: "center", gap: 3 }}>查看完整记录 <I.ArrowRight size={10} /></button>
            <button style={{ fontSize: 11.5, color: "var(--fg-3)" }}>消费预算设置</button>
          </div>
        </Popover>
      )}
      <RechargeModal open={showRecharge} onClose={() => setShowRecharge(false)} />
    </>
  );
}

// ——— Recharge Modal (full, polished) ———
function RechargeModal({ open, onClose }) {
  const [selected, setSelected] = useState("m");
  const [pay, setPay] = useState("wechat");
  const [auto, setAuto] = useState(false);
  const [code, setCode] = useState("");
  const toast = useToast();

  const packs = [
    { id: "xs",  credits: 500,   price: 49,    perCredit: 0.098, extra: 0,    bonus: null },
    { id: "s",   credits: 1000,  price: 99,    perCredit: 0.099, extra: 0,    bonus: null },
    { id: "m",   credits: 5000,  price: 468,   perCredit: 0.085, extra: 500,  bonus: "额外赠 500", hot: true, tag: "推荐" },
    { id: "l",   credits: 12000, price: 999,   perCredit: 0.071, extra: 2000, bonus: "额外赠 2,000", tag: "省 22%" },
    { id: "xl",  credits: 30000, price: 2288,  perCredit: 0.065, extra: 6000, bonus: "额外赠 6,000", tag: "省 28%" },
    { id: "ent", credits: 100000,price: 6888,  perCredit: 0.059, extra: 25000,bonus: "额外赠 25,000", tag: "企业专属" },
  ];
  const p = packs.find((x) => x.id === selected);
  const total = p.credits + p.extra;

  const submit = () => {
    toast({ msg: `已跳转支付:${p.credits + p.extra} 积分 / ¥${p.price}`, kind: "success" });
    onClose();
  };

  return (
    <Modal open={open} onClose={onClose} width={820} title={null}>
      <div style={{ margin: "-24px -24px 0", borderRadius: "12px 12px 0 0", padding: "24px 28px 22px", background: "linear-gradient(135deg,#1a1040 0%, #3b1b6b 50%, #6d28d9 100%)", color: "#fff", position: "relative", overflow: "hidden" }}>
        <div style={{ position: "absolute", inset: 0, backgroundImage: "radial-gradient(circle at 20% 30%, rgba(236,72,153,.3), transparent 45%), radial-gradient(circle at 80% 80%, rgba(99,102,241,.35), transparent 45%)" }}></div>
        <div style={{ position: "relative" }}>
          <div style={{ display: "flex", alignItems: "center", gap: 8, fontSize: 11.5, letterSpacing: "0.12em", textTransform: "uppercase", color: "#e9d5ff", marginBottom: 6 }}>
            <I.Diamond size={11} />RECHARGE CREDITS
          </div>
          <div style={{ fontSize: 24, fontWeight: 700, letterSpacing: "-0.025em" }}>为你的 AI 创作加满油</div>
          <div style={{ fontSize: 12.5, color: "rgba(255,255,255,.72)", marginTop: 4 }}>充值越多越划算 · 积分永久有效 · 支持发票</div>
        </div>
      </div>
      <div style={{ padding: "20px 4px 4px", display: "grid", gridTemplateColumns: "1fr 280px", gap: 20 }}>
        {/* Left: packages */}
        <div>
          <div style={{ fontSize: 12, fontWeight: 600, color: "var(--fg-1)", marginBottom: 10 }}>选择充值套餐</div>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(2, 1fr)", gap: 10 }}>
            {packs.map((pk) => {
              const active = selected === pk.id;
              return (
                <button key={pk.id} onClick={() => setSelected(pk.id)}
                  style={{
                    position: "relative", textAlign: "left", padding: 14,
                    background: active ? "linear-gradient(180deg, rgba(139,92,246,.08), #fff)" : "#fff",
                    border: "1.5px solid " + (active ? "#8b5cf6" : "var(--line-1)"),
                    borderRadius: 12,
                    boxShadow: active ? "0 6px 20px -8px rgba(139,92,246,.5)" : "none",
                    transition: "all .2s",
                  }}
                >
                  {pk.tag && <div style={{ position: "absolute", top: -8, right: 12, padding: "2px 8px", background: pk.hot ? "linear-gradient(135deg,#ec4899,#8b5cf6)" : "#1a1040", color: "#fff", fontSize: 10, fontWeight: 600, borderRadius: 999, letterSpacing: "0.03em" }}>{pk.tag}</div>}
                  <div style={{ display: "flex", alignItems: "baseline", gap: 4 }}>
                    <div style={{ fontSize: 20, fontWeight: 700, letterSpacing: "-0.02em", color: "var(--fg-0)" }}>{pk.credits.toLocaleString()}</div>
                    <div style={{ fontSize: 11, color: "var(--fg-3)" }}>积分</div>
                  </div>
                  {pk.bonus && <div style={{ fontSize: 10.5, color: "#ec4899", fontWeight: 600, marginTop: 2 }}>🎁 {pk.bonus}</div>}
                  <div style={{ display: "flex", alignItems: "baseline", gap: 4, marginTop: 10 }}>
                    <div style={{ fontSize: 16, fontWeight: 700, color: active ? "#6d28d9" : "var(--fg-0)" }}>¥{pk.price}</div>
                    <div style={{ fontSize: 10, color: "var(--fg-3)" }}>≈ ¥{pk.perCredit.toFixed(3)}/积分</div>
                  </div>
                  {active && <div style={{ position: "absolute", top: 10, right: 10, width: 18, height: 18, borderRadius: 999, background: "#8b5cf6", display: "flex", alignItems: "center", justifyContent: "center", color: "#fff" }}><I.Check size={11} stroke={3} /></div>}
                </button>
              );
            })}
          </div>

          <div style={{ marginTop: 16, fontSize: 12, fontWeight: 600, color: "var(--fg-1)", marginBottom: 8 }}>支付方式</div>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 8 }}>
            {[
              { id: "wechat",  label: "微信支付", c: "#10b981", emoji: "🟢" },
              { id: "alipay",  label: "支付宝",   c: "#0ea5e9", emoji: "🔵" },
              { id: "card",    label: "信用卡",   c: "#6366f1", emoji: "💳" },
            ].map((m) => {
              const on = pay === m.id;
              return (
                <button key={m.id} onClick={() => setPay(m.id)}
                  style={{ padding: "10px 12px", borderRadius: 10, border: "1.5px solid " + (on ? m.c : "var(--line-1)"), background: on ? m.c + "0f" : "#fff", fontSize: 12, color: on ? m.c : "var(--fg-1)", fontWeight: on ? 600 : 500, display: "inline-flex", alignItems: "center", justifyContent: "center", gap: 6 }}>
                  <span>{m.emoji}</span>{m.label}
                </button>
              );
            })}
          </div>

          <div style={{ marginTop: 16, padding: "10px 12px", background: "var(--bg-2)", border: "1px solid var(--line-1)", borderRadius: 10, display: "flex", alignItems: "center", gap: 8 }}>
            <input value={code} onChange={(e) => setCode(e.target.value.toUpperCase())} placeholder="输入兑换码 / 优惠券"
              style={{ flex: 1, background: "transparent", border: 0, fontSize: 12.5, color: "var(--fg-0)", letterSpacing: code ? "0.08em" : 0 }}/>
            <button style={{ padding: "5px 12px", borderRadius: 7, background: code ? "var(--a-grad)" : "var(--bg-3)", color: code ? "#fff" : "var(--fg-3)", fontSize: 11.5, fontWeight: 500 }}>验证</button>
          </div>

          <label style={{ marginTop: 12, display: "flex", alignItems: "center", gap: 8, fontSize: 12, color: "var(--fg-2)", cursor: "pointer" }}>
            <input type="checkbox" checked={auto} onChange={(e) => setAuto(e.target.checked)} style={{ accentColor: "#8b5cf6" }}/>
            余额低于 200 时自动续充(可随时取消)
          </label>
        </div>

        {/* Right: summary */}
        <div style={{ background: "linear-gradient(180deg, rgba(139,92,246,.06), var(--bg-2))", border: "1px solid var(--line-1)", borderRadius: 14, padding: 16, alignSelf: "start", position: "sticky", top: 0 }}>
          <div style={{ fontSize: 11.5, color: "var(--fg-3)", textTransform: "uppercase", letterSpacing: "0.1em", fontWeight: 600, marginBottom: 10 }}>订单明细</div>
          <div style={{ display: "flex", justifyContent: "space-between", fontSize: 12.5, padding: "6px 0" }}>
            <span style={{ color: "var(--fg-2)" }}>积分套餐</span><span style={{ color: "var(--fg-0)" }}>{p.credits.toLocaleString()}</span>
          </div>
          {p.extra > 0 && (
            <div style={{ display: "flex", justifyContent: "space-between", fontSize: 12.5, padding: "6px 0" }}>
              <span style={{ color: "var(--fg-2)" }}>🎁 赠送积分</span><span style={{ color: "#ec4899", fontWeight: 600 }}>+{p.extra.toLocaleString()}</span>
            </div>
          )}
          <div style={{ display: "flex", justifyContent: "space-between", fontSize: 12.5, padding: "6px 0", borderTop: "1px dashed var(--line-1)", marginTop: 6, paddingTop: 10 }}>
            <span style={{ color: "var(--fg-1)", fontWeight: 600 }}>共计获得</span>
            <span style={{ color: "#6d28d9", fontWeight: 700, fontSize: 14 }}>{total.toLocaleString()} 积分</span>
          </div>
          <div style={{ margin: "14px 0 14px", padding: "14px 0", borderTop: "1px solid var(--line-1)", borderBottom: "1px solid var(--line-1)", display: "flex", alignItems: "baseline", justifyContent: "space-between" }}>
            <span style={{ fontSize: 12.5, color: "var(--fg-2)" }}>应付金额</span>
            <div style={{ display: "flex", alignItems: "baseline", gap: 2 }}>
              <span style={{ fontSize: 13, color: "var(--fg-0)", fontWeight: 600 }}>¥</span>
              <span style={{ fontSize: 28, color: "var(--fg-0)", fontWeight: 700, letterSpacing: "-0.025em" }}>{p.price}</span>
            </div>
          </div>
          <button onClick={submit} style={{ width: "100%", padding: "12px 16px", background: "linear-gradient(135deg,#8b5cf6,#ec4899)", color: "#fff", borderRadius: 10, fontSize: 13.5, fontWeight: 600, display: "inline-flex", alignItems: "center", justifyContent: "center", gap: 6, boxShadow: "0 8px 22px -8px rgba(139,92,246,.6)" }}>
            <I.Lock size={12} />确认支付 ¥{p.price}
          </button>
          <div style={{ fontSize: 10.5, color: "var(--fg-3)", textAlign: "center", marginTop: 10, lineHeight: 1.6 }}>
            充值即视为同意《充值服务协议》<br/>积分永久有效 · 支持企业发票
          </div>
        </div>
      </div>
    </Modal>
  );
}

// ——— Publish flow modal ———
function PublishModal({ open, asset, onClose }) {
  const [step, setStep] = useState(1);
  const [platforms, setPlatforms] = useState([]);
  const [accounts, setAccounts] = useState([]);
  const [copy, setCopy] = useState("");
  const [topics, setTopics] = useState(["#早C晚A", "#护肤攻略", "#精华液"]);
  const [newTopic, setNewTopic] = useState("");
  const [scheduled, setScheduled] = useState(false);
  const toast = useToast();
  useEffect(() => { if (open) { setStep(1); setPlatforms([]); setAccounts([]); setCopy("这支精华液我真的会回购!姐妹们冲~ 用了一个月黑头明显少了好多,质地清爽不油腻,油皮也能闭眼入 ✨"); } }, [open]);

  const expiredAcc = accounts.map((id) => MOCK.accounts.find((a) => a.id === id)).find((a) => a?.expired);
  const availPlatforms = MOCK.platforms.filter((p) => MOCK.accounts.some((a) => a.platform === p.id));
  const availAccounts = MOCK.accounts.filter((a) => platforms.includes(a.platform));

  const submit = () => {
    if (expiredAcc) return;
    toast({ msg: scheduled ? `已安排定时发布到 ${accounts.length} 个账号` : `已发布到 ${accounts.length} 个账号`, kind: "success" });
    onClose();
  };

  return (
    <Modal open={open} onClose={onClose} title="发布到自媒体平台" width={720}
      footer={<>
        <div style={{ fontSize: 11.5, color: "var(--fg-3)" }}>步骤 {step} / 3 · 选平台 → 选账号 → 文案话题</div>
        <div style={{ flex: 1 }}></div>
        <Button variant="subtle" onClick={onClose}>取消</Button>
        {step > 1 && <Button variant="subtle" onClick={() => setStep(step - 1)}>上一步</Button>}
        {step < 3 && <Button variant="primary" disabled={(step === 1 && platforms.length === 0) || (step === 2 && accounts.length === 0)} onClick={() => setStep(step + 1)}>下一步</Button>}
        {step === 3 && <Button variant="primary" icon={<I.Send size={13} />} onClick={submit} disabled={!!expiredAcc}>{scheduled ? "安排定时" : "立即发布"}</Button>}
      </>}
    >
      {/* Asset preview header */}
      {asset && (
        <div style={{ display: "flex", gap: 14, padding: 12, background: "var(--bg-2)", borderRadius: 12, border: "1px solid var(--line-1)", marginBottom: 20 }}>
          <div style={{ width: 54, height: 68, borderRadius: 8, background: asset.thumb, flexShrink: 0, display: "flex", alignItems: "center", justifyContent: "center", color: "rgba(255,255,255,.9)" }}>{asset.type === "video" && <I.PlayCircle size={20} />}</div>
          <div style={{ flex: 1 }}>
            <div style={{ fontSize: 13, fontWeight: 500 }}>{asset.name}</div>
            <div style={{ fontSize: 11, color: "var(--fg-3)", marginTop: 3 }}>{asset.size} · {asset.duration || "图片"}</div>
          </div>
        </div>
      )}

      {step === 1 && (
        <div>
          <div style={{ fontSize: 13, color: "var(--fg-1)", marginBottom: 12 }}>① 选择发布平台 <span style={{ color: "var(--fg-3)" }}>(可多选)</span></div>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: 10 }}>
            {availPlatforms.map((p) => {
              const on = platforms.includes(p.id);
              return (
                <button key={p.id} onClick={() => { setPlatforms(on ? platforms.filter((x) => x !== p.id) : [...platforms, p.id]); setAccounts(accounts.filter((a) => MOCK.accounts.find((x) => x.id === a)?.platform !== p.id)); }}
                  style={{ padding: 14, background: on ? "var(--bg-3)" : "var(--bg-2)", border: "2px solid " + (on ? "#a78bfa" : "var(--line-1)"), borderRadius: 12, display: "flex", flexDirection: "column", alignItems: "center", gap: 8, position: "relative" }}>
                  {on && <div style={{ position: "absolute", top: 6, right: 6, width: 18, height: 18, borderRadius: 999, background: "var(--a-grad)", display: "flex", alignItems: "center", justifyContent: "center", color: "#fff" }}><I.Check size={11} stroke={2.5} /></div>}
                  <div style={{ fontSize: 26 }}>{p.icon}</div>
                  <div style={{ fontSize: 12, color: on ? "var(--fg-0)" : "var(--fg-1)" }}>{p.name}</div>
                </button>
              );
            })}
          </div>
        </div>
      )}

      {step === 2 && (
        <div>
          <div style={{ fontSize: 13, color: "var(--fg-1)", marginBottom: 12 }}>② 选择账号 <span style={{ color: "var(--fg-3)" }}>(可多选)</span></div>
          <div style={{ display: "flex", flexDirection: "column", gap: 8, maxHeight: 300, overflowY: "auto" }}>
            {availAccounts.map((a) => {
              const p = MOCK.platforms.find((x) => x.id === a.platform);
              const on = accounts.includes(a.id);
              return (
                <button key={a.id} onClick={() => !a.expired && setAccounts(on ? accounts.filter((x) => x !== a.id) : [...accounts, a.id])}
                  style={{ display: "flex", alignItems: "center", gap: 12, padding: 12, background: on ? "rgba(139,92,246,.08)" : "var(--bg-2)", border: "1px solid " + (on ? "rgba(139,92,246,.5)" : "var(--line-1)"), borderRadius: 10, opacity: a.expired ? 0.7 : 1 }}>
                  <div style={{ width: 24, height: 24, borderRadius: 6, background: "var(--bg-3)", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 13 }}>{p.icon}</div>
                  <div style={{ flex: 1, textAlign: "left" }}>
                    <div style={{ fontSize: 13, fontWeight: 500 }}>{a.name}</div>
                    <div style={{ fontSize: 11, color: "var(--fg-3)", marginTop: 2 }}>{p.name} · {a.followers} 粉丝</div>
                  </div>
                  {a.expired ? <Chip variant="danger" icon={<I.Warn size={11} />}>认证过期</Chip> : on && <I.Check size={15} style={{ color: "#a78bfa" }} stroke={2.5} />}
                </button>
              );
            })}
          </div>
          {expiredAcc && (
            <div style={{ marginTop: 14, padding: 14, background: "rgba(251,113,133,.08)", border: "1px solid rgba(251,113,133,.3)", borderRadius: 10, display: "flex", gap: 10 }}>
              <I.Warn size={16} style={{ color: "#fb7185", flexShrink: 0, marginTop: 1 }} />
              <div style={{ flex: 1 }}>
                <div style={{ fontSize: 12.5, color: "var(--fg-0)", fontWeight: 500 }}>@{expiredAcc.name} 的认证已过期</div>
                <div style={{ fontSize: 11.5, color: "var(--fg-2)", marginTop: 4 }}>请前往 <b style={{ color: "#fb7185" }}>OmniBull</b> 重新登录该账号,登录后自动同步回来。</div>
              </div>
              <Button variant="outline" size="sm" icon={<I.ArrowRight size={12} />}>前往 OmniBull</Button>
            </div>
          )}
        </div>
      )}

      {step === 3 && (
        <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
          <Field label="基础文案" required hint="会发布到所有选中账号,各平台会自动适配格式">
            <TextArea value={copy} onChange={setCopy} rows={4} />
            <div style={{ display: "flex", gap: 8, marginTop: 6 }}>
              <button style={{ fontSize: 11, color: "var(--fg-2)", display: "inline-flex", gap: 4, alignItems: "center" }}><I.Sparkles size={11} />AI 多平台适配</button>
            </div>
          </Field>
          <Field label="话题 / 标签">
            <div style={{ display: "flex", flexWrap: "wrap", gap: 6, marginBottom: 8 }}>
              {topics.map((t, i) => (
                <div key={i} style={{ padding: "4px 9px", background: "rgba(139,92,246,.15)", border: "1px solid rgba(139,92,246,.3)", borderRadius: 999, fontSize: 11, color: "#c4b5fd", display: "inline-flex", gap: 4, alignItems: "center" }}>
                  {t}<button onClick={() => setTopics(topics.filter((_, j) => j !== i))} style={{ color: "#c4b5fd" }}><I.X size={10} /></button>
                </div>
              ))}
              <div style={{ display: "flex", gap: 4 }}>
                <input value={newTopic} onChange={(e) => setNewTopic(e.target.value)} onKeyDown={(e) => { if (e.key === "Enter" && newTopic.trim()) { setTopics([...topics, newTopic.startsWith("#") ? newTopic : "#" + newTopic]); setNewTopic(""); } }} placeholder="输入话题回车添加" style={{ background: "var(--bg-2)", border: "1px solid var(--line-1)", borderRadius: 999, padding: "4px 10px", fontSize: 11, color: "var(--fg-0)", width: 140 }} />
              </div>
            </div>
            <button style={{ fontSize: 11, color: "var(--fg-2)", display: "inline-flex", gap: 4, alignItems: "center" }}><I.Sparkles size={11} />AI 推荐热门话题</button>
          </Field>
          <div style={{ padding: 14, background: "var(--bg-2)", borderRadius: 10, border: "1px solid var(--line-1)" }}>
            <Checkbox checked={scheduled} onChange={setScheduled} label="定时发布" hint={scheduled ? "选择明天 20:00 发布(可在发布计划中修改)" : "开启后选择定时发布时间,适合避开流量低谷"} />
          </div>
        </div>
      )}
    </Modal>
  );
}

window.ProfilePage = ProfilePage;
window.NotificationsPopover = NotificationsPopover;
window.CreditsPopover = CreditsPopover;
window.PublishModal = PublishModal;
