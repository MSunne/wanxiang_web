// Top nav — 滑动激活指示器 + 3D 玻璃图标按钮
function TopNav({ route, setRoute, openNotifications, openCredits, openProfile, notifRef, creditRef, avatarRef }) {
  const menu = [
    { id: "home", label: "首页" },
    { id: "media", label: "OpenClaw自媒体" },
    { id: "office", label: "OpenClaw办公" },
    { id: "ai", label: "全球AI助手" },
  ];
  const unread = MOCK.notifications.filter((n) => n.unread).length;

  // 滑动指示器
  const navRef = useRef(null);
  const [indicator, setIndicator] = useState({ left: 0, width: 0, ready: false });
  useEffect(() => {
    const measure = () => {
      const el = navRef.current?.querySelector('[data-active="true"]');
      if (el) setIndicator({ left: el.offsetLeft, width: el.offsetWidth, ready: true });
    };
    measure();
    const ro = new ResizeObserver(measure);
    if (navRef.current) ro.observe(navRef.current);
    window.addEventListener("resize", measure);
    return () => { ro.disconnect(); window.removeEventListener("resize", measure); };
  }, [route.page]);

  return (
    <header className="topnav-glass">
      <div style={{ display: "flex", alignItems: "center", gap: 28, marginRight: 40 }}>
        <Logo />
      </div>

      <nav ref={navRef} className="topnav-menu">
        <span
          className="topnav-indicator"
          aria-hidden
          style={{
            transform: `translateX(${indicator.left}px)`,
            width: indicator.width,
            opacity: indicator.ready ? 1 : 0,
          }}
        />
        {menu.map((t, i) => {
          const active = route.page === t.id;
          return (
            <button key={t.id} onClick={(e) => setRoute({ page: t.id }, e)}
              className="topnav-menu-btn"
              data-active={active}
              style={{ "--i": i }}
            >
              {t.label}
            </button>
          );
        })}
      </nav>

      <div style={{ flex: 1 }}></div>

      <div className="topnav-tools">
        <button className="icon-btn-3d" title="帮助" aria-label="帮助" style={{ "--i": 0 }}>
          <I.Help size={18} />
        </button>
        <button ref={notifRef} onClick={openNotifications} className="icon-btn-3d" title="通知" aria-label="通知" style={{ "--i": 1 }}>
          <I.Bell size={18} />
          {unread > 0 && (
            <span className="icon-btn-badge">
              <span className="icon-btn-badge-dot"></span>
              <span className="icon-btn-badge-pulse"></span>
            </span>
          )}
        </button>
        <button ref={creditRef} onClick={openCredits} className="topnav-pill credits-pill" title="积分充值" style={{ "--i": 2 }}>
          <span className="credits-icon"><I.Diamond size={14} /></span>
          <span className="credits-num">{MOCK.user.credits.toLocaleString()}</span>
          <span className="credits-label">积分</span>
        </button>
        <button ref={avatarRef} onClick={openProfile} className="topnav-pill avatar-pill" style={{ "--i": 3 }}>
          <div className="avatar-circle">OC</div>
          <span className="avatar-name">{MOCK.user.name}</span>
          <I.ChevronDown size={14} className="avatar-chevron" />
        </button>
      </div>
    </header>
  );
}

function Sidebar() { return null; } // legacy no-op
function TopBar() { return null; } // legacy no-op

// Pipeline pill row — 5 stages of the OpenClaw 自媒体 production line
const PIPELINE_STAGES = [
  { id: "planning",  n: 1, label: "策划团队", desc: "账号定位 · 选题 · 策略", c: "#2f6feb" },
  { id: "factory",   n: 2, label: "内容工厂", desc: "口播 · 混剪 · IP · AI",  c: "#10b981" },
  { id: "assets",    n: 3, label: "内容中心", desc: "素材与生成结果",          c: "#6366f1" },
  { id: "matrix",    n: 4, label: "矩阵发布", desc: "多平台分发",              c: "#f59e0b" },
  { id: "analytics", n: 5, label: "数据复盘", desc: "数据 · AI 优化建议",      c: "#ec4899" },
];

function PipelinePills({ value, onChange, compact }) {
  return (
    <div className={`pipeline-pill-row ${compact ? "compact" : ""}`} role="tablist">
      {PIPELINE_STAGES.map((s, i) => {
        const active = value === s.id;
        return (
          <React.Fragment key={s.id}>
            <button
              role="tab"
              aria-selected={active}
              data-active={active}
              onClick={() => onChange(s.id)}
              className="pipeline-pill"
              style={{ "--c": s.c }}
            >
              <div className="pipeline-pill-head">
                <span className="num">{s.n}</span>
                <span className="label">{s.label}</span>
              </div>
              {!compact && <div className="desc">{s.desc}</div>}
            </button>
            {i < PIPELINE_STAGES.length - 1 && <div className="pipeline-arrow" aria-hidden>›</div>}
          </React.Fragment>
        );
      })}
    </div>
  );
}

window.TopNav = TopNav;
window.Sidebar = Sidebar;
window.TopBar = TopBar;
window.PipelinePills = PipelinePills;
window.PIPELINE_STAGES = PIPELINE_STAGES;
