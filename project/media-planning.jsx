// OpenClaw 自媒体 page —— hero + 5 段流水线 pill + 内容槽
// 内容中心/矩阵发布/数据复盘 这类列表型 tab 自动收起 hero，让出垂直空间给数据
const COMPACT_TABS = ["assets", "matrix", "analytics"];

function MediaPage({ route, setRoute, openPublish }) {
  const tab = route.tab || "factory"; // 默认进入内容工厂
  const setTab = (v) => setRoute({ ...route, tab: v, sub: undefined, sub2: undefined });
  const compact = COMPACT_TABS.includes(tab);

  return (
    <div style={{ flex: 1, display: "flex", flexDirection: "column", minHeight: 0 }}>
      <div className="scroll-y" style={{ flex: 1 }}>
        <section className={`pipeline-hero ${compact ? "compact" : ""}`}>
          {!compact && (
            <>
              <div className="hero-eyebrow">
                <span className="hero-eyebrow-dot" />
                <span>// AI · OPENCLAW · AUTOMATED MEDIA PIPELINE · 2026</span>
              </div>
              <h1>OpenClaw <span className="grad-text neon-shine">自媒体自动发布</span></h1>
              <p>从创意到分发自动化持续运转 · 支持 {MOCK.platforms.length} 个平台 · 已连接 {MOCK.accounts.filter((a) => !a.expired).length} 个账号</p>
            </>
          )}
          <PipelinePills value={tab} onChange={setTab} compact={compact} />
        </section>

        <section className={`pipeline-body ${compact ? "compact" : ""}`}>
          {tab === "planning"  && <PlanningChat   route={route} setRoute={setRoute} />}
          {tab === "factory"   && <ContentFactory route={route} setRoute={setRoute} openPublish={openPublish} />}
          {tab === "assets"    && <AssetCenter    route={route} setRoute={setRoute} openPublish={openPublish} />}
          {tab === "matrix"    && <MatrixPublish  route={route} setRoute={setRoute} />}
          {tab === "analytics" && <AnalyticsPage />}
        </section>
      </div>
    </div>
  );
}

// ——— 策划团队 数据 ———
const PLANNING_TEAMS = [
  { id: "planAI",   title: "策划 AI", icon: "🎯", color: "#a78bfa", subtitle: "账号定位 · 人设 · 选题方向",   desc: "帮你决定做什么内容、发给谁看、用什么角度更容易起量",
    items: [
      { id: "positioning", title: "账号定位", desc: "赛道 + 人群 + 发心" },
      { id: "persona",     title: "人设设计", desc: "核心方法 + 目标人群 + 价值" },
      { id: "direction",   title: "内容方向", desc: "长期稳定的内容主轴" },
      { id: "topics",      title: "爆款选题", desc: "结合热点每日 5-10 条" },
      { id: "platform",    title: "平台策略", desc: "小红书/抖音/视频号差异化" },
      { id: "competitor",  title: "竞品分析", desc: "拆解对手账号调性与节奏" },
    ]
  },
  { id: "copyAI",   title: "文案 AI", icon: "✍️", color: "#60a5fa", subtitle: "平台风格化文案与脚本",
    desc: "根据平台风格生成更适合发布的内容文案",
    items: [
      { id: "xhs",    title: "小红书文案", desc: "爆款笔记调性，强 emoji" },
      { id: "script", title: "视频脚本",   desc: "起承转合 / 钩子结构" },
      { id: "speech", title: "口播稿",     desc: "朗朗上口，有节奏感" },
      { id: "sell",   title: "带货文案",   desc: "痛点 + 价值 + 转化" },
    ]
  },
  { id: "designAI", title: "设计 AI", icon: "🎨", color: "#ec4899", subtitle: "封面 · 海报 · 商品图",
    desc: "快速生成高质量图片素材",
    items: [
      { id: "xhs-cover", title: "小红书封面", desc: "3秒抓住眼球的封面" },
      { id: "poster",    title: "海报",       desc: "活动/节日主视觉" },
      { id: "product",   title: "商品图",     desc: "电商主图 / 白底图" },
      { id: "activity",  title: "活动图",     desc: "促销 / 发布会" },
      { id: "brand",     title: "品牌视觉",   desc: "VI 一致性素材" },
      { id: "detail",    title: "详情图",     desc: "产品说明多页长图" },
    ]
  },
  { id: "opAI",     title: "运营 AI", icon: "📡", color: "#34d399", subtitle: "起号 · 起量 · 变现 SOP",
    desc: "同步最新全平台的运营策略,从起号到起量的 SOP",
    items: [
      { id: "newacc",   title: "起号 SOP",   desc: "0-1000 粉冷启动" },
      { id: "growth",   title: "起量 SOP",   desc: "1w-10w 破圈策略" },
      { id: "engage",   title: "粉丝运营",   desc: "评论/私信互动规则" },
      { id: "monetize", title: "商业变现",   desc: "广告/带货/知识付费" },
    ]
  },
];

