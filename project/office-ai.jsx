// Office page + Global AI Assistant
function OfficePage({ route, setRoute }) {
  const sub = route.tab || "agents";
  const setSub = (v) => setRoute({ ...route, tab: v, sub: undefined });

  return (
    <div style={{ flex: 1, display: "flex", flexDirection: "column", minHeight: 0 }}>
      <div style={{ padding: "24px 36px 12px" }}>
        <div style={{ display: "flex", alignItems: "flex-end", gap: 18, marginBottom: 12 }}>
          <div>
            <div style={{ fontSize: 22, fontWeight: 600, letterSpacing: "-0.025em" }}>OpenClaw 办公</div>
            <div style={{ color: "var(--fg-2)", fontSize: 13, marginTop: 4 }}>创建智能体、组装业务流、自动化日常工作</div>
          </div>
        </div>
        <div style={{ display: "flex", gap: 4, borderBottom: "1px solid var(--line-1)" }}>
          {[
            { id: "agents", label: "我的智能体" },
            { id: "create",  label: "创建智能体" },
            { id: "skills",  label: "能力市场" },
            { id: "auto",    label: "自动化工作流" },
          ].map((t) => {
            const active = sub === t.id;
            return (
              <button key={t.id} onClick={() => setSub(t.id)}
                style={{
                  position: "relative", padding: "10px 16px",
                  fontSize: 13.5, fontWeight: active ? 600 : 500,
                  color: active ? "var(--fg-0)" : "var(--fg-2)",
                  marginBottom: -1,
                  borderBottom: "2px solid " + (active ? "var(--a-blue)" : "transparent"),
                }}>{t.label}</button>
            );
          })}
        </div>
      </div>
      <div className="scroll-y" style={{ flex: 1, padding: "24px 36px 40px" }}>
        {sub === "agents" && <AgentsView setSub={setSub} />}
        {sub === "create" && <CreateAgent />}
        {sub === "skills" && <SkillsMarket />}
        {sub === "auto" && <AutomationPlaceholder />}
      </div>
    </div>
  );
}

