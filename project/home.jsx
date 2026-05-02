// Home page — OpenClaw 独立官网落地页
// 三类受众分区呈现 + 科技专业型调性
// 视觉沿用项目毛玻璃 + 3D 多层阴影体系，无引入新动画

const HOME_PRODUCTS = [
  {
    id: "media",
    page: "media",
    icon: <I.Broadcast size={22} />,
    name: "OpenClaw 自媒体",
    tagline: "自动化的内容流水线",
    desc: "从一份产品资料，到 50 条平台化爆款内容。AI 跑完 策划→生产→发布→复盘 全流程。",
    tags: ["策划", "生产", "矩阵", "复盘"],
    cta: "进入工作台",
    color: "#8b5cf6",
  },
  {
    id: "office",
    page: "office",
    icon: <I.Briefcase size={22} />,
    name: "OpenClaw 办公",
    tagline: "你的全员 AI 同事",
    desc: "把团队 SOP 训练成 Agent，让一个 Agent 顶十个执行同事。技能市场即开即用。",
    tags: ["智能体", "工作流", "技能市场"],
    cta: "探索 Agent 市场",
    color: "#3b82f6",
  },
  {
    id: "ai",
    page: "ai",
    icon: <I.Globe size={22} />,
    name: "全球 AI 助手",
    tagline: "12 个最强模型，一个对话框",
    desc: "GPT-5、Claude、Gemini、Sora、即梦…按任务自动选最合适的脑子，省 30%+ 算力成本。",
    tags: ["多模型", "智能路由", "联网搜索"],
    cta: "开始对话",
    color: "#22d3ee",
  },
];

const HOME_AUDIENCES = [
  {
    id: "brand",
    icon: <I.Star size={20} />,
    label: "品牌方 / 商家",
    headline: "把内容部门外包给 AI",
    hook: "内容预算追不上发布频次？素材库越堆越乱、ROI 越算越虚？",
    points: [
      "一份产品资料 → 自动产出 50 条平台化内容",
      "内容成本下降 80%、发布频率提升 5×",
      "多平台敏感词合规检测，发布前自动拦截",
      "数据回流自动迭代选题，越跑越准",
    ],
    cta: "申请商家版",
    color: "#f43f5e",
  },
  {
    id: "creator",
    icon: <I.Mic size={20} />,
    label: "个人创作者 / KOL",
    headline: "一个人，撑起一个矩阵",
    hook: "一个人录视频、剪片、写文案、发四个平台？让你专注做内容主理人。",
    points: [
      "数字分身 + 真人口播：一次拍摄，30 条视频产出",
      "爆款选题日更，结合实时热点 + 竞品拆解",
      "一稿多平台改写：小红书、抖音、视频号自动适配",
      "接广 / 带货 / 知识付费工具内置，一条线变现",
    ],
    cta: "创作者免费开通",
    color: "#8b5cf6",
  },
  {
    id: "mcn",
    icon: <I.Users size={20} />,
    label: "MCN / Agency",
    headline: "批量化、可量化、可复用",
    hook: "50 个账号、20 个客户、3 个新人——SOP 沉不下来，培训成本永远在重复？",
    points: [
      "100+ 账号统一管理，OmniBull 实时同步授权",
      "SOP 沉淀为模板，新人即开即用",
      "多客户隔离 + 细粒度角色权限",
      "开放 API，与企微 / 飞书 / 自有系统打通",
    ],
    cta: "预约商务沟通",
    color: "#3b82f6",
  },
];

const HOME_MODELS = [
  { cat: "语言模型", color: "#8b5cf6", items: ["GPT-5", "Claude 4.5 Sonnet", "Gemini 2.5 Pro", "Qwen 3 Max", "DeepSeek V3.5"] },
  { cat: "视频生成", color: "#22d3ee", items: ["Sora 2", "Seedance 2.0", "Kling", "Runway Gen-4", "即梦 AI"] },
  { cat: "图像生成", color: "#f59e0b", items: ["Midjourney v7", "Flux", "Ideogram 3", "Seedream", "SDXL"] },
  { cat: "语音 / 音频", color: "#10b981", items: ["ElevenLabs", "豆包语音", "MiniMax", "Hailuo"] },
];

