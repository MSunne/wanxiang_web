// OpenClaw 自媒体 page —— hero + 5 段流水线 pill + 内容槽
// 内容中心/矩阵发布/数据复盘 这类列表型 tab 自动收起 hero，让出垂直空间给数据
const COMPACT_TABS = ["assets", "matrix", "analytics"];

function MediaPage({ route, setRoute, openPublish }) {
  const tab = route.tab || "factory"; // 默认进入内容工厂
  const setTab = (v) => setRoute({ ...route, tab: v, sub: undefined, sub2: undefined, runId: undefined });
  // 二级页面（runId / sub）激活时压缩 hero，让 secondary 内容拿到更多垂直空间
  const onSecondary = !!route.runId || (tab === "assets" && !!route.sub);
  const compact = COMPACT_TABS.includes(tab) || onSecondary;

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
// runId → snapshot 缓存（module-scope，跨 setRoute 不丢；浏览器刷新会丢，原型可接受）
const PLAN_RUNS = new Map();

function PlanningChat({ route, setRoute }) {
  // 二级结果页：route.runId 存在则切换
  if (route.runId && PLAN_RUNS.has(route.runId)) {
    return <PlanningResultPage runId={route.runId} setRoute={setRoute} route={route} />;
  }

  const teamId = route.sub || "planAI";
  const team   = PLANNING_TEAMS.find((t) => t.id === teamId) || PLANNING_TEAMS[0];
  const itemId = route.sub2 || team.items[0].id;
  const item   = team.items.find((i) => i.id === itemId) || team.items[0];

  const [input, setInput]     = useState("");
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
    // 立即建立 snapshot 并跳二级页 —— 打字机动画在 PlanningResultPage 内做
    const runId = "r_" + Date.now();
    const lines = (genSample[item.id] || genSample.topics).lines;
    PLAN_RUNS.set(runId, {
      teamId: team.id, itemId: item.id,
      prompt: input, lines,
      elapsed: "1.1s", credits: 12,
      createdAt: new Date(),
      fresh: true, // 标记需要播打字机动画
    });
    setRoute({ ...route, runId });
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

    </div>
  );
}

// 各团队完成后的「下一步」—— 流水线式向后推进 (策划 → 文案 → 设计 → 工厂 → 发布)
const PLAN_NEXT_STEPS = {
  planAI: [
    { id: "copyAI",   label: "去文案 AI 写发布稿",  desc: "把定位转成可以直接发的笔记 / 脚本", color: "#60a5fa", icon: "Edit",      to: { tab: "planning", sub: "copyAI",   sub2: "xhs" } },
    { id: "designAI", label: "去设计 AI 出封面",    desc: "围绕选题做小红书封面 + 海报",        color: "#ec4899", icon: "Image",     to: { tab: "planning", sub: "designAI", sub2: "xhs-cover" } },
  ],
  copyAI: [
    { id: "designAI", label: "去设计 AI 出封面",    desc: "为这套文案配套封面 / 海报",          color: "#ec4899", icon: "Image",     to: { tab: "planning", sub: "designAI", sub2: "xhs-cover" } },
    { id: "factory",  label: "去内容工厂出视频",    desc: "口播 / 混剪 / AI 视频，一键成片",    color: "#10b981", icon: "Video",     to: { tab: "factory",  sub: "speech" } },
  ],
  designAI: [
    { id: "factory",  label: "去内容工厂混剪",      desc: "把封面 + 商品图剪成 30 秒短片",      color: "#06b6d4", icon: "Video",     to: { tab: "factory",  sub: "mix" } },
    { id: "publish",  label: "直接发布到平台",      desc: "通过矩阵发布，一稿多发",             color: "#a78bfa", icon: "Send",      to: { tab: "matrix",   sub: "history" } },
    { id: "save",     label: "保存到素材库",        desc: "进入「原素材库」长期复用",           color: "#fbbf24", icon: "Folder",    to: { tab: "assets" } },
  ],
  opAI: [
    { id: "copyAI",   label: "去文案 AI 写起号文案", desc: "按 SOP 节奏生成 7 天文案",          color: "#60a5fa", icon: "Edit",      to: { tab: "planning", sub: "copyAI", sub2: "xhs" } },
    { id: "factory",  label: "去内容工厂出口播",    desc: "把 SOP 拆成日更口播视频",            color: "#10b981", icon: "Video",     to: { tab: "factory",  sub: "speech" } },
  ],
};