// ——— 策划团队（聊天形态）———
function PlanningChat({ route, setRoute }) {
  const teamId = route.sub || "planAI";
  const team   = PLANNING_TEAMS.find((t) => t.id === teamId) || PLANNING_TEAMS[0];
  const itemId = route.sub2 || team.items[0].id;
  const item   = team.items.find((i) => i.id === itemId) || team.items[0];

  const [input, setInput]     = useState("");
  const [result, setResult]   = useState(null);
  const [loading, setLoading] = useState(false);
  const toast = useToast();

  // 切换团队时，sub2 在 setRoute 时清掉；input 保留以便用户连续提问
  const switchTeam = (id) => setRoute({ ...route, sub: id, sub2: undefined });
  const switchItem = (id) => setRoute({ ...route, sub: team.id, sub2: id });

  const genSample = {
    positioning: { lines: [
      { h: "赛道定位", b: "护肤成分党 · 面向敏感肌 / 初学者" },
      { h: "目标人群", b: "25-35 岁女性,月薪 8k-25k,关注成分与功效,理性消费" },
      { h: "内容发心", b: "用实验室视角拆解产品,让护肤变成一件可被验证的事" },
      { h: "核心差异", b: "同赛道多为强情绪种草,我们用「实验+数据」建立信任锚点" },
    ]},
    persona: { lines: [
      { h: "我是谁",   b: "「实验室报告」主理人 · 毕业于化学系的护肤博主" },
      { h: "核心方法", b: "每款产品拆解 pH / 成分表 / 刺激度,用家庭实验呈现" },
      { h: "帮助人群", b: "不想被营销话术忽悠的敏感肌人群" },
      { h: "实现价值", b: "让你买对适合自己的护肤品,而不是最贵的" },
    ]},
    topics: { lines: [
      { h: "#1 · 爆款预测 9.2", b: "同样的烟酰胺,为什么 SkinCeuticals 比国货贵 10 倍?" },
      { h: "#2 · 爆款预测 8.7", b: "用 pH 试纸测 30 款洁面,结果很意外" },
      { h: "#3 · 爆款预测 8.5", b: "修丽可 CE 真的过敏吗?我做了这个实验" },
      { h: "#4 · 爆款预测 8.2", b: "便宜大碗的精华液,成分对得起价格吗?" },
      { h: "#5 · 爆款预测 7.9", b: "夏天真的需要换护肤品吗?数据说话" },
    ]},
  };

  const generate = () => {
    if (!input.trim()) { toast({ msg: "请先告诉 AI 你的产品或目标", kind: "warn" }); return; }
    setLoading(true);
    setResult(null);
    setTimeout(() => {
      setResult(genSample[item.id] || genSample.topics);
      setLoading(false);
    }, 1100);
  };

  return (
    <div className="chat-stack">
      {/* 一级：4 个团队 AI 小 chip 行 */}
      <div className="chat-mode-row">
        {PLANNING_TEAMS.map((t) => {
          const on = t.id === team.id;
          return (
            <button key={t.id} onClick={() => switchTeam(t.id)}
              className="chat-mode-chip"
              data-active={on}
              style={{ "--c": t.color }}
            >
              <span className="chat-mode-emoji">{t.icon}</span>
              <span className="chat-mode-label">{t.title}</span>
            </button>
          );
        })}
      </div>

      {/* 聊天 composer */}
      <div className="chat-composer-card ring-focus" style={{ "--c": team.color, "--accent-c": team.color }}>
        <div className="composer-textarea-wrap chat-textarea">
          <textarea
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={(e) => { if (e.key === "Enter" && (e.metaKey || e.ctrlKey)) { e.preventDefault(); generate(); } }}
            placeholder=""
            rows={4}
          />
          {!input.trim() && (
            <div className="composer-placeholder">
              <div className="composer-placeholder-sub">{team.subtitle} · 当前任务 <b>{item.title}</b></div>
              <div className="composer-placeholder-example">告诉 AI 你想要什么，例如「我是一个护肤博主，主做成分党内容，想在小红书上做到 10w 粉」</div>
            </div>
          )}
        </div>

        {/* 二级：具体任务 · 单选 */}
        <div className="composer-section">
          <span className="composer-section-label">
            <I.CheckSquare size={11} />具体任务 · 单选
          </span>
          <div className="composer-chip-group" role="radiogroup" aria-label="具体任务">
            {team.items.map((i) => {
              const on = i.id === item.id;
              return (
                <button key={i.id} onClick={() => switchItem(i.id)}
                  className="radio-chip"
                  role="radio"
                  aria-checked={on}
                  data-active={on}
                  title={i.desc}
                >
                  <span className="radio-chip-dot" />
                  <span className="radio-chip-label">{i.title}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* 附件 · 可选 + 行动按钮 */}
        <div className="composer-section composer-section-action">
          <span className="composer-section-label">
            <I.Paperclip size={11} />附件 · 可选
          </span>
          <div className="composer-chip-group">
            <button className="upload-chip" type="button" title="上传产品介绍、成分表、品牌手册等">
              <I.Plus size={11} />附加产品资料
            </button>
            <button className="upload-chip" type="button" title="粘贴 2-5 个对标账号链接供 AI 参考">
              <I.Plus size={11} />导入参考账号
            </button>
          </div>
          <span className="credit-hint"><I.Diamond size={11} style={{ color: "#f59e0b" }} />预计 12 积分</span>
          <Button variant="primary" onClick={generate} disabled={loading}
            title="⌘ Enter 快速提交"
            icon={loading
              ? <div className="spin" style={{ width: 12, height: 12, border: "1.5px solid rgba(255,255,255,.4)", borderTopColor: "#fff", borderRadius: 999 }} />
              : <I.Sparkles size={13} />}
          >
            {loading ? "AI 思考中..." : "生成"}
          </Button>
        </div>
      </div>

      {result && <PlanningResult lines={result.lines} accent={team.color} setRoute={setRoute} />}
    </div>
  );
}

function PlanningResult({ lines, accent, setRoute }) {
  return (
    <div className="fade-in" style={{ marginTop: 4, padding: 18, background: "var(--bg-1)", borderRadius: 16, border: "1px solid var(--line-1)", boxShadow: "var(--shadow-sm)" }}>
      <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 12, fontSize: 12, color: "var(--fg-2)" }}>
        <div style={{ width: 22, height: 22, borderRadius: 999, background: "var(--a-grad)", display: "flex", alignItems: "center", justifyContent: "center" }}>
          <I.Sparkles size={12} style={{ color: "#fff" }} />
        </div>
        生成结果 · 点击任一条目可带入下一步
      </div>
      <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
        {lines.map((l, i) => (
          <div key={i} style={{ padding: "10px 14px", background: "var(--bg-2)", borderRadius: 10, border: "1px solid var(--line-1)" }}>
            <div style={{ fontSize: 11, color: accent, fontWeight: 600, marginBottom: 3, letterSpacing: "0.02em" }}>{l.h}</div>
            <div style={{ fontSize: 13, color: "var(--fg-0)", lineHeight: 1.55 }}>{l.b}</div>
          </div>
        ))}
      </div>
      <div style={{ display: "flex", gap: 8, marginTop: 14 }}>
        <Button variant="subtle" size="sm" icon={<I.Refresh size={12} />}>重新生成</Button>
        <Button variant="subtle" size="sm" icon={<I.Copy size={12} />}>复制全部</Button>
        <div style={{ flex: 1 }} />
        <Button variant="primary" size="sm" icon={<I.ArrowRight size={12} />} onClick={() => setRoute && setRoute({ page: "media", tab: "factory" })}>
          带入内容工厂
        </Button>
      </div>
    </div>
  );
}

window.MediaPage = MediaPage;
window.PLANNING_TEAMS = PLANNING_TEAMS;