const HOME_STEPS = [
  { n: "01", name: "策划 AI",   desc: "账号定位 / 选题 / 平台策略", color: "#2f6feb" },
  { n: "02", name: "内容工厂", desc: "真人口播 / 混剪 / IP 短片 / AI 视频 / AI 生图", color: "#10b981" },
  { n: "03", name: "内容中心", desc: "素材沉淀 + 资产库管理", color: "#6366f1" },
  { n: "04", name: "矩阵发布", desc: "多平台多账号定时分发", color: "#f59e0b" },
  { n: "05", name: "数据复盘", desc: "AI 优化建议，让下一条更准", color: "#ec4899" },
];

const HOME_STATS = [
  { num: "8",         label: "主流平台覆盖",     color: "#8b5cf6" },
  { num: "12+",       label: "接入 AI 模型",      color: "#3b82f6" },
  { num: "120,000+",  label: "日均内容产出",     color: "#22d3ee" },
  { num: "5,000+",    label: "服务客户与创作者", color: "#10b981" },
  { num: "99.5%",     label: "发布成功率",        color: "#f59e0b" },
];

const HOME_TESTIMONIALS = [
  {
    quote: "原来 5 个内容运营，现在 1 个人 + OpenClaw，覆盖 6 个平台、3 倍发布量。",
    author: "Vivian",
    role: "某新锐美妆品牌内容负责人",
    color: "#10b981",
  },
  {
    quote: "数字分身一次录制顶半年，我把省下的时间用来做选品。",
    author: "小七",
    role: "50 万粉护肤博主",
    color: "#8b5cf6",
  },
  {
    quote: "一个客户一个工作区，新人入职第一周就能独立交付。",
    author: "陈总",
    role: "腰部 MCN 运营总监",
    color: "#3b82f6",
  },
];

const HOME_FOOTER = [
  { title: "产品",     links: ["OpenClaw 自媒体", "OpenClaw 办公", "全球 AI 助手", "OmniBull 账号同步"] },
  { title: "解决方案", links: ["品牌商家", "个人创作者", "MCN 机构", "企业内训"] },
  { title: "资源",     links: ["帮助中心", "API 文档", "模型生态", "合作伙伴"] },
  { title: "关于",     links: ["关于我们", "加入我们", "媒体报道", "联系方式"] },
];

// 滚动监听 — 元素进入视口时加 .in-view（一次性，进过就不再判断）
// 用 scroll listener 替代 IntersectionObserver 确保在 iframe 预览也稳定触发
function useIntersectionReveal() {
  useEffect(() => {
    const root = document.querySelector(".home-page");
    if (!root) return;
    let pending = new Set(root.querySelectorAll(".reveal"));
    if (!pending.size) return;

    const check = () => {
      const rRect = root.getBoundingClientRect();
      const triggerY = rRect.top + rRect.height * 0.94;
      const done = [];
      pending.forEach((el) => {
        const er = el.getBoundingClientRect();
        if (er.top < triggerY && er.bottom > rRect.top) {
          el.classList.add("in-view");
          done.push(el);
        }
      });
      done.forEach((el) => pending.delete(el));
    };

    // 直接同步执行，不用 rAF（部分 iframe 环境会抑制 rAF）
    check();
    root.addEventListener("scroll", check, { passive: true });
    window.addEventListener("resize", check);
    return () => {
      root.removeEventListener("scroll", check);
      window.removeEventListener("resize", check);
    };
  }, []);
}

function HomePage({ setRoute }) {
  const toast = useToast();
  useIntersectionReveal();
  return (
    <div className="home-page scroll-y">
      <HomeHero setRoute={setRoute} toast={toast} />
      <HomeProducts setRoute={setRoute} />
      <HomeAudiences setRoute={setRoute} toast={toast} />
      <HomeModels />
      <HomePipeline setRoute={setRoute} />
      <HomeStats />
      <HomeTestimonials />
      <HomeFinalCta setRoute={setRoute} toast={toast} />
      <HomeFooter />
    </div>
  );
}