// ——— 二级：策划结果页（替换 composer，全宽富内容 + 打字机动画）———
function PlanningResultPage({ runId, route, setRoute }) {
  const snapshot = PLAN_RUNS.get(runId);
  const toast = useToast();
  const team = PLANNING_TEAMS.find((t) => t.id === snapshot.teamId) || PLANNING_TEAMS[0];
  const item = team.items.find((i) => i.id === snapshot.itemId) || team.items[0];
  const accent = team.color;
  const lines = snapshot.lines;

  // phase: thinking → writing → done
  // skipAnimation: 重新进入（snapshot.fresh = false）则跳过动画
  const [phase, setPhase] = useState(snapshot.fresh ? "thinking" : "done");
  const [shownIdx, setShownIdx] = useState(snapshot.fresh ? -1 : lines.length - 1);
  const [typing, setTyping] = useState(""); // 当前正在打字的 b 文本

  useEffect(() => {
    if (!snapshot.fresh) return;
    let cancelled = false;
    let timers = [];

    // 1) thinking 骨架 ~600ms
    timers.push(setTimeout(() => {
      if (cancelled) return;
      setPhase("writing");
      // 2) 一条一条打字
      let i = 0;
      const startNext = () => {
        if (cancelled || i >= lines.length) {
          setPhase("done");
          snapshot.fresh = false;
          return;
        }
        setShownIdx(i);
        // 3) 一条内的 b 字符逐个出（35ms / 字）
        const text = lines[i].b;
        let pos = 0;
        const tick = () => {
          if (cancelled) return;
          pos++;
          setTyping(text.slice(0, pos));
          if (pos >= text.length) {
            i++;
            // 条间停顿 220ms
            timers.push(setTimeout(startNext, 220));
          } else {
            timers.push(setTimeout(tick, 32));
          }
        };
        timers.push(setTimeout(tick, 90));
      };
      startNext();
    }, 620));

    return () => { cancelled = true; timers.forEach(clearTimeout); };
  }, []);

  const back = () => setRoute({ ...route, runId: undefined });
  const regen = () => {
    setRoute({ ...route, runId: undefined });
    setTimeout(() => toast({ msg: "已返回 composer，可调整文案后再次生成", kind: "info" }), 80);
  };
  const copyAll = () => {
    const text = lines.map((l) => `${l.h}\n${l.b}`).join("\n\n");
    if (navigator.clipboard) navigator.clipboard.writeText(text).then(
      () => toast({ msg: `已复制 ${lines.length} 条结果到剪贴板`, kind: "success" }),
      () => toast({ msg: "复制失败，请手动选中", kind: "warn" })
    ); else toast({ msg: "已复制全部内容", kind: "success" });
  };

  // 流水线式 nextSteps：每个团队只看「向后」步骤
  const teamNext = PLAN_NEXT_STEPS[team.id] || [];
  const iconMap = { Edit: <I.Edit size={14} />, Image: <I.Image size={14} />, Video: <I.Video size={14} />, Send: <I.Send size={14} />, Folder: <I.Folder size={14} /> };
  const nextSteps = teamNext.map((s) => ({
    ...s,
    icon: iconMap[s.icon],
    to: { page: "media", ...s.to, runId: undefined },
  }));

  return (
    <div className="plan-result-page fade-in">
      {/* 顶部 back 行 */}
      <div className="back-link-row">
        <button className="back-link" onClick={back}>
          <I.ArrowLeft size={13} /><span>返回团队</span>
        </button>
        <div style={{ flex: 1 }} />
        <Button variant="subtle" size="sm" icon={<I.Copy size={12} />} onClick={copyAll}>复制全部</Button>
        <Button variant="subtle" size="sm" icon={<I.Star size={12} />} onClick={() => toast({ msg: "已收藏到「我的策划」", kind: "success" })}>收藏</Button>
      </div>

      {/* 头部摘要：团队 chip + 任务 chip + meta */}
      <div className="oc-card plan-result-header" style={{ "--accent-c": accent }}>
        <div className="plan-result-header-row">
          <div className="plan-result-team-chip" style={{ "--c": accent }}>
            <span className="chat-mode-emoji">{team.icon}</span>
            <span className="chat-mode-label">{team.title}</span>
          </div>
          <div className="plan-result-divider" />
          <div className="plan-result-task-chip">
            <I.CheckSquare size={12} style={{ color: accent }} />
            <span>{item.title}</span>
          </div>
          <div style={{ flex: 1 }} />
          <div className="plan-result-meta">
            <span><I.Clock size={11} /> 用时 {snapshot.elapsed}</span>
            <span><I.Diamond size={11} style={{ color: "#f59e0b" }} /> {snapshot.credits} 积分</span>
          </div>
        </div>
        <div className="plan-result-prompt-card">
          <div className="plan-result-prompt-label">你的输入</div>
          <div className="plan-result-prompt-text">{snapshot.prompt}</div>
        </div>
      </div>

      {/* 结果大卡 */}
      <div className="plan-result-section-label">
        <I.Sparkles size={12} style={{ color: accent }} className={phase === "thinking" ? "spin" : ""} />
        <span>
          {phase === "thinking" && "AI 正在思考..."}
          {phase === "writing"  && `AI 生成中 · 第 ${Math.min(shownIdx + 1, lines.length)} / ${lines.length} 段`}
          {phase === "done"     && `AI 生成结果 · 共 ${lines.length} 段`}
        </span>
      </div>
      <div className="plan-result-grid">
        {phase === "thinking" ? (
          // 骨架卡（4 张 shimmer）
          [0, 1, 2, 3].map((i) => (
            <div key={i} className="oc-card plan-result-card plan-result-card-skeleton" style={{ "--accent-c": accent, animationDelay: `${i * 80}ms` }}>
              <div className="plan-skeleton-h" />
              <div className="plan-skeleton-b" />
              <div className="plan-skeleton-b plan-skeleton-b-short" />
            </div>
          ))
        ) : (
          lines.map((l, i) => {
            const visible = i <= shownIdx;
            const isCurrent = phase === "writing" && i === shownIdx;
            const text = isCurrent ? typing : l.b;
            return (
              <div key={i} className={`oc-card plan-result-card${visible ? " plan-result-card-visible" : " plan-result-card-hidden"}`} style={{ "--accent-c": accent }}>
                <div className="plan-result-card-h">{l.h}</div>
                <div className="plan-result-card-b">
                  {text}
                  {isCurrent && <span className="plan-typewriter-caret" />}
                </div>
                {phase === "done" && (
                  <div className="plan-result-card-actions">
                    <button onClick={() => navigator.clipboard?.writeText(`${l.h}\n${l.b}`).then(() => toast({ msg: "已复制本段", kind: "success" }))} title="复制本段"><I.Copy size={11} /></button>
                    <button onClick={() => toast({ msg: `已带入 ${item.title} 的下一步`, kind: "info" })} title="带入下一步"><I.ArrowRight size={11} /></button>
                  </div>
                )}
              </div>
            );
          })
        )}
      </div>

      {/* 推荐下一步 — 仅 done 后出现 */}
      {phase === "done" && nextSteps.length > 0 && (
        <div className="plan-next-section">
          <div className="plan-result-section-label" style={{ marginTop: 22 }}>
            <I.Compass size={12} style={{ color: "#a78bfa" }} />
            <span>下一步 · 流水线向后推进</span>
          </div>
          <div className="plan-next-grid">
            {nextSteps.map((s, i) => (
              <button key={s.id} className="oc-card oc-card-hoverable plan-next-card" onClick={() => setRoute(s.to)} style={{ "--c": s.color, animationDelay: `${i * 60}ms` }}>
                <div className="plan-next-icon" style={{ color: s.color }}>{s.icon}</div>
                <div className="plan-next-label">{s.label}</div>
                <div className="plan-next-desc">{s.desc}</div>
                <I.ArrowRight size={12} className="plan-next-arrow" />
              </button>
            ))}
          </div>
        </div>
      )}

      {/* 底部行动栏 */}
      {phase === "done" && (
        <div className="plan-result-footer plan-fade-up">
          <Button variant="subtle" icon={<I.Refresh size={13} />} onClick={regen}>重新生成</Button>
          <div style={{ flex: 1 }} />
          {team.id !== "designAI" && <Button variant="primary" icon={<I.ArrowRight size={13} />} onClick={() => setRoute(nextSteps[0]?.to || { page: "media", tab: "factory", sub: "speech", runId: undefined })}>{team.id === "planAI" ? "带入文案 AI" : team.id === "copyAI" ? "带入设计 AI" : team.id === "opAI" ? "带入文案 AI" : "继续下一步"}</Button>}
          {team.id === "designAI" && <Button variant="primary" icon={<I.Send size={13} />} onClick={() => setRoute({ page: "media", tab: "matrix", sub: "history", runId: undefined })}>发布到平台</Button>}
        </div>
      )}
    </div>
  );
}

window.MediaPage = MediaPage;
window.PLANNING_TEAMS = PLANNING_TEAMS;
window.PLAN_RUNS = PLAN_RUNS;
