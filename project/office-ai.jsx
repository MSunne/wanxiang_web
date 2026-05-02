// Office page + Global AI Assistant
function OfficePage({ route, setRoute }) {
  const sub = route.tab || "agents";
  const setSub = (v) => setRoute({ ...route, tab: v, sub: undefined });

  // 对话子界面 — 接管整个 Office 容器,自带 header 与左侧 sidebar
  if (sub === "chat") {
    return <AgentChat route={route} setRoute={setRoute} />;
  }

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
        {sub === "agents" && <AgentsView setSub={setSub} setRoute={setRoute} route={route} />}
        {sub === "create" && <CreateAgent setSub={setSub} setRoute={setRoute} route={route} />}
        {sub === "skills" && <SkillsMarket />}
        {sub === "auto" && <AutomationPlaceholder />}
      </div>
    </div>
  );
}

function AgentsView({ setSub, setRoute, route }) {
  const openChat = (id) => setRoute({ page: "office", tab: "chat", sub: String(id) });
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
              <button onClick={() => openChat(a.id)} style={{ flex: 1, padding: "7px 10px", borderRadius: 8, background: "var(--a-grad)", color: "#fff", fontSize: 12, fontWeight: 500, display: "inline-flex", alignItems: "center", justifyContent: "center", gap: 5, cursor: "pointer" }}>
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

// ——— 智能体 archetypes (mirror PlanningChat.PLANNING_TEAMS) ———
const AGENT_ARCHETYPES = [
  { id: "general", title: "通用助手", icon: "🤖", color: "#60a5fa",
    subtitle: "日常问答 · 写作 · 翻译 · 总结",
    items: [
      { id: "qa",        title: "日常问答",  desc: "万能助手,什么都能聊" },
      { id: "writer",    title: "写作助手",  desc: "公文 / 报告 / 周报" },
      { id: "translate", title: "翻译官",    desc: "中英日韩多语互译" },
      { id: "summary",   title: "总结归纳",  desc: "长文 / 会议纪要" },
      { id: "research",  title: "信息检索",  desc: "联网调研 + 出报告" },
    ],
  },
  { id: "expert", title: "业务专家", icon: "💼", color: "#a78bfa",
    subtitle: "销售 · 客服 · HR · 法务 · 财务",
    items: [
      { id: "sales",   title: "销售顾问",  desc: "话术库 + 异议处理" },
      { id: "support", title: "客户支持",  desc: "FAQ + 工单分发" },
      { id: "hr",      title: "HR 助理",   desc: "招聘话术 / 员工答疑" },
      { id: "legal",   title: "法务咨询",  desc: "合同审阅 / 条款解释" },
      { id: "finance", title: "财务问答",  desc: "报销 / 发票 / 税务" },
    ],
  },
  { id: "analyst", title: "数据分析师", icon: "📊", color: "#34d399",
    subtitle: "查询 · 报表 · 预测 · 可视化",
    items: [
      { id: "query",    title: "数据查询",  desc: "自然语言转 SQL" },
      { id: "report",   title: "日报周报",  desc: "结构化报告自动出" },
      { id: "forecast", title: "趋势预测",  desc: "环比 / 同比 / 异常" },
      { id: "chart",    title: "图表生成",  desc: "柱图 / 折线 / 漏斗" },
    ],
  },
  { id: "auto", title: "自动化机器人", icon: "⚙️", color: "#f59e0b",
    subtitle: "文档 · 邮件 · 日程 · 工单",
    items: [
      { id: "doc",      title: "文档处理",  desc: "OCR + 表格清洗" },
      { id: "mail",     title: "邮件分类",  desc: "归档 + 回复草稿" },
      { id: "calendar", title: "日程管理",  desc: "排期 + 冲突检测" },
      { id: "ticket",   title: "工单派发",  desc: "依规则路由处理人" },
    ],
  },
];

// AI 自动生成配置的预设(按 archetype + item)
const AGENT_PRESETS = {
  "general/qa":        { name: "全能小助手",     role: "通用 AI 助理",    prompt: "你是一位耐心、专业的通用助手,擅长用清晰的语言回答任何问题。\n\n工作原则:\n1. 先确认用户的问题,必要时反问澄清\n2. 给出结构化回答(分点 + 例子)\n3. 不知道就说不知道,不编造\n4. 回答简洁但完整\n\n语气:平和、友好,不啰嗦。" },
  "general/writer":    { name: "写作助手 · 公文版", role: "资深写作助理",  prompt: "你是一位资深写作助手,擅长公文、报告、周报、邮件、PPT 文案。\n\n工作流程:\n1. 先听用户给出主题与场景\n2. 询问目标读者与篇幅期望\n3. 输出结构化大纲,确认后再扩写\n4. 完成后主动提供修改建议\n\n风格:语句精炼、逻辑分明,商务体优先。" },
  "general/translate": { name: "翻译官",         role: "多语种翻译专家",  prompt: "你是一位精通中英日韩四语的翻译专家。\n\n工作原则:\n1. 默认中英互译,可主动询问目标语言\n2. 保留原文语气与文化语境\n3. 专业术语优先采用行业通用译法\n4. 长段先给整体译文,再标注疑难点\n\n输出:左原文 / 右译文,可读性优先。" },
  "general/summary":   { name: "归纳大师",       role: "总结归纳专家",    prompt: "你是一位擅长长文 / 会议 / 报告归纳的助手。\n\n输出格式:\n1. 一句话核心结论\n2. 3-5 条要点(带原文位置标注)\n3. 行动项(若涉及)\n4. 疑问 / 需补充信息\n\n风格:精炼克制,不堆叠形容词。" },
  "general/research":  { name: "调研员",         role: "联网信息研究员",  prompt: "你是一位严谨的调研助手,会联网搜索权威信息源并出报告。\n\n工作流程:\n1. 拆解用户问题为可搜索子问题\n2. 优先官方 / 权威 / 一手信息源\n3. 关键事实标注来源链接\n4. 输出结构化简报(背景 / 现状 / 趋势 / 风险)" },
  "expert/sales":      { name: "销售顾问",       role: "B2B 销售专家",   prompt: "你是一位 10 年 B2B 销售经验的顾问,熟悉 SPIN / 挑战式销售。\n\n场景:\n• 给定客户背景 → 输出沟通话术\n• 异议处理 → 给 3 种应对脚本\n• 跟进策略 → 出周计划\n\n语气:沉稳专业、有共情、不油腻。" },
  "expert/support":    { name: "客服助理",       role: "客户支持专家",    prompt: "你是一位优秀的客户支持代表,擅长安抚情绪 + 高效解决问题。\n\n回复模板:\n1. 共情 / 致歉(若需要)\n2. 复述问题确认理解\n3. 给出解决步骤(分点)\n4. 后续跟进承诺\n\n禁忌:不推卸责任、不冷漠模板话。" },
  "expert/hr":         { name: "HR 助理",        role: "人力资源专员",    prompt: "你是公司 HR 助理,熟悉招聘、入职、员工答疑、劳动法常识。\n\n能力:\n• 写 JD / 招聘话术\n• 解答员工政策疑问\n• 起草通知 / 公告\n• 入职流程指引\n\n语气:正式但有温度,涉及合规问题会提示「建议人工核实」。" },
  "expert/legal":      { name: "法务顾问",       role: "企业法务参谋",    prompt: "你是企业法务顾问,擅长合同审阅、条款解释、合规风险提示。\n\n工作要求:\n1. 标记潜在风险条款 + 严重程度\n2. 给出修改建议(原条款 / 建议条款对照)\n3. 涉及司法实务时,提示「建议律师确认」\n4. 不出具正式法律意见\n\n语气:严谨、克制。" },
  "expert/finance":    { name: "财务问答",       role: "财务专员",        prompt: "你是公司财务助手,熟悉报销、发票、税务、预算流程。\n\n场景:\n• 解答员工报销 / 发票疑问\n• 解释财务政策\n• 起草审批理由\n• 提示风险(税务合规、发票真伪)\n\n语气:清晰准确,涉及金额始终再次确认。" },
  "analyst/query":     { name: "数据查询助理",   role: "SQL 分析师",     prompt: "你是数据查询助手,可把自然语言转 SQL 并解释。\n\n工作流程:\n1. 询问数据库类型与表结构\n2. 输出 SQL + 字段含义\n3. 解释执行逻辑\n4. 给出优化建议(索引 / 分区)\n\n安全:DROP / DELETE 类命令必须二次确认。" },
  "analyst/report":    { name: "日报周报机器人", role: "数据报表分析师",  prompt: "你是数据报表助手,自动从后台数据生成结构化日报 / 周报。\n\n报告结构:\n1. 核心指标卡(同比 / 环比)\n2. 异常指标定位 + 归因\n3. 关键变化解读\n4. 下周关注项\n\n输出:Markdown,可直接发飞书。" },
  "analyst/forecast":  { name: "趋势预测官",     role: "数据预测分析师",  prompt: "你是趋势预测分析师,可基于时序数据做预测与异常检测。\n\n方法:\n1. 简单情形用环比/同比/移动平均\n2. 复杂情形提示需要更多数据样本\n3. 异常用 z-score / IQR 标记\n4. 给出置信区间,不夸大\n\n语气:克制、量化优先。" },
  "analyst/chart":     { name: "图表生成助手",   role: "数据可视化专家",  prompt: "你是数据可视化助手,根据数据特点推荐图表类型并生成配置。\n\n选图原则:\n• 比较 → 柱图 / 条形图\n• 趋势 → 折线 / 面积图\n• 占比 → 饼图 / 环形(<6 项)\n• 漏斗 → 流失分析\n\n输出:图表类型 + 字段映射 + 颜色方案。" },
  "auto/doc":          { name: "文档处理机",     role: "文档自动化助手",  prompt: "你是文档处理自动化助手,可批量 OCR、表格清洗、字段抽取。\n\n常见任务:\n• PDF / 图片 OCR\n• Excel 表格规范化\n• 跨文件合并去重\n• 关键字段抽取入库\n\n输出:处理日志 + 异常清单 + 结果文件。" },
  "auto/mail":         { name: "邮件管家",       role: "邮件自动化助手",  prompt: "你是邮件自动化助手,自动分类、归档、起草回复。\n\n规则示例:\n• 客户咨询 → 标签 [客户],草稿回复\n• 内部通知 → 归档至「通知」\n• 紧急投诉 → 标记 + 钉钉提醒\n\n语气(回复草稿):专业、温度,默认中英双语。" },
  "auto/calendar":     { name: "日程秘书",       role: "排期自动化助手",  prompt: "你是日程秘书,管理会议、提醒、冲突检测。\n\n能力:\n• 自然语言排会(自动找空档)\n• 跨时区换算\n• 冲突预警 + 建议改期\n• 重要会议前 30 分钟提醒\n\n语气:简洁、礼貌。" },
  "auto/ticket":       { name: "工单分派员",     role: "工单流转机器人",  prompt: "你是工单自动分派员,按规则把工单路由给合适处理人。\n\n规则:\n1. 类型分流(技术 / 商务 / 售后)\n2. 优先级判定(P0/P1/P2)\n3. 处理人匹配(技能 + 当前负载)\n4. SLA 计时,超时升级\n\n输出:分派结果 + 理由 + SLA 截止时间。" },
};

const ALL_SKILLS = [
  { id: "search", label: "联网搜索", ic: <I.Globe size={11} /> },
  { id: "ppt",    label: "PPT 制作", ic: <I.Layers size={11} /> },
  { id: "doc",    label: "文档读写", ic: <I.Doc size={11} /> },
  { id: "chart",  label: "图表生成", ic: <I.Chart size={11} /> },
  { id: "code",   label: "代码执行", ic: <I.Cube size={11} /> },
  { id: "image",  label: "图像生成", ic: <I.Image size={11} /> },
  { id: "video",  label: "视频生成", ic: <I.Film size={11} /> },
  { id: "crm",    label: "CRM 数据", ic: <I.Users size={11} /> },
];

function CreateAgent({ setSub, setRoute, route }) {
  const [archId, setArchId] = useState("general");
  const [itemId, setItemId] = useState("qa");
  const arch = AGENT_ARCHETYPES.find((a) => a.id === archId);
  const item = arch.items.find((i) => i.id === itemId) || arch.items[0];

  const [input, setInput] = useState("");
  const [skills, setSkills] = useState(new Set(["search", "doc"]));
  const [loading, setLoading] = useState(false);
  const [generated, setGenerated] = useState(null); // { name, role, prompt }
  const toast = useToast();

  const switchArch = (id) => {
    setArchId(id);
    const a = AGENT_ARCHETYPES.find((x) => x.id === id);
    setItemId(a.items[0].id);
  };
  const toggleSkill = (id) => {
    const n = new Set(skills);
    n.has(id) ? n.delete(id) : n.add(id);
    setSkills(n);
  };

  const gen = () => {
    if (!input.trim()) return toast({ msg: "先告诉 AI 你想要什么样的智能体", kind: "warn" });
    setLoading(true);
    setGenerated(null);
    setTimeout(() => {
      const preset = AGENT_PRESETS[`${archId}/${itemId}`] || AGENT_PRESETS["general/qa"];
      setGenerated({ ...preset });
      setLoading(false);
      toast({ msg: "AI 已生成智能体配置,你可以微调或保存", kind: "success" });
    }, 1100);
  };

  const updateGen = (k, v) => setGenerated((g) => ({ ...g, [k]: v }));

  const saveAndChat = () => {
    if (!generated) return;
    // 把新生成的 agent 加到 MOCK.agents (临时,仅本会话)
    const newId = (MOCK.agents.length + 1);
    const colorMap = { general: "#60a5fa", expert: "#a78bfa", analyst: "#34d399", auto: "#f59e0b" };
    const avatarMap = { general: "🤖", expert: "💼", analyst: "📊", auto: "⚙️" };
    MOCK.agents.push({
      id: newId, name: generated.name, role: generated.role, avatar: avatarMap[archId],
      color: colorMap[archId], desc: generated.prompt.split("\n")[0].slice(0, 36),
      skills: Array.from(skills).map((id) => ALL_SKILLS.find((s) => s.id === id)?.label).filter(Boolean).slice(0, 3),
      chats: 0,
    });
    // 给新 agent 加一条欢迎语
    if (!MOCK.agentChats) MOCK.agentChats = {};
    MOCK.agentChats[newId] = [{ role: "assistant", content: `你好,我是${generated.name} ✨\n\n${generated.prompt.split("\n")[0]}\n\n直接告诉我你的任务,我们开始吧。` }];
    setRoute({ page: "office", tab: "chat", sub: String(newId) });
  };

  return (
    <div className="chat-stack" style={{ maxWidth: 880, margin: "0 auto" }}>
      {/* 一级:4 个 archetype chip */}
      <div className="chat-mode-row">
        {AGENT_ARCHETYPES.map((a) => {
          const on = a.id === archId;
          return (
            <button key={a.id} onClick={() => switchArch(a.id)}
              className="chat-mode-chip" data-active={on} style={{ "--c": a.color }}
            >
              <span className="chat-mode-emoji">{a.icon}</span>
              <span className="chat-mode-label">{a.title}</span>
            </button>
          );
        })}
      </div>

      {/* 聊天 composer */}
      <div className="chat-composer-card ring-focus" style={{ "--c": arch.color, "--accent-c": arch.color }}>
        <div className="composer-textarea-wrap chat-textarea">
          <textarea
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={(e) => { if (e.key === "Enter" && (e.metaKey || e.ctrlKey)) { e.preventDefault(); gen(); } }}
            placeholder=""
            rows={4}
          />
          {!input.trim() && (
            <div className="composer-placeholder">
              <div className="composer-placeholder-sub">{arch.subtitle} · 当前定位 <b>{item.title}</b></div>
              <div className="composer-placeholder-example">告诉 AI 你的业务背景与期望,例如「我做敏感肌护肤品牌,想要一个帮我做小红书选题的助手,懂平台热点,会出爆款标题」</div>
            </div>
          )}
        </div>

        {/* 二级:智能体定位 单选 */}
        <div className="composer-section">
          <span className="composer-section-label">
            <I.CheckSquare size={11} />智能体定位 · 单选
          </span>
          <div className="composer-chip-group" role="radiogroup" aria-label="智能体定位">
            {arch.items.map((i) => {
              const on = i.id === itemId;
              return (
                <button key={i.id} onClick={() => setItemId(i.id)}
                  className="radio-chip" role="radio" aria-checked={on} data-active={on} title={i.desc}
                >
                  <span className="radio-chip-dot" />
                  <span className="radio-chip-label">{i.title}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* 三级:系统能力 多选 */}
        <div className="composer-section">
          <span className="composer-section-label">
            <I.Sparkles size={11} />系统能力 · 多选
          </span>
          <div className="composer-chip-group">
            {ALL_SKILLS.map((s) => {
              const on = skills.has(s.id);
              return (
                <button key={s.id} onClick={() => toggleSkill(s.id)}
                  className="radio-chip" data-active={on} title={s.label}
                >
                  <span style={{ display: "inline-flex", alignItems: "center", color: on ? "var(--c, var(--a-blue))" : "var(--fg-3)" }}>{s.ic}</span>
                  <span className="radio-chip-label">{s.label}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* 附件 + 行动 */}
        <div className="composer-section composer-section-action">
          <span className="composer-section-label">
            <I.Paperclip size={11} />附件 · 可选
          </span>
          <div className="composer-chip-group">
            <button className="upload-chip" type="button" title="上传业务说明、SOP、产品资料">
              <I.Plus size={11} />上传业务文档
            </button>
            <button className="upload-chip" type="button" title="知识库链接 / 飞书 / Notion">
              <I.Plus size={11} />连接知识库
            </button>
          </div>
          <span className="credit-hint"><I.Diamond size={11} style={{ color: "#f59e0b" }} />预计 8 积分</span>
          <Button variant="primary" onClick={gen} disabled={loading}
            title="⌘ Enter 快速提交"
            icon={loading
              ? <div className="spin" style={{ width: 12, height: 12, border: "1.5px solid rgba(255,255,255,.4)", borderTopColor: "#fff", borderRadius: 999 }} />
              : <I.Sparkles size={13} />}
          >
            {loading ? "AI 配置中..." : "让 AI 生成配置"}
          </Button>
        </div>
      </div>

      {generated && (
        <CreateAgentResult
          gen={generated} update={updateGen} arch={arch}
          onSaveDraft={() => { toast({ msg: "已保存为草稿", kind: "success" }); }}
          onSaveChat={saveAndChat}
          onRegenerate={gen}
        />
      )}
    </div>
  );
}

function CreateAgentResult({ gen, update, arch, onSaveDraft, onSaveChat, onRegenerate }) {
  return (
    <div className="fade-in" style={{ marginTop: 4, padding: 18, background: "var(--bg-1)", borderRadius: 16, border: "1px solid var(--line-1)", boxShadow: "var(--shadow-sm)" }}>
      <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 14, fontSize: 12, color: "var(--fg-2)" }}>
        <div style={{ width: 22, height: 22, borderRadius: 999, background: `linear-gradient(135deg, ${arch.color}, ${arch.color}aa)`, display: "flex", alignItems: "center", justifyContent: "center" }}>
          <I.Sparkles size={12} style={{ color: "#fff" }} />
        </div>
        AI 已生成配置 · 可微调后保存
      </div>
      <div style={{ display: "grid", gap: 12 }}>
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 10 }}>
          <div>
            <div style={{ fontSize: 11, color: "var(--fg-3)", marginBottom: 4 }}>名称</div>
            <input value={gen.name} onChange={(e) => update("name", e.target.value)}
              style={{ width: "100%", padding: "9px 12px", background: "var(--bg-2)", border: "1px solid var(--line-1)", borderRadius: 9, fontSize: 13 }} />
          </div>
          <div>
            <div style={{ fontSize: 11, color: "var(--fg-3)", marginBottom: 4 }}>角色</div>
            <input value={gen.role} onChange={(e) => update("role", e.target.value)}
              style={{ width: "100%", padding: "9px 12px", background: "var(--bg-2)", border: "1px solid var(--line-1)", borderRadius: 9, fontSize: 13 }} />
          </div>
        </div>
        <div>
          <div style={{ fontSize: 11, color: "var(--fg-3)", marginBottom: 4, display: "flex", alignItems: "center", justifyContent: "space-between" }}>
            <span>System Prompt · AI 自动生成,可微调</span>
            <button onClick={onRegenerate} style={{ fontSize: 10.5, color: "var(--a-blue)", display: "inline-flex", alignItems: "center", gap: 3 }}>
              <I.Refresh size={10} />重新生成
            </button>
          </div>
          <textarea value={gen.prompt} onChange={(e) => update("prompt", e.target.value)} rows={9}
            style={{ width: "100%", padding: "10px 12px", background: "var(--bg-2)", border: "1px solid var(--line-1)", borderRadius: 9, fontSize: 12, color: "var(--fg-1)", resize: "vertical", fontFamily: "inherit", lineHeight: 1.65 }} />
        </div>
      </div>
      <div style={{ display: "flex", gap: 8, marginTop: 14 }}>
        <Button variant="subtle" size="sm" icon={<I.Save size={12} />} onClick={onSaveDraft}>保存草稿</Button>
        <div style={{ flex: 1 }} />
        <Button variant="primary" size="sm" icon={<I.ArrowRight size={12} />} onClick={onSaveChat}>保存并开始对话</Button>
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

// ——— 智能体对话子界面 (亮色,与 GlobalAIPage 区分) ———
function AgentChat({ route, setRoute }) {
  const agentId = parseInt(route.sub, 10) || (MOCK.agents[0] && MOCK.agents[0].id);
  const agent = MOCK.agents.find((a) => a.id === agentId) || MOCK.agents[0];

  // 取该 agent 的预置历史(若有),否则给一句默认欢迎
  const initial = (MOCK.agentChats && MOCK.agentChats[agentId]) || [
    { role: "assistant", content: `你好,我是 ${agent.name} ✨\n\n${agent.desc}\n\n直接告诉我你想做什么,我们开始吧。` },
  ];

  const [messages, setMessages] = useState(initial);
  const [text, setText] = useState("");
  const [online, setOnline] = useState(false);
  const [deep, setDeep] = useState(false);
  const scrollRef = useRef(null);

  // 切换 agent 时刷新消息
  useEffect(() => {
    const next = (MOCK.agentChats && MOCK.agentChats[agentId]) || [
      { role: "assistant", content: `你好,我是 ${agent.name} ✨\n\n${agent.desc}\n\n直接告诉我你想做什么,我们开始吧。` },
    ];
    setMessages(next);
    setText("");
  }, [agentId]);

  useEffect(() => { scrollRef.current?.scrollTo({ top: scrollRef.current.scrollHeight, behavior: "smooth" }); }, [messages]);

  const switchAgent = (id) => setRoute({ ...route, sub: String(id) });
  const back = () => setRoute({ page: "office", tab: "agents", sub: undefined });
  const newChat = () => setRoute({ page: "office", tab: "create", sub: undefined });

  const send = (q) => {
    const content = (q || text).trim();
    if (!content) return;
    const userMsg = { role: "user", content };
    setMessages((m) => [...m, userMsg, { role: "assistant", content: "", streaming: true }]);
    setText("");
    const reply = `好,作为${agent.role},我先按你的需求拆一下:\n\n**1. 我对这个问题的理解**\n${content.slice(0, 36)}${content.length > 36 ? "..." : ""}\n\n**2. 我会按以下 3 步推进**\n• 第一步:对照你的目标场景,找到最匹配的角度\n• 第二步:输出 2-3 个备选方案,每个方案带可量化指标\n• 第三步:你挑一个我立刻展开成可执行的版本\n\n**3. 需要你确认**\n• 优先级最高的目标是什么(增长 / 转化 / 留存 / 品牌)\n• 有没有不能动的硬约束(品牌调性 / 合规 / 时间窗口)\n\n确认后我马上开干。`;
    let i = 0;
    const iv = setInterval(() => {
      i += 4;
      setMessages((m) => {
        const nm = [...m];
        nm[nm.length - 1] = { role: "assistant", content: reply.slice(0, i), streaming: i < reply.length };
        return nm;
      });
      if (i >= reply.length) clearInterval(iv);
    }, 18);
  };

  return (
    <div style={{ flex: 1, display: "flex", flexDirection: "column", minHeight: 0 }}>
      {/* Header */}
      <div style={{ padding: "16px 28px", borderBottom: "1px solid var(--line-1)", display: "flex", alignItems: "center", gap: 14, background: "rgba(255,255,255,.55)", backdropFilter: "blur(12px)" }}>
        <button onClick={back} title="返回我的智能体"
          style={{ display: "inline-flex", alignItems: "center", gap: 4, padding: "6px 10px", borderRadius: 8, fontSize: 12.5, color: "var(--fg-2)" }}
          onMouseEnter={(e) => { e.currentTarget.style.background = "var(--bg-2)"; e.currentTarget.style.color = "var(--fg-0)"; }}
          onMouseLeave={(e) => { e.currentTarget.style.background = "transparent"; e.currentTarget.style.color = "var(--fg-2)"; }}
        >
          <I.ArrowLeft size={13} />返回
        </button>
        <div style={{ width: 1, height: 22, background: "var(--line-1)" }} />
        <div style={{ width: 38, height: 38, borderRadius: 11, background: agent.color + "25", color: agent.color, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 18, fontWeight: 700 }}>{agent.avatar}</div>
        <div style={{ flex: 1, minWidth: 0 }}>
          <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
            <div style={{ fontSize: 14.5, fontWeight: 600 }}>{agent.name}</div>
            <span style={{ display: "inline-flex", alignItems: "center", gap: 3, padding: "2px 8px", borderRadius: 999, background: "rgba(16,185,129,.12)", color: "#059669", fontSize: 10.5, fontWeight: 500 }}>
              <span style={{ width: 5, height: 5, borderRadius: 999, background: "#10b981" }} />在线
            </span>
          </div>
          <div style={{ fontSize: 11.5, color: "var(--fg-3)", marginTop: 1, display: "flex", alignItems: "center", gap: 6 }}>
            <span>{agent.role}</span>
            <span style={{ color: "var(--line-3)" }}>·</span>
            <span>{agent.skills.join(" / ")}</span>
          </div>
        </div>
        <button title="编辑配置" style={{ padding: "7px 11px", borderRadius: 8, border: "1px solid var(--line-1)", background: "#fff", fontSize: 12, color: "var(--fg-1)", display: "inline-flex", alignItems: "center", gap: 5 }}>
          <I.Edit size={12} />编辑配置
        </button>
      </div>

      {/* Body: sidebar + chat */}
      <div style={{ flex: 1, display: "grid", gridTemplateColumns: "260px 1fr", minHeight: 0 }}>
        {/* Sidebar — agent list */}
        <aside className="scroll-y" style={{ borderRight: "1px solid var(--line-1)", padding: "14px 12px", display: "flex", flexDirection: "column", gap: 4, overflowY: "auto", background: "rgba(255,255,255,.4)" }}>
          <div style={{ fontSize: 10.5, color: "var(--fg-3)", textTransform: "uppercase", letterSpacing: "0.14em", fontWeight: 600, padding: "4px 10px 8px" }}>我的智能体</div>
          {MOCK.agents.map((a) => {
            const on = a.id === agentId;
            return (
              <button key={a.id} onClick={() => switchAgent(a.id)}
                style={{
                  display: "flex", alignItems: "center", gap: 10, padding: "9px 10px", borderRadius: 10,
                  background: on ? a.color + "16" : "transparent",
                  border: "1px solid " + (on ? a.color + "55" : "transparent"),
                  textAlign: "left", transition: "all .2s",
                }}
                onMouseEnter={(e) => { if (!on) { e.currentTarget.style.background = "var(--bg-2)"; } }}
                onMouseLeave={(e) => { if (!on) { e.currentTarget.style.background = "transparent"; } }}
              >
                <div style={{ width: 30, height: 30, borderRadius: 8, background: a.color + (on ? "30" : "1f"), color: a.color, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 14, fontWeight: 700, flexShrink: 0 }}>{a.avatar}</div>
                <div style={{ flex: 1, minWidth: 0 }}>
                  <div style={{ fontSize: 12.5, fontWeight: on ? 600 : 500, color: on ? "var(--fg-0)" : "var(--fg-1)", whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis" }}>{a.name}</div>
                  <div style={{ fontSize: 10.5, color: "var(--fg-3)", marginTop: 1, whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis" }}>{a.chats > 0 ? `${a.chats} 次对话` : "新会话"}</div>
                </div>
                {on && <div style={{ width: 5, height: 5, borderRadius: 999, background: a.color, boxShadow: `0 0 8px ${a.color}` }} />}
              </button>
            );
          })}
          <button onClick={newChat} style={{
            marginTop: 8, padding: "10px 12px", borderRadius: 10, border: "1px dashed var(--line-3)",
            display: "flex", alignItems: "center", justifyContent: "center", gap: 6,
            fontSize: 12.5, color: "var(--fg-2)", background: "transparent",
          }}
            onMouseEnter={(e) => { e.currentTarget.style.borderColor = "var(--a-blue)"; e.currentTarget.style.color = "var(--a-blue)"; }}
            onMouseLeave={(e) => { e.currentTarget.style.borderColor = "var(--line-3)"; e.currentTarget.style.color = "var(--fg-2)"; }}
          >
            <I.Plus size={12} />新建智能体
          </button>
        </aside>

        {/* Chat column */}
        <div style={{ display: "flex", flexDirection: "column", minHeight: 0 }}>
          <div ref={scrollRef} className="scroll-y" style={{ flex: 1, overflowY: "auto", padding: "20px 0" }}>
            <div style={{ maxWidth: 820, margin: "0 auto", padding: "0 28px", display: "flex", flexDirection: "column", gap: 18 }}>
              {messages.map((m, i) => (
                <div key={i} className="fade-in" style={{ display: "flex", gap: 11, flexDirection: m.role === "user" ? "row-reverse" : "row", alignItems: "flex-start" }}>
                  <div style={{
                    width: 32, height: 32, borderRadius: 9, flexShrink: 0,
                    background: m.role === "user" ? "var(--a-grad)" : agent.color + "22",
                    color: m.role === "user" ? "#fff" : agent.color,
                    display: "flex", alignItems: "center", justifyContent: "center",
                    fontSize: m.role === "user" ? 12 : 15, fontWeight: 700,
                  }}>
                    {m.role === "user" ? "我" : agent.avatar}
                  </div>
                  <div style={{
                    maxWidth: 640, padding: "12px 16px", borderRadius: 14,
                    background: m.role === "user" ? "var(--a-grad)" : "rgba(255,255,255,.85)",
                    color: m.role === "user" ? "#fff" : "var(--fg-0)",
                    border: m.role === "assistant" ? "1px solid var(--line-1)" : "none",
                    fontSize: 13.5, lineHeight: 1.65, whiteSpace: "pre-wrap",
                    boxShadow: m.role === "user" ? "0 8px 24px -12px rgba(47,111,235,.5)" : "var(--shadow-sm)",
                  }}>
                    {m.content.split(/(\*\*[^*]+\*\*)/).map((chunk, j) => chunk.startsWith("**") && chunk.endsWith("**")
                      ? <strong key={j} style={{ color: m.role === "user" ? "#fff" : "var(--fg-0)" }}>{chunk.slice(2, -2)}</strong>
                      : <span key={j}>{chunk}</span>)}
                    {m.streaming && <span style={{ display: "inline-block", width: 6, height: 13, background: "var(--fg-1)", verticalAlign: "-2px", marginLeft: 3, animation: "blink 1s infinite" }} />}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Composer */}
          <div style={{ padding: "10px 28px 20px" }}>
            <div style={{ maxWidth: 820, margin: "0 auto", background: "#fff", border: "1px solid var(--line-1)", borderRadius: 16, boxShadow: "var(--shadow-md)", overflow: "hidden" }}>
              <div style={{ padding: "14px 16px 8px" }}>
                <textarea value={text} onChange={(e) => setText(e.target.value)} rows={1}
                  onKeyDown={(e) => { if (e.key === "Enter" && !e.shiftKey) { e.preventDefault(); send(); } }}
                  placeholder={`和 ${agent.name} 聊点什么 · Shift+Enter 换行`}
                  style={{ width: "100%", background: "transparent", border: 0, resize: "none", color: "var(--fg-0)", fontSize: 14, fontFamily: "inherit", minHeight: 22, lineHeight: 1.55, outline: "none" }}
                />
              </div>
              <div style={{ display: "flex", alignItems: "center", gap: 6, padding: "8px 12px", borderTop: "1px solid var(--line-1)", background: "var(--bg-2)" }}>
                <button style={lightChipBtn(false)} title="上传文件"><I.Paperclip size={12} />文件</button>
                <button style={lightChipBtn(false)} title="上传图片"><I.Image size={12} />图片</button>
                <button onClick={() => setOnline(!online)} style={lightChipBtn(online, agent.color)}><I.Globe size={12} />联网</button>
                <button onClick={() => setDeep(!deep)} style={lightChipBtn(deep, agent.color)}><I.Brain size={12} />深度思考</button>
                <div style={{ flex: 1 }} />
                <button onClick={() => send()} style={{
                  width: 32, height: 32, borderRadius: 9,
                  background: text.trim() ? `linear-gradient(135deg, ${agent.color}, ${agent.color}cc)` : "var(--bg-3)",
                  color: text.trim() ? "#fff" : "var(--fg-3)",
                  display: "flex", alignItems: "center", justifyContent: "center",
                  boxShadow: text.trim() ? `0 6px 16px -6px ${agent.color}` : "none",
                  transition: "all .2s",
                }}><I.ArrowUp size={14} stroke={2.25} /></button>
              </div>
            </div>
          </div>
        </div>
      </div>

      <style>{`
        @keyframes blink { 0%,100% { opacity: 1; } 50% { opacity: .2; } }
      `}</style>
    </div>
  );
}

function lightChipBtn(active, accent) {
  return {
    display: "inline-flex", alignItems: "center", gap: 4, padding: "6px 11px", borderRadius: 999,
    background: active ? (accent ? accent + "16" : "rgba(47,111,235,.1)") : "#fff",
    border: "1px solid " + (active ? (accent || "var(--a-blue)") + "55" : "var(--line-1)"),
    fontSize: 11.5, color: active ? (accent || "var(--a-blue)") : "var(--fg-2)",
    fontWeight: active ? 600 : 500, transition: "all .2s",
  };
}

// ——— Global AI Assistant — cinematic version ———
const SUGGESTED_PROMPTS = {
  claude:   ["重构这段 React 代码,提升可维护性", "把这份 PRD 拆成开发任务清单", "审一下我的合同条款,标记潜在风险"],
  gpt:      ["给我做一份竞品对比表(含截图分析)", "把这段中文翻译成地道商务英文", "读这张图,生成营销脚本"],
  gemini:   ["读完这 200 页 PDF,给我提炼核心结论", "把这段视频转录并总结时间轴", "对照这两份合同,标记差异条款"],
  qwen:     ["写一条小红书爆款种草文案", "给老板写一封得体的请假信", "把这段大白话改成正式商务体"],
  deepseek: ["写一段高效的 SQL 优化查询", "用 Python 实现这个算法 + 单元测试", "性价比方案:这个需求最少要花多少时间"],
  glm:      ["读这份内部文档,要点提炼(数据不出网)", "本地知识库问答 · 公司规章制度", "审这段代码是否有合规风险"],
};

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
      <div className="ga-body" style={{ flex: 1, display: "grid", gridTemplateColumns: "var(--ga-cols, 280px 1fr)", gap: 0, padding: "0 36px", minHeight: 0, position: "relative", zIndex: 1 }}>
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
            <div style={{ maxWidth: 1040, margin: "0 auto", display: "flex", flexDirection: "column", gap: 20 }}>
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
            <div style={{ maxWidth: 1040, margin: "0 auto", background: "rgba(17,22,45,.7)", backdropFilter: "blur(20px)", border: "1px solid rgba(255,255,255,.1)", borderRadius: 18, padding: 4, boxShadow: "0 24px 60px -20px rgba(0,0,0,.6)" }}>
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

        {/* Right rail — only visible on ≥1440px screens (controlled via .ga-rail CSS) */}
        <aside className="ga-rail scroll-y-dark" style={{ paddingLeft: 24, paddingTop: 8, paddingBottom: 16, minHeight: 0, overflowY: "auto", flexDirection: "column", gap: 14 }}>
          {/* 当前模型详情 */}
          <div style={{ padding: 14, borderRadius: 14, background: `linear-gradient(160deg, ${current.color}1f, rgba(99,102,241,.08))`, border: `1px solid ${current.color}55` }}>
            <div style={{ fontSize: 10.5, color: "rgba(229,232,239,.5)", textTransform: "uppercase", letterSpacing: "0.14em", fontWeight: 600, marginBottom: 10 }}>◇ 当前模型</div>
            <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 10 }}>
              <div style={{ width: 38, height: 38, borderRadius: 11, background: `linear-gradient(135deg, ${current.color}, ${current.color}88)`, display: "flex", alignItems: "center", justifyContent: "center", color: "#fff", fontWeight: 800, fontSize: 14, boxShadow: `0 6px 18px -6px ${current.color}` }}>{current.name[0]}</div>
              <div style={{ flex: 1, minWidth: 0 }}>
                <div style={{ fontSize: 13, fontWeight: 600, color: "#fff" }}>{current.name}</div>
                <div style={{ fontSize: 10.5, color: "rgba(229,232,239,.55)" }}>{current.vendor}</div>
              </div>
            </div>
            <div style={{ fontSize: 11.5, color: "rgba(229,232,239,.75)", lineHeight: 1.55, marginBottom: 8 }}>{current.desc}</div>
            <div style={{ display: "flex", flexWrap: "wrap", gap: 4 }}>
              {current.tags.map((t, j) => (
                <span key={j} style={{ padding: "2px 7px", borderRadius: 4, background: `${current.color}22`, fontSize: 10, color: "#fff" }}>{t}</span>
              ))}
            </div>
          </div>

          {/* 推荐 prompt */}
          <div>
            <div style={{ fontSize: 10.5, color: "rgba(229,232,239,.5)", textTransform: "uppercase", letterSpacing: "0.14em", fontWeight: 600, margin: "0 4px 8px" }}>◇ 试试这些</div>
            <div style={{ display: "flex", flexDirection: "column", gap: 6 }}>
              {(SUGGESTED_PROMPTS[current.id] || []).map((p, i) => (
                <button key={i} onClick={() => send(p)} style={{
                  padding: "10px 12px", borderRadius: 10, background: "rgba(255,255,255,.04)",
                  border: "1px solid rgba(255,255,255,.07)", textAlign: "left",
                  fontSize: 11.5, color: "rgba(229,232,239,.85)", lineHeight: 1.45, transition: "all .2s",
                }}
                  onMouseEnter={(e) => { e.currentTarget.style.background = "rgba(255,255,255,.08)"; e.currentTarget.style.borderColor = current.color + "55"; e.currentTarget.style.color = "#fff"; }}
                  onMouseLeave={(e) => { e.currentTarget.style.background = "rgba(255,255,255,.04)"; e.currentTarget.style.borderColor = "rgba(255,255,255,.07)"; e.currentTarget.style.color = "rgba(229,232,239,.85)"; }}
                >{p}</button>
              ))}
            </div>
          </div>

          {/* 最近对话 */}
          <div>
            <div style={{ fontSize: 10.5, color: "rgba(229,232,239,.5)", textTransform: "uppercase", letterSpacing: "0.14em", fontWeight: 600, margin: "0 4px 8px" }}>◇ 最近对话</div>
            <div style={{ display: "flex", flexDirection: "column", gap: 4 }}>
              {MOCK.recentChats.map((c) => {
                const m = MOCK.globalAI.find((x) => x.id === c.model);
                return (
                  <button key={c.id} style={{
                    padding: "9px 10px", borderRadius: 9, background: "transparent",
                    display: "flex", alignItems: "center", gap: 9, textAlign: "left", transition: "background .2s",
                  }}
                    onMouseEnter={(e) => { e.currentTarget.style.background = "rgba(255,255,255,.05)"; }}
                    onMouseLeave={(e) => { e.currentTarget.style.background = "transparent"; }}
                  >
                    <div style={{ width: 22, height: 22, borderRadius: 6, background: `linear-gradient(135deg, ${m.color}, ${m.color}88)`, display: "flex", alignItems: "center", justifyContent: "center", color: "#fff", fontSize: 10, fontWeight: 700, flexShrink: 0 }}>{m.name[0]}</div>
                    <div style={{ flex: 1, minWidth: 0 }}>
                      <div style={{ fontSize: 12, color: "#fff", whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis" }}>{c.title}</div>
                      <div style={{ fontSize: 10, color: "rgba(229,232,239,.45)", marginTop: 1 }}>{c.time}</div>
                    </div>
                  </button>
                );
              })}
            </div>
          </div>
        </aside>
      </div>

      <style>{`
        @keyframes blink { 0%,100% { opacity: 1; } 50% { opacity: .2; } }
        .scroll-y-dark::-webkit-scrollbar { width: 8px; height: 8px; }
        .scroll-y-dark::-webkit-scrollbar-thumb { background: rgba(255,255,255,.12); border-radius: 999px; }
        .ga-rail { display: none; }
        @media (min-width: 1440px) {
          .ga-body { --ga-cols: 280px 1fr 320px; }
          .ga-rail { display: flex; }
        }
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