function HomeHero({ setRoute, toast }) {
  return (
    <section className="home-hero">
      <div className="hero-eyebrow home-hero-eyebrow">
        <span className="hero-eyebrow-dot" />
        <span>// AI · OPENCLAW · ENTERPRISE-GRADE CONTENT AUTOMATION · 2026</span>
      </div>
      <h1 className="home-hero-title">
        <span className="home-hero-title-line">一条 AI 流水线</span>
        <span className="home-hero-title-line grad-text neon-shine">承包从创意到分发的每一步</span>
      </h1>
      <p className="home-hero-sub">
        把策划、生产、发布、复盘整合成 24 小时运转的自动化流水线。
        <br />聚合 <b>12+</b> 顶级 AI 模型，覆盖 <b>8</b> 大主流平台，让一个人也能管理上百个账号矩阵。
      </p>
      <div className="home-hero-cta">
        <Button variant="primary" size="lg" icon={<I.Sparkles size={15} />}
          onClick={(e) => setRoute({ page: "media" }, e)}>
          立即免费试用
        </Button>
        <Button variant="outline" size="lg" icon={<I.PlayCircle size={15} />}
          onClick={() => toast({ msg: "演示视频即将上线，敬请期待", kind: "info" })}>
          观看 90 秒演示
        </Button>
      </div>
      <div className="home-hero-trust">
        已服务 <b>1,200+</b> 品牌方 · <b>3,800+</b> 创作者 · <b>120+</b> MCN 机构 · 日均产出 <b>12 万+</b> 条内容
      </div>
    </section>
  );
}

function SectionHead({ caption, title, subtitle }) {
  return (
    <div className="section-head">
      {caption && <div className="section-head-caption">{caption}</div>}
      <h2 className="section-head-title">{title}</h2>
      {subtitle && <p className="section-head-sub">{subtitle}</p>}
    </div>
  );
}

function HomeProducts({ setRoute }) {
  return (
    <section className="home-section reveal reveal-stagger">
      <SectionHead
        caption="// PRODUCTS"
        title="一个账号，三套场景"
        subtitle="OpenClaw 工作台覆盖从内容创作到企业办公的完整 AI 工作流"
      />
      <div className="home-products-grid">
        {HOME_PRODUCTS.map((p, i) => (
          <div key={p.id} className="oc-card oc-card-hoverable home-product-card"
            style={{ "--c": p.color, "--i": i }}
            onClick={(e) => setRoute({ page: p.page }, e)}
          >
            <div className="hp-card-icon">{p.icon}</div>
            <div className="hp-card-name">{p.name}</div>
            <div className="hp-card-tagline">{p.tagline}</div>
            <p className="hp-card-desc">{p.desc}</p>
            <div className="hp-card-tags">
              {p.tags.map((t) => <span key={t}>{t}</span>)}
            </div>
            <div className="hp-card-cta"><span>{p.cta}</span><I.ArrowRight size={13} /></div>
          </div>
        ))}
      </div>
    </section>
  );
}

function HomeAudiences({ setRoute, toast }) {
  return (
    <section className="home-section reveal reveal-stagger">
      <SectionHead
        caption="// AUDIENCES"
        title="为不同的人，做不同的事"
        subtitle="品牌方拼成本，创作者拼速度，MCN 拼批量。OpenClaw 三种角度都覆盖。"
      />
      <div className="home-audiences">
        {HOME_AUDIENCES.map((a, i) => (
          <div key={a.id} className="oc-card audience-card" style={{ "--c": a.color, "--i": i }}>
            <div className="audience-icon">{a.icon}</div>
            <div className="audience-label">{a.label}</div>
            <div className="audience-headline">{a.headline}</div>
            <div className="audience-hook">{a.hook}</div>
            <ul className="audience-points">
              {a.points.map((pt, i) => (
                <li key={i}>
                  <span className="audience-check"><I.Check size={11} stroke={2.5} /></span>
                  <span>{pt}</span>
                </li>
              ))}
            </ul>
            <Button variant="outline" icon={<I.ArrowRight size={13} />}
              onClick={() => toast({ msg: `${a.label} 通道即将开放，欢迎留下你的需求`, kind: "info" })}>
              {a.cta}
            </Button>
          </div>
        ))}
      </div>
    </section>
  );
}

function HomeModels() {
  return (
    <section className="home-section reveal">
      <SectionHead
        caption="// MODEL ECOSYSTEM"
        title="接入全球最强 AI 大脑，按需调用"
        subtitle="文本、视频、图像、音频四个维度同时接入，按任务自动匹配最合适的模型"
      />
      <div className="home-models">
        {HOME_MODELS.map((row) => (
          <div key={row.cat} className="model-row">
            <div className="model-cat" style={{ "--c": row.color }}>
              <span className="model-cat-dot" />{row.cat}
            </div>
            <div className="model-pills">
              {row.items.map((m) => (
                <span key={m} className="model-pill">{m}</span>
              ))}
            </div>
          </div>
        ))}
      </div>
      <div className="model-route">
        <I.Sparkles size={14} style={{ color: "var(--neon-violet)" }} />
        <span><b>智能路由</b> — 每个任务自动匹配最合适的模型，节省 <b>30%+</b> 算力成本</span>
      </div>
    </section>
  );
}