function AgentsView({ setSub }) {
  return (
    <div>
      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(260px, 1fr))", gap: 14 }}>
        <button onClick={() => setSub("create")} style={{
          padding: 22, background: "#fff", border: "1px dashed var(--line-3)", borderRadius: 14,
          display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", gap: 8,
          minHeight: 200, color: "var(--fg-2)",
        }}
          onMouseEnter={(e) => { e.currentTarget.style.borderColor = "var(--a-blue)"; e.currentTarget.style.color = "var(--a-blue)"; }}
          onMouseLeave={(e) => { e.currentTarget.style.borderColor = "var(--line-3)"; e.currentTarget.style.color = "var(--fg-2)"; }}
        >
          <div style={{ width: 44, height: 44, borderRadius: 12, background: "var(--bg-2)", display: "flex", alignItems: "center", justifyContent: "center" }}><I.Plus size={22} /></div>
          <div style={{ fontSize: 14, fontWeight: 600 }}>创建智能体</div>
          <div style={{ fontSize: 11.5, color: "var(--fg-3)" }}>输入业务需求,AI 自动配置</div>
        </button>
        {MOCK.agents.map((a, i) => (
          <div key={i} style={{
            padding: 18, background: "#fff", border: "1px solid var(--line-1)", borderRadius: 14,
            display: "flex", flexDirection: "column", gap: 10,
          }}>
            <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
              <div style={{ width: 38, height: 38, borderRadius: 10, background: a.color + "25", color: a.color, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 16, fontWeight: 700 }}>{a.avatar}</div>
              <div style={{ flex: 1, minWidth: 0 }}>
                <div style={{ fontSize: 13.5, fontWeight: 600 }}>{a.name}</div>
                <div style={{ fontSize: 11, color: "var(--fg-3)" }}>{a.role}</div>
              </div>
              <button style={{ padding: 4, color: "var(--fg-3)" }}><I.More size={16} /></button>
            </div>
            <div style={{ fontSize: 12, color: "var(--fg-2)", lineHeight: 1.55, minHeight: 36 }}>{a.desc}</div>
            <div style={{ display: "flex", flexWrap: "wrap", gap: 4 }}>
              {a.skills.map((s, j) => (
                <span key={j} style={{ padding: "2px 8px", borderRadius: 999, background: "var(--bg-2)", fontSize: 10.5, color: "var(--fg-2)" }}>{s}</span>
              ))}
            </div>
            <div style={{ display: "flex", gap: 6, marginTop: 4 }}>
              <button style={{ flex: 1, padding: "7px 10px", borderRadius: 8, background: "var(--a-grad)", color: "#fff", fontSize: 12, fontWeight: 500, display: "inline-flex", alignItems: "center", justifyContent: "center", gap: 5 }}>
                <I.Send size={11} />开始对话
              </button>
              <button style={{ padding: "7px 10px", borderRadius: 8, border: "1px solid var(--line-1)", background: "#fff", color: "var(--fg-1)", fontSize: 12 }}><I.Edit size={12} /></button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

function CreateAgent() {
  const [need, setNeed] = useState("");
  const [generated, setGenerated] = useState(false);
  const [name, setName] = useState("");
  const [role, setRole] = useState("");
  const [prompt, setPrompt] = useState("");
  const [skills, setSkills] = useState(new Set(["search", "ppt"]));
  const toast = useToast();
  const allSkills = [
    { id: "search", label: "联网搜索", ic: <I.Globe size={13} /> },
    { id: "ppt",    label: "PPT 制作", ic: <I.Layers size={13} /> },
    { id: "doc",    label: "文档读写", ic: <I.Doc size={13} /> },
    { id: "chart",  label: "图表生成", ic: <I.Chart size={13} /> },
    { id: "code",   label: "代码执行", ic: <I.Cube size={13} /> },
    { id: "image",  label: "图像生成", ic: <I.Image size={13} /> },
    { id: "video",  label: "视频生成", ic: <I.Film size={13} /> },
    { id: "crm",    label: "CRM 数据", ic: <I.Users size={13} /> },
  ];

  const gen = () => {
    if (!need.trim()) return toast({ msg: "请先描述你的业务需求", kind: "warn" });
    setName("小红书选题专家");
    setRole("资深内容策划");
    setPrompt(`你是一位专注小红书平台的资深内容策划,擅长捕捉平台热点、洞察用户情绪、产出高互动选题。\n\n工作流程:\n1. 先听取用户的品类与目标\n2. 分析近 7 天热榜词与话题趋势\n3. 从痛点、场景、对比、教程 4 个角度各给 3 个候选选题\n4. 为每个选题配上封面文案与结构化脚本大纲\n\n语气:像朋友分享,不生硬,偶尔用 emoji,保持轻快。`);
    setGenerated(true);
    toast({ msg: "AI 已完成智能体配置,你可以微调或直接保存", kind: "success" });
  };

  return (
    <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 20, maxWidth: 1100 }}>
      <div>
        <div style={{ fontSize: 13, fontWeight: 600, marginBottom: 8 }}>你的业务需求</div>
        <textarea value={need} onChange={(e) => setNeed(e.target.value)} rows={5}
          placeholder="例如:我在做一个主打敏感肌的护肤品牌账号,希望有个助手帮我持续产出小红书选题,懂平台热点"
          style={{ width: "100%", padding: 14, background: "#fff", border: "1px solid var(--line-1)", borderRadius: 12, resize: "vertical", fontSize: 13.5, color: "var(--fg-0)", fontFamily: "inherit", lineHeight: 1.6 }}
        />
        <div style={{ fontSize: 13, fontWeight: 600, margin: "18px 0 8px" }}>勾选系统能力</div>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(2, 1fr)", gap: 6 }}>
          {allSkills.map((s) => {
            const on = skills.has(s.id);
            return (
              <button key={s.id} onClick={() => { const n = new Set(skills); on ? n.delete(s.id) : n.add(s.id); setSkills(n); }}
                style={{
                  display: "flex", alignItems: "center", gap: 8, padding: "10px 12px", borderRadius: 10,
                  background: on ? "rgba(47,111,235,.08)" : "#fff",
                  border: "1px solid " + (on ? "var(--a-blue)" : "var(--line-1)"),
                  fontSize: 12.5, color: on ? "var(--a-blue)" : "var(--fg-1)", fontWeight: on ? 600 : 500,
                  textAlign: "left",
                }}>
                <span style={{ color: on ? "var(--a-blue)" : "var(--fg-3)" }}>{s.ic}</span>
                <span style={{ flex: 1 }}>{s.label}</span>
                {on && <I.Check size={13} />}
              </button>
            );
          })}
        </div>
        <button onClick={gen} style={{
          marginTop: 16, padding: "11px 18px", borderRadius: 10, background: "var(--a-grad)", color: "#fff",
          fontSize: 13, fontWeight: 600, display: "inline-flex", alignItems: "center", gap: 6,
          boxShadow: "0 4px 14px -4px rgba(47,111,235,.45)",
        }}>
          <I.Sparkles size={13} />让 AI 自动生成配置
        </button>
      </div>
      <div style={{ background: "#fff", border: "1px solid var(--line-1)", borderRadius: 14, padding: 18, position: "relative" }}>
        <div style={{ fontSize: 13, fontWeight: 600, marginBottom: 12, display: "flex", alignItems: "center", gap: 6 }}>
          <span style={{ width: 6, height: 6, borderRadius: 999, background: generated ? "#10b981" : "var(--line-3)" }}></span>
          智能体预览
        </div>
        {!generated ? (
          <div style={{ padding: 40, textAlign: "center", color: "var(--fg-3)", fontSize: 13 }}>
            <div style={{ margin: "12px auto 14px", width: 48, height: 48, borderRadius: 12, background: "var(--bg-2)", display: "flex", alignItems: "center", justifyContent: "center", color: "var(--fg-3)" }}>
              <I.Robot size={22} />
            </div>
            描述你的需求,AI 会自动生成智能体<br/>名称、角色和 system prompt
          </div>
        ) : (
          <>
            <div style={{ display: "grid", gap: 10 }}>
              <div>
                <div style={{ fontSize: 11, color: "var(--fg-3)", marginBottom: 4 }}>名称</div>
                <input value={name} onChange={(e) => setName(e.target.value)}
                  style={{ width: "100%", padding: "8px 12px", background: "var(--bg-2)", border: "1px solid var(--line-1)", borderRadius: 8, fontSize: 13 }}/>
              </div>
              <div>
                <div style={{ fontSize: 11, color: "var(--fg-3)", marginBottom: 4 }}>角色</div>
                <input value={role} onChange={(e) => setRole(e.target.value)}
                  style={{ width: "100%", padding: "8px 12px", background: "var(--bg-2)", border: "1px solid var(--line-1)", borderRadius: 8, fontSize: 13 }}/>
              </div>
              <div>
                <div style={{ fontSize: 11, color: "var(--fg-3)", marginBottom: 4, display: "flex", alignItems: "center", justifyContent: "space-between" }}>
                  <span>System Prompt (AI 自动生成,可微调)</span>
                  <button style={{ fontSize: 10.5, color: "var(--a-blue)" }}><I.Refresh size={10} /> 重新生成</button>
                </div>
                <textarea value={prompt} onChange={(e) => setPrompt(e.target.value)} rows={9}
                  style={{ width: "100%", padding: "10px 12px", background: "var(--bg-2)", border: "1px solid var(--line-1)", borderRadius: 8, fontSize: 12, color: "var(--fg-1)", resize: "vertical", fontFamily: "inherit", lineHeight: 1.65 }}/>
              </div>
            </div>
            <div style={{ display: "flex", gap: 8, marginTop: 14 }}>
              <button style={{ flex: 1, padding: "10px 12px", borderRadius: 10, background: "var(--a-grad)", color: "#fff", fontSize: 13, fontWeight: 600 }}>保存并对话</button>
              <button style={{ padding: "10px 14px", borderRadius: 10, border: "1px solid var(--line-1)", background: "#fff", fontSize: 13, color: "var(--fg-1)" }}>保存草稿</button>
            </div>
          </>
        )}
      </div>
    </div>
  );
}

function SkillsMarket() {
  const skills = [
    { t: "PPT 生成", d: "自动生成幻灯片", c: "#f43f5e", ic: <I.Layers size={16} /> },
    { t: "联网搜索", d: "实时信息检索", c: "#2f6feb", ic: <I.Globe size={16} /> },
    { t: "图表分析", d: "Excel / 图表可视化", c: "#10b981", ic: <I.Chart size={16} /> },
    { t: "代码执行", d: "安全沙箱运行", c: "#8b5cf6", ic: <I.Cube size={16} /> },
    { t: "图像生成", d: "接入 DALL·E / MJ", c: "#f59e0b", ic: <I.Image size={16} /> },
    { t: "CRM 集成", d: "客户数据读写", c: "#0ea5e9", ic: <I.Users size={16} /> },
    { t: "邮件收发", d: "自动化邮件处理", c: "#ec4899", ic: <I.Mail size={16} /> },
    { t: "日历排期", d: "日程与提醒", c: "#6366f1", ic: <I.Calendar size={16} /> },
  ];
  return (
    <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(220px, 1fr))", gap: 12 }}>
      {skills.map((s, i) => (
        <div key={i} style={{ padding: 16, background: "#fff", border: "1px solid var(--line-1)", borderRadius: 12 }}>
          <div style={{ width: 36, height: 36, borderRadius: 9, background: s.c + "22", color: s.c, display: "flex", alignItems: "center", justifyContent: "center", marginBottom: 10 }}>{s.ic}</div>
          <div style={{ fontSize: 13.5, fontWeight: 600 }}>{s.t}</div>
          <div style={{ fontSize: 11.5, color: "var(--fg-3)", marginTop: 4 }}>{s.d}</div>
          <div style={{ marginTop: 10, fontSize: 11.5, color: "var(--a-blue)", display: "inline-flex", alignItems: "center", gap: 4 }}>
            添加到智能体 <I.ArrowRight size={11} />
          </div>
        </div>
      ))}
    </div>
  );
}

function AutomationPlaceholder() {
  return (
    <div style={{ padding: 60, textAlign: "center", color: "var(--fg-3)", background: "#fff", border: "1px dashed var(--line-2)", borderRadius: 16 }}>
      <I.Refresh size={28} />
      <div style={{ fontSize: 14, margin: "10px 0 4px", color: "var(--fg-1)" }}>自动化工作流</div>
      <div style={{ fontSize: 12 }}>触发器 + 条件 + 动作,可视化编排 · 即将上线</div>
    </div>
  );
}

// ——— Global AI Assistant — cinematic version ———
function GlobalAIPage() {
  const [model, setModel] = useState("claude");
  const [messages, setMessages] = useState([
    { role: "assistant", content: "你好,我是 OpenClaw 全球 AI 助手 👋\n\n我接入了当下最聪明的多个大模型,你可以随时切换模型、上传文件、联网搜索 —— 让每个任务都匹配最合适的大脑。\n\n需要我帮你做什么?" },
  ]);
  const [text, setText] = useState("");
  const [online, setOnline] = useState(true);
  const [deep, setDeep] = useState(false);
  const current = MOCK.globalAI.find((m) => m.id === model);
  const scrollRef = useRef(null);

  useEffect(() => { scrollRef.current?.scrollTo({ top: scrollRef.current.scrollHeight, behavior: "smooth" }); }, [messages]);

  const quickAsk = [
    { ic: <I.Lightbulb size={13} />, c: "#f59e0b", t: "帮我做竞品分析", q: "分析3个头部竞品的内容节奏、爆款路径和用户画像差异" },
    { ic: <I.Film size={13} />, c: "#ec4899", t: "写一个视频脚本", q: "帮我写一条 30 秒的种草视频脚本,产品是敏感肌修护精华" },
    { ic: <I.Chart size={13} />, c: "#10b981", t: "拆解数据报表", q: "上周账号播放量下降 35%,帮我拆解可能原因并给出修复建议" },
    { ic: <I.Cube size={13} />, c: "#2f6feb", t: "写一段代码", q: "用 Python 帮我写一个爬取小红书话题数据并存入 CSV 的脚本" },
  ];

  const send = (q) => {
    const content = q || text;
    if (!content.trim()) return;
    const userMsg = { role: "user", content };
    setMessages([...messages, userMsg, { role: "assistant", content: "", streaming: true, model: current.id }]);
    const reply = `好的,让我用 **${current.name}** 来帮你分析这个问题。\n\n${content.slice(0, 24)}... 是个很有意思的切入点,让我从几个角度展开:\n\n**1. 策略层面**\n核心在于明确目标人群和差异化定位,建议先做用户画像深挖。\n\n**2. 执行层面**\n可以设计 A/B 测试验证不同内容方向 —— 每条方向跑 3-5 条样本,数据为准。\n\n**3. 数据层面**\n每周复盘 3 个核心指标:互动率、完播率、转化率。\n\n需要我把每一条展开为可执行的工作计划吗?`;
    setText("");
    let i = 0;
    const iv = setInterval(() => {
      i += 4;
      setMessages((m) => {
        const nm = [...m];
        nm[nm.length - 1] = { role: "assistant", content: reply.slice(0, i), streaming: i < reply.length, model: current.id };
        return nm;
      });
      if (i >= reply.length) clearInterval(iv);
    }, 22);
  };

  return (
    <div style={{ flex: 1, display: "flex", flexDirection: "column", minHeight: 0, position: "relative", background: "linear-gradient(180deg, #0b1020 0%, #0f1430 45%, #1a1040 100%)", color: "#e5e8ef", overflow: "hidden" }}>
      {/* Ambient glow layers */}
      <div style={{ position: "absolute", inset: 0, pointerEvents: "none", zIndex: 0 }}>
        <div style={{ position: "absolute", top: "-10%", left: "15%", width: 520, height: 520, borderRadius: "50%", background: `radial-gradient(circle, ${current.color}55, transparent 65%)`, filter: "blur(40px)", transition: "background 600ms" }}></div>
        <div style={{ position: "absolute", bottom: "-20%", right: "10%", width: 640, height: 640, borderRadius: "50%", background: "radial-gradient(circle, rgba(99,102,241,.35), transparent 65%)", filter: "blur(60px)" }}></div>
        <div style={{ position: "absolute", top: "30%", right: "30%", width: 380, height: 380, borderRadius: "50%", background: "radial-gradient(circle, rgba(236,72,153,.25), transparent 65%)", filter: "blur(50px)" }}></div>
        {/* starfield */}
        <svg style={{ position: "absolute", inset: 0, width: "100%", height: "100%", opacity: .35 }}>
          {Array.from({ length: 60 }).map((_, i) => (
            <circle key={i} cx={`${(i * 37) % 100}%`} cy={`${(i * 53) % 100}%`} r={((i * 7) % 3) * 0.5 + 0.5} fill="#fff" opacity={((i * 11) % 10) / 10 * 0.8 + 0.2}>
              <animate attributeName="opacity" values="0.2;1;0.2" dur={`${3 + (i % 5)}s`} repeatCount="indefinite" begin={`${(i * 0.1) % 3}s`}/>
            </circle>
          ))}
        </svg>
        {/* grid */}
        <div style={{ position: "absolute", inset: 0, backgroundImage: "linear-gradient(rgba(255,255,255,.025) 1px,transparent 1px),linear-gradient(90deg,rgba(255,255,255,.025) 1px,transparent 1px)", backgroundSize: "48px 48px", maskImage: "radial-gradient(ellipse 60% 70% at 50% 40%, #000 35%, transparent 75%)", WebkitMaskImage: "radial-gradient(ellipse 60% 70% at 50% 40%, #000 35%, transparent 75%)" }}></div>
      </div>

      {/* Header */}
      <div style={{ padding: "22px 36px 14px", position: "relative", zIndex: 1 }}>
        <div style={{ display: "flex", alignItems: "center", gap: 12, marginBottom: 4 }}>
          <div style={{ position: "relative", width: 40, height: 40, borderRadius: 12, background: `linear-gradient(135deg, ${current.color}, #6366f1)`, display: "flex", alignItems: "center", justifyContent: "center", boxShadow: `0 8px 24px -8px ${current.color}` }}>
            <div style={{ position: "absolute", inset: 0, borderRadius: 12, background: "conic-gradient(from 0deg, transparent, rgba(255,255,255,.3), transparent)", animation: "spin 3s linear infinite", opacity: .6 }}></div>
            <I.Sparkles size={20} style={{ color: "#fff", position: "relative" }} />
          </div>
          <div style={{ flex: 1 }}>
            <div style={{ fontSize: 22, fontWeight: 700, letterSpacing: "-0.025em", color: "#fff" }}>全球 AI 助手</div>
            <div style={{ fontSize: 12, color: "rgba(229,232,239,.6)" }}>接入 6 个顶级大模型 · 你永远用得到此刻最聪明的那个大脑</div>
          </div>
          <div style={{ display: "flex", alignItems: "center", gap: 6, padding: "6px 12px", borderRadius: 999, background: "rgba(16,185,129,.15)", border: "1px solid rgba(16,185,129,.3)", fontSize: 11.5, color: "#6ee7b7" }}>
            <span style={{ width: 6, height: 6, borderRadius: 999, background: "#10b981" }}></span>
            全部模型在线
          </div>
        </div>
      </div>

      {/* Body */}
      <div style={{ flex: 1, display: "grid", gridTemplateColumns: "280px 1fr", gap: 0, padding: "0 36px", minHeight: 0, position: "relative", zIndex: 1 }}>
        {/* Model constellation */}
        <div style={{ paddingRight: 18, paddingTop: 8, display: "flex", flexDirection: "column", gap: 8, minHeight: 0, overflowY: "auto" }} className="scroll-y-dark">
          <div style={{ fontSize: 10.5, color: "rgba(229,232,239,.5)", textTransform: "uppercase", letterSpacing: "0.14em", margin: "0 4px 6px", fontWeight: 600 }}>◆ 模型星座</div>
          {MOCK.globalAI.map((m) => {
            const active = model === m.id;
            return (
              <button key={m.id} onClick={() => setModel(m.id)}
                style={{
                  position: "relative", display: "flex", alignItems: "flex-start", gap: 10, padding: 12, borderRadius: 12,
                  background: active ? `linear-gradient(135deg, ${m.color}33, rgba(99,102,241,.18))` : "rgba(255,255,255,.04)",
                  border: "1px solid " + (active ? `${m.color}88` : "rgba(255,255,255,.07)"),
                  textAlign: "left", overflow: "hidden",
                  boxShadow: active ? `0 8px 24px -8px ${m.color}88, inset 0 0 0 1px ${m.color}33` : "none",
                  transition: "all .25s",
                }}
                onMouseEnter={(e) => { if (!active) { e.currentTarget.style.background = "rgba(255,255,255,.08)"; e.currentTarget.style.borderColor = "rgba(255,255,255,.14)"; } }}
                onMouseLeave={(e) => { if (!active) { e.currentTarget.style.background = "rgba(255,255,255,.04)"; e.currentTarget.style.borderColor = "rgba(255,255,255,.07)"; } }}
              >
                {active && <div style={{ position: "absolute", top: 8, right: 8, fontSize: 10, color: m.color, display: "inline-flex", alignItems: "center", gap: 3 }}>
                  <span style={{ width: 5, height: 5, borderRadius: 999, background: m.color, boxShadow: `0 0 8px ${m.color}` }}></span>使用中
                </div>}
                <div style={{ width: 34, height: 34, borderRadius: 10, background: `linear-gradient(135deg, ${m.color}, ${m.color}88)`, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 13, fontWeight: 800, color: "#fff", flexShrink: 0, boxShadow: `0 4px 12px -4px ${m.color}` }}>{m.name[0]}</div>
                <div style={{ flex: 1, minWidth: 0 }}>
                  <div style={{ fontSize: 12.5, fontWeight: 600, color: "#fff" }}>{m.name}</div>
                  <div style={{ fontSize: 10, color: "rgba(229,232,239,.55)", marginTop: 1 }}>{m.vendor}</div>
                  <div style={{ display: "flex", flexWrap: "wrap", gap: 3, marginTop: 6 }}>
                    {m.tags.map((t, j) => (
                      <span key={j} style={{ padding: "1px 6px", borderRadius: 4, background: active ? `${m.color}33` : "rgba(255,255,255,.06)", fontSize: 9.5, color: active ? "#fff" : "rgba(229,232,239,.7)" }}>{t}</span>
                    ))}
                  </div>
                </div>
              </button>
            );
          })}
          <div style={{ marginTop: 6, padding: 12, borderRadius: 12, background: "rgba(99,102,241,.08)", border: "1px dashed rgba(99,102,241,.3)", fontSize: 11, color: "rgba(229,232,239,.7)", lineHeight: 1.55 }}>
            <div style={{ fontSize: 11.5, fontWeight: 600, color: "#c4b5fd", marginBottom: 4 }}>💡 智能路由</div>
            让 OpenClaw 自动为每个问题分配最合适的模型
          </div>
        </div>

        {/* Chat area */}
        <div style={{ display: "flex", flexDirection: "column", minHeight: 0, paddingLeft: 24 }}>
          <div ref={scrollRef} className="scroll-y-dark" style={{ flex: 1, overflowY: "auto", padding: "16px 0" }}>
            <div style={{ maxWidth: 760, margin: "0 auto", display: "flex", flexDirection: "column", gap: 20 }}>
              {messages.map((m, i) => {
                const mm = m.model ? MOCK.globalAI.find((x) => x.id === m.model) : current;
                return (
                  <div key={i} className="fade-in" style={{ display: "flex", gap: 12, flexDirection: m.role === "user" ? "row-reverse" : "row" }}>
                    <div style={{ width: 32, height: 32, borderRadius: 10, flexShrink: 0, background: m.role === "user" ? "rgba(255,255,255,.1)" : `linear-gradient(135deg, ${mm.color}, ${mm.color}88)`, color: "#fff", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 12, fontWeight: 700, boxShadow: m.role === "user" ? "none" : `0 4px 12px -4px ${mm.color}` }}>
                      {m.role === "user" ? "我" : mm.name[0]}
                    </div>
                    <div style={{ maxWidth: 620, padding: "12px 16px", borderRadius: 14, background: m.role === "user" ? "linear-gradient(135deg,#2f6feb,#6366f1)" : "rgba(255,255,255,.06)", backdropFilter: "blur(12px)", color: "#e5e8ef", fontSize: 13.5, lineHeight: 1.65, whiteSpace: "pre-wrap", border: m.role === "assistant" ? "1px solid rgba(255,255,255,.08)" : "none", boxShadow: m.role === "user" ? "0 8px 24px -12px rgba(47,111,235,.7)" : "none" }}>
                      {m.content.split(/(\*\*[^*]+\*\*)/).map((chunk, j) => chunk.startsWith("**") && chunk.endsWith("**") ? <strong key={j} style={{ color: "#fff" }}>{chunk.slice(2, -2)}</strong> : <span key={j}>{chunk}</span>)}
                      {m.streaming && <span style={{ display: "inline-block", width: 7, height: 14, background: "#fff", verticalAlign: "-2px", marginLeft: 3, animation: "blink 1s infinite" }}></span>}
                    </div>
                  </div>
                );
              })}
              {messages.length === 1 && (
                <div style={{ marginTop: 8, display: "grid", gridTemplateColumns: "repeat(2, 1fr)", gap: 8, maxWidth: 560, alignSelf: "flex-start" }}>
                  {quickAsk.map((q, i) => (
                    <button key={i} onClick={() => send(q.q)} style={{
                      padding: "12px 14px", background: "rgba(255,255,255,.04)", border: "1px solid rgba(255,255,255,.08)",
                      borderRadius: 12, textAlign: "left", display: "flex", alignItems: "center", gap: 10, transition: "all .2s",
                    }}
                      onMouseEnter={(e) => { e.currentTarget.style.background = "rgba(255,255,255,.08)"; e.currentTarget.style.borderColor = q.c + "66"; }}
                      onMouseLeave={(e) => { e.currentTarget.style.background = "rgba(255,255,255,.04)"; e.currentTarget.style.borderColor = "rgba(255,255,255,.08)"; }}
                    >
                      <div style={{ width: 26, height: 26, borderRadius: 7, background: q.c + "22", color: q.c, display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>{q.ic}</div>
                      <div style={{ fontSize: 12.5, color: "#e5e8ef", fontWeight: 500 }}>{q.t}</div>
                    </button>
                  ))}
                </div>
              )}
            </div>
          </div>
          <div style={{ padding: "12px 0 20px" }}>
            <div style={{ maxWidth: 760, margin: "0 auto", background: "rgba(17,22,45,.7)", backdropFilter: "blur(20px)", border: "1px solid rgba(255,255,255,.1)", borderRadius: 18, padding: 4, boxShadow: "0 24px 60px -20px rgba(0,0,0,.6)" }}>
              <div style={{ padding: "14px 16px 10px" }}>
                <textarea value={text} onChange={(e) => setText(e.target.value)} rows={1}
                  onKeyDown={(e) => { if (e.key === "Enter" && !e.shiftKey) { e.preventDefault(); send(); } }}
                  placeholder={`用 ${current.name} 聊点什么 · Shift+Enter 换行`}
                  style={{ width: "100%", background: "transparent", border: 0, resize: "none", color: "#fff", fontSize: 14, fontFamily: "inherit", minHeight: 22, lineHeight: 1.55 }}
                />
              </div>
              <div style={{ display: "flex", alignItems: "center", gap: 6, padding: "8px 12px", borderTop: "1px solid rgba(255,255,255,.08)" }}>
                <button style={darkChipBtn(false)} title="上传文件"><I.Paperclip size={13} />文件</button>
                <button style={darkChipBtn(false)} title="上传图片"><I.Image size={13} />图片</button>
                <button onClick={() => setOnline(!online)} style={darkChipBtn(online)}><I.Globe size={13} />联网</button>
                <button onClick={() => setDeep(!deep)} style={darkChipBtn(deep)}><I.Brain size={13} />深度思考</button>
                <div style={{ flex: 1 }}></div>
                <button onClick={() => send()} style={{ width: 34, height: 34, borderRadius: 10, background: text.trim() ? `linear-gradient(135deg, ${current.color}, #6366f1)` : "rgba(255,255,255,.08)", color: "#fff", display: "flex", alignItems: "center", justifyContent: "center", boxShadow: text.trim() ? `0 6px 18px -6px ${current.color}` : "none", transition: "all .2s" }}><I.ArrowUp size={15} stroke={2.25} /></button>
              </div>
            </div>
          </div>
        </div>
      </div>

      <style>{`
        @keyframes blink { 0%,100% { opacity: 1; } 50% { opacity: .2; } }
        .scroll-y-dark::-webkit-scrollbar { width: 8px; height: 8px; }
        .scroll-y-dark::-webkit-scrollbar-thumb { background: rgba(255,255,255,.12); border-radius: 999px; }
      `}</style>
    </div>
  );
}

function darkChipBtn(active) {
  return {
    display: "inline-flex", alignItems: "center", gap: 5, padding: "6px 11px", borderRadius: 999,
    background: active ? "rgba(99,102,241,.25)" : "rgba(255,255,255,.06)",
    border: "1px solid " + (active ? "rgba(139,92,246,.5)" : "rgba(255,255,255,.08)"),
    fontSize: 11.5, color: active ? "#c4b5fd" : "rgba(229,232,239,.75)",
    fontWeight: 500, transition: "all .2s",
  };
}

window.OfficePage = OfficePage;
window.GlobalAIPage = GlobalAIPage;