function HomePipeline({ setRoute }) {
  return (
    <section className="home-section reveal reveal-stagger">
      <SectionHead
        caption="// HOW IT WORKS"
        title="五步，把创意送上平台"
        subtitle="OpenClaw 自媒体的完整工作流，每一步都可独立调用，也可一键串联"
      />
      <div className="home-pipeline">
        {HOME_STEPS.map((s, i) => (
          <div key={s.n} className="oc-card oc-card-hoverable pipeline-step"
            style={{ "--c": s.color, "--i": i }}
            onClick={(e) => setRoute({ page: "media" }, e)}
          >
            <div className="pipeline-step-num">{s.n}</div>
            <div className="pipeline-step-name">{s.name}</div>
            <div className="pipeline-step-desc">{s.desc}</div>
          </div>
        ))}
      </div>
    </section>
  );
}

function HomeStats() {
  return (
    <section className="home-stats-band reveal reveal-stagger">
      <div className="home-stats-grid">
        {HOME_STATS.map((s, i) => (
          <div key={i} className="stat-item" style={{ "--c": s.color, "--i": i }}>
            <div className="stat-num">{s.num}</div>
            <div className="stat-label">{s.label}</div>
          </div>
        ))}
      </div>
    </section>
  );
}

function HomeTestimonials() {
  return (
    <section className="home-section reveal reveal-stagger">
      <SectionHead
        caption="// CUSTOMER STORIES"
        title="他们正在用 OpenClaw 跑赢同行"
      />
      <div className="home-testimonials">
        {HOME_TESTIMONIALS.map((t, i) => (
          <div key={i} className="oc-card testimonial-card" style={{ "--c": t.color, "--i": i }}>
            <div className="testimonial-quote">{t.quote}</div>
            <div className="testimonial-author">
              <div className="testimonial-avatar">{t.author.slice(0, 1)}</div>
              <div>
                <div className="testimonial-name">{t.author}</div>
                <div className="testimonial-role">{t.role}</div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

function HomeFinalCta({ setRoute, toast }) {
  return (
    <section className="home-final-cta reveal">
      <div className="home-final-cta-card">
        <h2>准备好让 AI 接管你的内容流水线了吗？</h2>
        <p>注册即送 <b>500</b> 积分，可生成 20 条真人口播视频或 60 张 AI 图片</p>
        <div className="home-final-cta-buttons">
          <Button variant="primary" size="lg" icon={<I.Sparkles size={15} />}
            onClick={(e) => setRoute({ page: "media" }, e)}>
            立即免费试用
          </Button>
          <Button variant="outline" size="lg" icon={<I.MessageSq size={15} />}
            onClick={() => toast({ msg: "已记录你的预约，商务将在 1 个工作日内联系", kind: "success" })}>
            联系商务 / 预约 Demo
          </Button>
        </div>
      </div>
    </section>
  );
}

function HomeFooter() {
  return (
    <footer className="home-footer reveal">
      <div className="home-footer-inner">
        <div className="footer-brand">
          <div className="footer-brand-logo">
            <Logo />
          </div>
          <div className="footer-brand-tag">
            让创意被看见。<br />
            OpenClaw 是面向品牌、创作者、MCN 的 AI 内容自动化平台。
          </div>
          <div className="footer-brand-contact">
            <I.Mail size={13} /> hello@openclaw.ai
          </div>
        </div>
        {HOME_FOOTER.map((col) => (
          <div key={col.title} className="footer-col">
            <h4>{col.title}</h4>
            <ul>
              {col.links.map((l) => <li key={l}><a href="#">{l}</a></li>)}
            </ul>
          </div>
        ))}
      </div>
      <div className="home-footer-copy">
        <span>© 2026 OpenClaw · 让创意被看见</span>
        <span>沪 ICP 备 XXXXXXX 号</span>
      </div>
    </footer>
  );
}

window.HomePage = HomePage;
