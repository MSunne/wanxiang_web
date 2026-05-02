// Asset Center, Matrix Publish, Analytics
const ASSET_PAGE_SIZE = 12;
const TASK_PAGE_SIZE = 12;

// 任务排序：running → queued → failed → done
const TASK_STATUS_ORDER = { running: 0, queued: 1, failed: 2, done: 3 };

const SORT_LABELS = {
  latest: "最新",
  oldest: "最早",
  name:   "名称",
  size:   "大小",
  status: "按状态",
};

// 解析 size 字段为字节数（用于排序，原型粗略实现）
const parseSize = (s) => {
  if (!s) return 0;
  const m = String(s).match(/([\d.]+)\s*(KB|MB|GB|B)?/i);
  if (!m) return 0;
  const n = parseFloat(m[1]);
  const u = (m[2] || "B").toUpperCase();
  return n * ({ B: 1, KB: 1024, MB: 1048576, GB: 1073741824 }[u] || 1);
};

// 筛选 popover —— 资产 vs 任务
function FilterPopover({ anchor, open, onClose, mode, filters, setFilters }) {
  const typeOptions = mode === "task"
    ? [{ id: "speech", label: "🎙 真人口播" }, { id: "mix", label: "✂️ 混剪" }, { id: "ip", label: "👑 超级 IP" }, { id: "aivid", label: "🎬 AI 视频" }, { id: "aiimg", label: "🖼 AI 生图" }]
    : [{ id: "video", label: "视频" }, { id: "image", label: "图片" }, { id: "material", label: "原素材" }];
  const statusOptions = mode === "task"
    ? [{ id: "running", label: "进行中", c: "#a78bfa" }, { id: "queued", label: "排队中", c: "#94a3b8" }, { id: "failed", label: "失败", c: "#f43f5e" }, { id: "done", label: "已完成", c: "#34d399" }]
    : [{ id: "uploaded", label: "用户上传", c: "#fbbf24" }, { id: "generated", label: "AI 生成", c: "#a78bfa" }];
  const toggle = (key, id) => setFilters((f) => ({ ...f, [key]: f[key].includes(id) ? f[key].filter((x) => x !== id) : [...f[key], id] }));
  const clear = () => setFilters({ type: [], status: [] });

  return (
    <Popover anchor={anchor} open={open} onClose={onClose} width={300} align="left">
      <div className="filter-popover">
        <div className="filter-pop-section">
          <div className="filter-pop-label">{mode === "task" ? "模式" : "类型"}</div>
          <div className="filter-pop-chips">
            {typeOptions.map((o) => (
              <button key={o.id} className={`filter-pop-chip${filters.type.includes(o.id) ? " filter-pop-chip-on" : ""}`} onClick={() => toggle("type", o.id)}>{o.label}</button>
            ))}
          </div>
        </div>
        <div className="filter-pop-section">
          <div className="filter-pop-label">状态</div>
          <div className="filter-pop-chips">
            {statusOptions.map((o) => (
              <button key={o.id} className={`filter-pop-chip${filters.status.includes(o.id) ? " filter-pop-chip-on" : ""}`} onClick={() => toggle("status", o.id)} style={{ "--c": o.c }}>{o.label}</button>
            ))}
          </div>
        </div>
        <div className="filter-pop-actions">
          <Button variant="subtle" size="sm" onClick={clear}>清空</Button>
          <div style={{ flex: 1 }} />
          <Button variant="primary" size="sm" onClick={onClose}>完成</Button>
        </div>
      </div>
    </Popover>
  );
}

// 排序 popover
function SortPopover({ anchor, open, onClose, mode, value, onChange }) {
  const opts = mode === "task"
    ? [
        { id: "status", label: "按状态" },
        { id: "latest", label: "最新提交" },
        { id: "oldest", label: "最早提交" },
        { id: "name",   label: "名称 A-Z" },
      ]
    : [
        { id: "latest", label: "最新创建" },
        { id: "oldest", label: "最早创建" },
        { id: "name",   label: "名称 A-Z" },
        { id: "size",   label: "大小（大→小）" },
      ];
  return (
    <Popover anchor={anchor} open={open} onClose={onClose} width={180} align="left">
      <div className="sort-popover">
        {opts.map((o) => (
          <button key={o.id} className={`sort-pop-item${value === o.id ? " sort-pop-item-on" : ""}`} onClick={() => { onChange(o.id); onClose(); }}>
            {value === o.id && <I.Check size={11} stroke={2.5} />}
            <span>{o.label}</span>
          </button>
        ))}
      </div>
    </Popover>
  );
}

function AssetCenter({ route, setRoute, openPublish }) {
  // 二级：任务/资产详情
  if (route.sub) {
    return <AssetDetailPage id={route.sub} route={route} setRoute={setRoute} openPublish={openPublish} />;
  }

  const [view, setView] = useState("tasks");
  const [search, setSearch] = useState("");
  const [selected, setSelected] = useState([]);
  const [page, setPage] = useState(1);
  const [uploadOpen, setUploadOpen] = useState(false);
  const [filterOpen, setFilterOpen] = useState(false);
  const [sortOpen, setSortOpen] = useState(false);
  const [filters, setFilters] = useState({ type: [], status: [] });
  const [sortKey, setSortKey] = useState("latest");
  const filterBtnRef = useRef(null);
  const sortBtnRef = useRef(null);
  const tick = useState(0)[1]; // 触发重渲（上传后 MOCK 变更）

  // 切文件夹 / 改搜索词 / 改筛选 → 回到第 1 页
  useEffect(() => { setPage(1); setSelected([]); }, [view, search, filters, sortKey]);

  const taskRunning = MOCK.mediaTasks.filter((t) => t.status === "running" || t.status === "queued").length;

  const folders = [
    { id: "tasks", label: "任务中心", icon: <I.Bolt size={14} />, count: taskRunning, accent: "#a78bfa", hint: "进行中 / 排队 / 失败 / 最近完成" },
    { id: "all", label: "全部资产", icon: <I.Folder size={14} />, count: MOCK.assets.length },
    { id: "video", label: "视频", icon: <I.Video size={14} />, count: MOCK.assets.filter((a) => a.type === "video").length },
    { id: "image", label: "图片", icon: <I.Image size={14} />, count: MOCK.assets.filter((a) => a.type === "image").length },
    { id: "material", label: "原素材库", icon: <I.Upload size={14} />, count: MOCK.assets.filter((a) => a.type === "material" || a.uploaded).length, hint: "可在创作中作为素材选中" },
    { id: "draft", label: "草稿", icon: <I.Edit size={14} />, count: 2 },
    { id: "pub-ready", label: "待分发", icon: <I.Send size={14} />, count: 3, accent: "#fb7185" },
  ];

  const isTasks = view === "tasks";

  // —— 任务列表：搜索 + 筛选 + 排序 + 分页 ——
  const tasksFiltered = MOCK.mediaTasks
    .filter((t) => !search || t.title.includes(search))
    .filter((t) => filters.type.length === 0 || filters.type.includes(t.mode))
    .filter((t) => filters.status.length === 0 || filters.status.includes(t.status))
    .slice()
    .sort((a, b) => {
      if (sortKey === "status") return TASK_STATUS_ORDER[a.status] - TASK_STATUS_ORDER[b.status];
      if (sortKey === "name")   return a.title.localeCompare(b.title);
      if (sortKey === "oldest") return (a.id || "").localeCompare(b.id || "");
      // latest 默认（按 id 倒序，刚生成的排前）
      return (b.id || "").localeCompare(a.id || "");
    });
  const tasksPaged = tasksFiltered.slice((page - 1) * TASK_PAGE_SIZE, page * TASK_PAGE_SIZE);

  // —— 资产列表：folder + 搜索 + 筛选 + 排序 + 分页 ——
  const list = MOCK.assets
    .filter((a) => {
      if (view === "all") return true;
      if (view === "video") return a.type === "video";
      if (view === "image") return a.type === "image";
      if (view === "material") return a.type === "material" || a.uploaded;
      if (view === "draft") return a.status === "draft";
      if (view === "pub-ready") return a.tags && (a.tags.includes("待分发") || a.tags.includes("pub-ready"));
      return true;
    })
    .filter((a) => !search || a.name.includes(search) || (a.tags || []).some((t) => t.includes(search)))
    .filter((a) => filters.type.length === 0 || filters.type.includes(a.type))
    .filter((a) => filters.status.length === 0 || filters.status.includes(a.uploaded ? "uploaded" : "generated"))
    .slice()
    .sort((a, b) => {
      if (sortKey === "name")   return a.name.localeCompare(b.name);
      if (sortKey === "size")   return parseSize(b.size) - parseSize(a.size);
      if (sortKey === "oldest") return (a.id || "").localeCompare(b.id || "");
      return (b.id || "").localeCompare(a.id || "");
    });

  const paged = list.slice((page - 1) * ASSET_PAGE_SIZE, page * ASSET_PAGE_SIZE);

  const toggleSel = (id) => setSelected((s) => s.includes(id) ? s.filter((x) => x !== id) : [...s, id]);

  return (
    <div style={{ display: "grid", gridTemplateColumns: "220px 1fr", gap: 20, alignItems: "flex-start" }}>
      <UploadModal open={uploadOpen} onClose={() => setUploadOpen(false)} onDone={() => tick((n) => n + 1)} />
      {/* Left: folders */}
      <div style={{ display: "flex", flexDirection: "column", gap: 2 }}>
        <Button variant="primary" icon={<I.Upload size={13} />} full onClick={() => setUploadOpen(true)}>批量上传素材</Button>
        <div style={{ marginTop: 14, marginBottom: 6, padding: "0 10px", fontSize: 10.5, color: "var(--fg-3)", textTransform: "uppercase", letterSpacing: "0.08em" }}>文件夹</div>
        {folders.map((f) => {
          const active = view === f.id;
          return (
            <button key={f.id} onClick={() => setView(f.id)}
              className={`folder-btn${active ? " folder-btn-active" : ""}`}
            >
              <span className="folder-btn-icon" style={{ color: f.accent || (active ? "#a78bfa" : undefined) }}>{f.icon}</span>
              <span style={{ flex: 1 }}>{f.label}</span>
              <span className="folder-btn-count" style={{ color: f.accent || undefined }}>{f.count}</span>
            </button>
          );
        })}
        <div className="oc-card glass-tip" style={{ marginTop: 18, padding: 12, borderRadius: 10 }}>
          <div style={{ display: "flex", alignItems: "center", gap: 6, fontSize: 11.5, color: "var(--fg-1)", fontWeight: 500 }}>
            <I.Info size={12} style={{ color: "#60a5fa" }} />保留说明
          </div>
          <div style={{ fontSize: 11, color: "var(--fg-3)", marginTop: 6, lineHeight: 1.5 }}>系统默认保留 30 天。勾选「保存到素材库」后可在后续创作中作为原素材使用,长期保留。</div>
        </div>
      </div>

      {/* Right: grid */}
      <div>
        <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 14, position: "relative" }}>
          <div className="glass-search">
            <I.Search size={14} style={{ color: "var(--fg-3)" }} />
            <input value={search} onChange={(e) => setSearch(e.target.value)} placeholder={isTasks ? "搜索任务标题..." : "搜索资产名称、标签..."} />
          </div>
          <span ref={filterBtnRef}>
            <Button variant="subtle" icon={<I.Filter size={13} />} onClick={() => { setFilterOpen((v) => !v); setSortOpen(false); }} active={filterOpen || filters.type.length + filters.status.length > 0}>
              筛选{(filters.type.length + filters.status.length) > 0 ? ` · ${filters.type.length + filters.status.length}` : ""}
            </Button>
          </span>
          <span ref={sortBtnRef}>
            <Button variant="subtle" icon={<I.Sort size={13} />} onClick={() => { setSortOpen((v) => !v); setFilterOpen(false); }} active={sortOpen || sortKey !== "latest"}>
              {SORT_LABELS[sortKey] || "最新"}
            </Button>
          </span>
          <FilterPopover anchor={filterBtnRef} open={filterOpen} onClose={() => setFilterOpen(false)} mode={isTasks ? "task" : "asset"} filters={filters} setFilters={setFilters} />
          <SortPopover   anchor={sortBtnRef}   open={sortOpen}   onClose={() => setSortOpen(false)}   mode={isTasks ? "task" : "asset"} value={sortKey} onChange={setSortKey} />
        </div>

        {isTasks && (
          <>
            <TaskStatusSummary tasks={MOCK.mediaTasks} />
            <div className="task-grid">
              {tasksPaged.map((t) => <TaskCard key={t.id} task={t} onClick={() => setRoute({ ...route, sub: t.id })} />)}
            </div>
            {tasksFiltered.length === 0 && (
              <div className="oc-card" style={{ padding: 40, textAlign: "center", color: "var(--fg-3)" }}>
                <I.Bolt size={28} style={{ color: "#a78bfa", margin: "0 auto 10px", display: "block" }} />
                <div style={{ fontSize: 13, color: "var(--fg-1)" }}>暂无任务</div>
                <div style={{ fontSize: 11.5, marginTop: 6 }}>从「内容工厂」提交一个生成任务，会出现在这里</div>
              </div>
            )}
            {tasksFiltered.length > 0 && <Pagination total={tasksFiltered.length} page={page} pageSize={TASK_PAGE_SIZE} onPageChange={setPage} alwaysShow />}
          </>
        )}

        {!isTasks && selected.length > 0 && (
          <div style={{ marginBottom: 14, padding: "10px 14px", background: "rgba(139,92,246,.08)", border: "1px solid rgba(139,92,246,.3)", borderRadius: 10, display: "flex", alignItems: "center", gap: 10, fontSize: 13 }}>
            <span style={{ color: "var(--fg-1)" }}>已选中 <b style={{ color: "#c4b5fd" }}>{selected.length}</b> 项</span>
            <div style={{ flex: 1 }}></div>
            <Button variant="subtle" size="sm" icon={<I.Download size={12} />}>下载</Button>
            <Button variant="subtle" size="sm" icon={<I.Copy size={12} />}>保存到素材库</Button>
            <Button variant="primary" size="sm" icon={<I.Send size={12} />} onClick={() => openPublish(MOCK.assets.find((a) => a.id === selected[0]))}>批量发布</Button>
          </div>
        )}

        {!isTasks && <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(180px, 1fr))", gap: 14 }}>
          {paged.map((a) => {
            const isSel = selected.includes(a.id);
            return (
              <div key={a.id}
                className={`fade-in asset-card${isSel ? " asset-card-selected" : ""}`}
              >
                <div onClick={() => toggleSel(a.id)} style={{ aspectRatio: a.type === "image" ? "3/4" : a.type === "video" ? "9/16" : "1/1", background: a.thumb, position: "relative" }}>
                  {a.type === "video" && (
                    <div style={{ position: "absolute", inset: 0, display: "flex", alignItems: "center", justifyContent: "center", color: "rgba(255,255,255,.9)" }}>
                      <I.PlayCircle size={26} />
                    </div>
                  )}
                  {a.duration && <div style={{ position: "absolute", bottom: 8, right: 8, padding: "2px 7px", background: "rgba(0,0,0,.65)", backdropFilter: "blur(4px)", borderRadius: 5, fontSize: 11, color: "#fff", fontWeight: 500 }}>{a.duration}</div>}
                  {a.uploaded && <div style={{ position: "absolute", top: 8, left: 8, padding: "2px 7px", background: "rgba(251,191,36,.9)", borderRadius: 5, fontSize: 10, color: "#000", fontWeight: 600 }}>原素材</div>}
                  {isSel && <div style={{ position: "absolute", top: 8, right: 8, width: 22, height: 22, borderRadius: 999, background: "var(--a-grad)", display: "flex", alignItems: "center", justifyContent: "center", color: "#fff" }}><I.Check size={13} stroke={2.5} /></div>}
                </div>
                <div style={{ padding: "10px 12px 12px" }}>
                  <div style={{ fontSize: 12.5, color: "var(--fg-1)", fontWeight: 500, overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>{a.name}</div>
                  <div style={{ display: "flex", alignItems: "center", gap: 6, marginTop: 4, fontSize: 10.5, color: "var(--fg-3)" }}>
                    <span>{a.size}</span>
                    <span>·</span>
                    <span>{a.date}</span>
                  </div>
                  <div style={{ display: "flex", gap: 4, marginTop: 8 }}>
                    {a.type !== "material" && <button onClick={() => openPublish(a)} style={{ flex: 1, padding: "5px 8px", background: "var(--bg-3)", borderRadius: 6, fontSize: 11, color: "var(--fg-1)", display: "inline-flex", alignItems: "center", justifyContent: "center", gap: 4 }}><I.Send size={10} />发布</button>}
                    <button style={{ padding: "5px 8px", background: "var(--bg-3)", borderRadius: 6, fontSize: 11, color: "var(--fg-2)", display: "inline-flex", alignItems: "center", gap: 3 }}><I.Dots size={12} /></button>
                  </div>
                </div>
              </div>
            );
          })}
        </div>}

        {!isTasks && list.length === 0 && (
          <div className="oc-card" style={{ padding: 36, textAlign: "center", color: "var(--fg-3)" }}>
            <I.Folder size={26} style={{ color: "#a78bfa", margin: "0 auto 8px", display: "block" }} />
            <div style={{ fontSize: 13, color: "var(--fg-1)" }}>没有找到匹配的资产</div>
            <div style={{ fontSize: 11.5, marginTop: 4 }}>试试调整搜索词或清空筛选</div>
          </div>
        )}
        {!isTasks && list.length > 0 && <Pagination total={list.length} page={page} pageSize={ASSET_PAGE_SIZE} onPageChange={setPage} alwaysShow />}
      </div>
    </div>
  );
}

// 任务状态摘要（顶部状态条）
function TaskStatusSummary({ tasks }) {
  const counts = {
    running: tasks.filter((t) => t.status === "running").length,
    queued:  tasks.filter((t) => t.status === "queued").length,
    failed:  tasks.filter((t) => t.status === "failed").length,
    done:    tasks.filter((t) => t.status === "done").length,
  };
  const items = [
    { key: "running", label: "进行中", color: "#a78bfa", icon: <I.Bolt size={11} /> },
    { key: "queued",  label: "排队中", color: "#94a3b8", icon: <I.Clock size={11} /> },
    { key: "failed",  label: "失败",   color: "#f43f5e", icon: <I.Warn size={11} /> },
    { key: "done",    label: "已完成", color: "#34d399", icon: <I.Check size={11} /> },
  ];
  return (
    <div className="task-summary-row">
      {items.map((it) => (
        <div key={it.key} className="task-summary-item">
          <span className="task-summary-dot" style={{ background: it.color }} />
          <span className="task-summary-icon" style={{ color: it.color }}>{it.icon}</span>
          <span className="task-summary-label">{it.label}</span>
          <span className="task-summary-count">{counts[it.key]}</span>
        </div>
      ))}
    </div>
  );
}

// 任务卡（任务中心 grid 中使用）
function TaskCard({ task, onClick }) {
  const meta = (window.FACTORY_MODES || []).find((m) => m.id === task.mode) || { ic: "🎬", title: task.mode, color: "#a78bfa" };
  const statusMeta = {
    running: { label: "生成中", color: "#a78bfa", bg: "rgba(167,139,250,.16)" },
    queued:  { label: "排队中", color: "#94a3b8", bg: "rgba(148,163,184,.16)" },
    failed:  { label: "失败",   color: "#f43f5e", bg: "rgba(244,63,94,.16)" },
    done:    { label: "完成",   color: "#34d399", bg: "rgba(52,211,153,.16)" },
  }[task.status];

  return (
    <div className={`task-card asset-card task-card-${task.status} fade-in`} onClick={onClick}>
      <div className="task-card-thumb" style={{ aspectRatio: "1/1", background: task.thumb, position: "relative" }}>
        {task.status === "done" && <div className="task-card-thumb-icon"><I.PlayCircle size={22} /></div>}
        {task.status === "running" && <div className="task-card-thumb-icon"><div className="spin task-card-spinner" /></div>}
        {task.status === "queued" && <div className="task-card-thumb-icon"><I.Clock size={18} /></div>}
        {task.status === "failed" && <div className="task-card-thumb-icon" style={{ color: "#fecaca" }}><I.Warn size={18} /></div>}
        <div className="task-card-status-badge" style={{ background: statusMeta.bg, color: statusMeta.color, borderColor: statusMeta.color + "55" }}>
          {statusMeta.label}{task.status === "running" && ` ${task.progress}%`}
        </div>
        {(task.status === "running" || task.status === "failed") && (
          <div className="task-card-progress-track">
            <div className="task-card-progress-fill" style={{ width: `${task.progress}%`, background: task.status === "failed" ? "linear-gradient(90deg, #f43f5e, #fb7185)" : "linear-gradient(90deg, #a78bfa, #60a5fa)" }} />
          </div>
        )}
      </div>
      <div className="task-card-body">
        <div className="task-card-title">{task.title}</div>
        <div className="task-card-meta">
          <span className="task-card-mode-icon">{meta.ic}</span>
          <span className="task-card-meta-mode">{meta.title}</span>
          <span className="task-card-meta-dot">·</span>
          <span className="task-card-meta-secondary">
            {task.status === "running" && `${task.stage}`}
            {task.status === "queued"  && "排队中"}
            {task.status === "failed"  && "失败"}
            {task.status === "done"    && task.finishedAt}
          </span>
        </div>
      </div>
    </div>
  );
}

// ——— 二级：资产/任务详情页 ———
function AssetDetailPage({ id, route, setRoute, openPublish }) {
  const task = MOCK.mediaTasks.find((t) => t.id === id);
  const directAsset = MOCK.assets.find((a) => a.id === id);
  // 资产视图（task.assetId 优先；直接 asset id 次之；done 任务无 assetId 时合成）
  const linkedAsset = task && task.assetId ? MOCK.assets.find((a) => a.id === task.assetId) : null;
  const syntheticAsset = (task && task.status === "done" && !linkedAsset) ? {
    id: task.id, name: task.title,
    type: task.mode === "aiimg" ? "image" : "video",
    thumb: task.thumb, duration: task.duration, size: task.size,
    date: task.finishedAt, status: "done",
    tags: [(window.FACTORY_MODES || []).find((m) => m.id === task.mode)?.title || task.mode],
  } : null;
  const asset = directAsset || linkedAsset || syntheticAsset;
  const toast = useToast();

  if (!task && !asset) {
    return (
      <div className="detail-page fade-in">
        <div className="back-link-row">
          <button className="back-link" onClick={() => setRoute({ ...route, sub: undefined })}><I.ArrowLeft size={13} /><span>返回内容中心</span></button>
        </div>
        <div className="oc-card" style={{ padding: 40, textAlign: "center", color: "var(--fg-3)" }}>
          <div style={{ fontSize: 14, color: "var(--fg-1)" }}>找不到这个任务或资产</div>
          <div style={{ fontSize: 12, marginTop: 6 }}>它可能已被删除或链接已失效</div>
        </div>
      </div>
    );
  }

  const isRunning = task && (task.status === "running" || task.status === "queued");
  const isFailed  = task && task.status === "failed";
  const meta = (window.FACTORY_MODES || []).find((m) => m.id === (task && task.mode)) || (task ? { ic: "🎬", title: task.mode, color: "#a78bfa" } : null);

  const back = () => setRoute({ ...route, sub: undefined });

  // 收集快速 meta 行（icon + label + value）
  const quickMeta = [];
  if (meta) quickMeta.push({ icon: <span style={{ fontSize: 13 }}>{meta.ic}</span>, label: meta.title });
  if (asset && asset.duration) quickMeta.push({ icon: <I.Clock size={11} />, label: asset.duration });
  if (asset && asset.size) quickMeta.push({ icon: <I.Layers size={11} />, label: asset.size });
  if (asset && asset.date) quickMeta.push({ icon: <I.Calendar size={11} />, label: asset.date });
  if (task && task.credits) quickMeta.push({ icon: <I.Diamond size={11} style={{ color: "#f59e0b" }} />, label: `${task.credits} 积分` });

  // 制作参数：去除已经在快速 meta 显示的字段（mode/duration/size 等已在主区域）
  const configEntries = (task && task.config) ? Object.entries(task.config) : [];

  return (
    <div className="detail-page detail-page-v2 fade-in">
      <div className="back-link-row">
        <button className="back-link" onClick={back}><I.ArrowLeft size={13} /><span>返回内容中心</span></button>
        <div style={{ flex: 1 }} />
        {!isRunning && <Button variant="subtle" size="sm" icon={<I.Trash size={12} />} onClick={() => toast({ msg: "已删除（演示）", kind: "info" })}>删除</Button>}
        {!isRunning && <Button variant="subtle" size="sm" icon={<I.Download size={12} />} onClick={() => toast({ msg: "下载链接已生成（演示）", kind: "success" })}>下载</Button>}
        {!isRunning && <Button variant="subtle" size="sm" icon={<I.Star size={12} />} onClick={() => toast({ msg: "已收藏", kind: "success" })}>收藏</Button>}
      </div>

      {/* Hero 卡：左视频小卡 + 右标题 + 快速 meta + 主操作 + 提示词 */}
      <div className="oc-card detail-hero">
        <div className="detail-hero-media">
          {isRunning && task && <RunningPreview task={task} setRoute={setRoute} route={route} />}
          {isFailed && task && <FailedPreview task={task} setRoute={setRoute} route={route} />}
          {!isRunning && !isFailed && asset && <VideoPlayer asset={asset} />}
        </div>

        <div className="detail-hero-info">
          {/* 标题 */}
          <div className="detail-hero-title">{(asset && asset.name) || (task && task.title) || "未命名"}</div>

          {/* 状态徽章（仅 running / failed 显示） */}
          {(isRunning || isFailed) && (
            <div style={{ marginTop: 6 }}>
              {isRunning && task.status === "running" && <Chip variant="info" icon={<I.Bolt size={11} />}>生成中 {task.progress}%</Chip>}
              {isRunning && task.status === "queued"  && <Chip variant="default" icon={<I.Clock size={11} />}>{task.eta || "排队中"}</Chip>}
              {isFailed && <Chip variant="danger" icon={<I.Warn size={11} />}>失败 · {task.reason || "未知错误"}</Chip>}
            </div>
          )}

          {/* 快速 meta 行（横排 chip） */}
          {quickMeta.length > 0 && (
            <div className="detail-hero-meta">
              {quickMeta.map((m, i) => (
                <div key={i} className="detail-hero-meta-item">
                  <span className="detail-hero-meta-ic">{m.icon}</span>
                  <span>{m.label}</span>
                </div>
              ))}
            </div>
          )}

          {/* 标签 */}
          {asset && asset.tags && asset.tags.length > 0 && (
            <div className="detail-hero-tags">
              {asset.tags.map((t, i) => <Chip key={i} variant="default">{t}</Chip>)}
            </div>
          )}

          {/* 提示词（如有） —— 内联 */}
          {task && task.prompt && (
            <div className="detail-hero-prompt">
              <div className="detail-hero-prompt-label"><I.Sparkles size={11} style={{ color: "#a78bfa" }} />生成提示词</div>
              <div className="detail-hero-prompt-text">"{task.prompt}"</div>
            </div>
          )}

          {/* 主操作行 */}
          <div className="detail-hero-actions">
            {isRunning ? (
              <Button variant="danger" icon={<I.X size={13} />} onClick={() => { toast({ msg: "任务已取消", kind: "info" }); back(); }}>取消任务</Button>
            ) : isFailed ? (
              <Button variant="primary" icon={<I.Refresh size={13} />} onClick={() => { toast({ msg: "已重新提交，可在内容工厂查看进度", kind: "success" }); setRoute({ page: "media", tab: "factory", sub: task.mode, sub2: undefined }); }}>重新生成</Button>
            ) : asset ? (
              <>
                <Button variant="primary" icon={<I.Send size={13} />} onClick={() => openPublish && openPublish(asset)}>立即发布到平台</Button>
                <Button variant="subtle" icon={<I.Refresh size={13} />} onClick={() => setRoute({ page: "media", tab: "factory", sub: task ? task.mode : "speech", sub2: undefined })}>再生成一个</Button>
              </>
            ) : null}
          </div>
        </div>
      </div>

      {/* 制作参数 + 时间线（双列卡） */}
      {(configEntries.length > 0 || (task && (task.submittedAt || task.finishedAt))) && (
        <div className="detail-cards-row">
          {configEntries.length > 0 && (
            <div className="oc-card detail-meta-card">
              <div className="detail-meta-title">
                <I.Settings size={12} style={{ color: "#a78bfa" }} />
                <span>制作参数</span>
              </div>
              <div className="detail-meta-rows detail-config-grid">
                <DetailConfigRows config={task.config} />
              </div>
            </div>
          )}
          <div className="oc-card detail-meta-card">
            <div className="detail-meta-title">
              <I.Clock size={12} style={{ color: "#60a5fa" }} />
              <span>时间线 / 消耗</span>
            </div>
            <div className="detail-meta-rows">
              {task && task.submittedAt && <div className="detail-meta-row"><label>提交时间</label><span>{task.submittedAt}</span></div>}
              {task && task.finishedAt && <div className="detail-meta-row"><label>完成时间</label><span>{task.finishedAt}</span></div>}
              {task && task.eta && task.status !== "done" && <div className="detail-meta-row"><label>预计</label><span>{task.eta}</span></div>}
              {task && task.credits && <div className="detail-meta-row"><label>消耗积分</label><span><I.Diamond size={11} style={{ color: "#f59e0b" }} /> {task.credits}</span></div>}
              {asset && asset.date && !task && <div className="detail-meta-row"><label>创建时间</label><span>{asset.date}</span></div>}
              {!task && asset && <div className="detail-meta-row"><label>状态</label><span>{asset.status === "done" ? "已完成" : asset.status || "—"}</span></div>}
            </div>
          </div>
        </div>
      )}

      {/* 相关推荐 */}
      <div className="detail-related-section">
        <div className="detail-related-title">
          <I.Sparkles size={12} style={{ color: "#a78bfa" }} />
          <span>相关推荐</span>
        </div>
        <div className="detail-related-grid">
          {MOCK.assets.filter((a) => a.id !== (asset && asset.id)).slice(0, 4).map((a) => (
            <div key={a.id} className="asset-card asset-card-mini" onClick={() => setRoute({ ...route, sub: a.id })}>
              <div style={{ aspectRatio: a.type === "image" ? "3/4" : "9/16", background: a.thumb, position: "relative" }}>
                {a.type === "video" && <div style={{ position: "absolute", inset: 0, display: "flex", alignItems: "center", justifyContent: "center", color: "rgba(255,255,255,.9)" }}><I.PlayCircle size={20} /></div>}
                {a.duration && <div style={{ position: "absolute", bottom: 6, right: 6, padding: "1px 6px", background: "rgba(0,0,0,.6)", borderRadius: 4, fontSize: 10, color: "#fff" }}>{a.duration}</div>}
              </div>
              <div style={{ padding: "8px 10px 10px", fontSize: 11.5, color: "var(--fg-1)", overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>{a.name}</div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

function DetailConfigRows({ config }) {
  const labels = {
    voice: ["音色", (v) => (MOCK.models.voice.find((x) => x.value === v) || {}).label],
    lang:  ["语言", (v) => (MOCK.models.language.find((x) => x.value === v) || {}).label],
    music: ["BGM",  (v) => v === "none" ? "无" : (MOCK.models.music.find((x) => x.value === v) || {}).label],
    ratio: ["比例", (v) => v],
    dur:   ["时长", (v) => `${v}s`],
    model: ["模型", (v) => ((MOCK.models.video.find((m) => m.value === v) || MOCK.models.image.find((m) => m.value === v) || {}).label) || v],
    count: ["数量", (v) => `${v} 张`],
    caption: ["字幕", (v) => v === "wordbyword" ? "逐字高亮" : v === "line" ? "整句" : "无"],
    materialCount: ["素材", (v) => `${v} 个`],
    refCount: ["参考图", (v) => `${v} 张`],
    saveMat: ["另存素材", (v) => v ? "是" : "否"],
  };
  return Object.entries(config).filter(([k, v]) => labels[k] && v !== undefined && v !== null && v !== 0 && v !== false).map(([k, v]) => (
    <div key={k} className="detail-meta-row"><label>{labels[k][0]}</label><span>{labels[k][1](v)}</span></div>
  ));
}

// 进行中任务的预览（左侧大卡）
function RunningPreview({ task, setRoute, route }) {
  const stages = (window.FACTORY_STAGES || {})[task.mode] || ["准备", "处理", "合成", "渲染", "导出"];
  const meta = (window.FACTORY_MODES || []).find((m) => m.id === task.mode) || { color: "#a78bfa", ic: "🎬", title: task.mode };
  return (
    <div className="oc-card running-preview">
      <div className="running-preview-thumb" style={{ aspectRatio: "9/16", background: task.thumb }}>
        <div className="running-preview-overlay">
          <div className="run-spinner-ring spin" style={{ borderTopColor: meta.color, borderRightColor: "#60a5fa", width: 44, height: 44 }} />
          <div className="running-preview-percent">{task.progress}%</div>
          <div className="running-preview-stage">{task.stage}</div>
        </div>
      </div>
      <div className="run-progress-bar" style={{ marginTop: 14 }}>
        <div className="run-progress-bar-fill" style={{ width: `${task.progress}%`, background: `linear-gradient(90deg, ${meta.color}, #60a5fa, #a78bfa)` }} />
      </div>
      <div className="run-stage-list" style={{ marginTop: 14 }}>
        {stages.map((s, i) => {
          const stat = i < task.stageIndex ? "done" : i === task.stageIndex ? "active" : "todo";
          return (
            <div key={i} className={`run-stage-item run-stage-${stat}`}>
              <div className="run-stage-dot" style={stat !== "todo" ? { background: `linear-gradient(135deg, ${meta.color}, #60a5fa)` } : null}>
                {stat === "done" && <I.Check size={11} stroke={2.5} />}
                {stat === "active" && <div className="run-stage-pulse" />}
              </div>
              <div className="run-stage-label">{s}</div>
              <div className="run-stage-status">{stat === "done" ? "已完成" : stat === "active" ? "进行中" : "待处理"}</div>
            </div>
          );
        })}
      </div>
      <div className="running-preview-eta">预计剩余 {task.eta}</div>
    </div>
  );
}

// 失败任务的预览
function FailedPreview({ task }) {
  const meta = (window.FACTORY_MODES || []).find((m) => m.id === task.mode) || { color: "#f43f5e", ic: "🎬", title: task.mode };
  return (
    <div className="oc-card failed-preview">
      <div className="failed-preview-thumb" style={{ aspectRatio: "9/16", background: task.thumb, position: "relative" }}>
        <div className="failed-preview-overlay">
          <I.Warn size={36} style={{ color: "#fecaca" }} />
          <div className="failed-preview-label">任务失败</div>
        </div>
      </div>
      <div className="failed-preview-reason">
        <I.Warn size={13} style={{ color: "#f43f5e" }} />
        <span>{task.reason || "未知错误"}</span>
      </div>
      <div className="failed-preview-progress">在「{task.stage}」阶段中断 · 已完成 {task.progress}%</div>
    </div>
  );
}

// 视频播放器（纯视觉占位，无真实 video 标签）
function VideoPlayer({ asset }) {
  const isImage = asset.type === "image";
  // 从 asset.duration 解析总时长（秒）
  const durSec = (() => {
    if (!asset.duration) return 15;
    const [m, s] = asset.duration.split(":").map(Number);
    return (m || 0) * 60 + (s || 0);
  })();
  const [playing, setPlaying] = useState(false);
  const [muted, setMuted] = useState(false);
  const [t, setT] = useState(0);
  const toast = useToast();

  useEffect(() => {
    if (!playing || isImage) return;
    const id = setInterval(() => {
      setT((cur) => {
        if (cur + 0.1 >= durSec) { setPlaying(false); return durSec; }
        return cur + 0.1;
      });
    }, 100);
    return () => clearInterval(id);
  }, [playing, durSec, isImage]);

  const fmt = (s) => {
    const m = Math.floor(s / 60), ss = Math.floor(s % 60);
    return `${m}:${String(ss).padStart(2, "0")}`;
  };

  if (isImage) {
    return (
      <div className="oc-card video-player-card">
        <div className="video-player-stage" style={{ aspectRatio: "3/4", background: asset.thumb }}>
          <div className="video-player-image-tag">
            <I.Image size={12} />
            <span>{asset.size}</span>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="oc-card video-player-card">
      <div className="video-player-stage" style={{ aspectRatio: "9/16", background: asset.thumb, position: "relative", cursor: "pointer" }}
        onClick={() => setPlaying((p) => !p)}>
        <div className="video-player-vignette" />
        <div className={`video-player-center ${playing ? "video-player-center-playing" : ""}`}>
          {playing ? <I.Pause size={32} /> : <I.PlayCircle size={48} />}
        </div>
        {!playing && t === 0 && <div className="video-player-hint">点击播放</div>}
      </div>
      <div className="player-bar">
        <button className="player-btn" onClick={() => setPlaying((p) => !p)} title={playing ? "暂停" : "播放"}>
          {playing ? <I.Pause size={12} /> : <I.Play size={12} />}
        </button>
        <span className="player-time">{fmt(t)}</span>
        <div className="player-progress" onClick={(e) => {
          const r = e.currentTarget.getBoundingClientRect();
          const ratio = (e.clientX - r.left) / r.width;
          setT(Math.max(0, Math.min(durSec, ratio * durSec)));
        }}>
          <div className="player-progress-fill" style={{ width: `${(t / durSec) * 100}%` }} />
        </div>
        <span className="player-time">{fmt(durSec)}</span>
        <button className="player-btn" onClick={() => setMuted((m) => !m)} title={muted ? "取消静音" : "静音"}>
          {muted ? <I.VolumeOff size={12} /> : <I.Speaker size={12} />}
        </button>
        <button className="player-btn" onClick={() => toast({ msg: "演示版本暂不支持全屏", kind: "info" })} title="全屏">
          <I.Maximize size={11} />
        </button>
      </div>
    </div>
  );
}

// ——— Matrix Publish ———
const MATRIX_PAGE_SIZE = 5;
function MatrixPublish({ route, setRoute }) {
  const sub = route.sub || "accounts";
  const setSub = (v) => setRoute({ ...route, sub: v });
  const subs = [
    { id: "accounts", label: "账号列表", icon: <I.Users size={14} /> },
    { id: "history", label: "发布记录", icon: <I.Clock size={14} /> },
    { id: "schedule", label: "发布计划", icon: <I.Calendar size={14} /> },
  ];

  const [accountPage, setAccountPage] = useState(1);
  const [historyPage, setHistoryPage] = useState(1);
  const accountList = MOCK.accounts;
  const historyList = MOCK.publishHistory;
  const accountPaged = accountList.slice((accountPage - 1) * MATRIX_PAGE_SIZE, accountPage * MATRIX_PAGE_SIZE);
  const historyPaged = historyList.slice((historyPage - 1) * MATRIX_PAGE_SIZE, historyPage * MATRIX_PAGE_SIZE);

  return (
    <div>
      <div style={{ display: "flex", gap: 6, marginBottom: 18 }}>
        {subs.map((s) => <Chip key={s.id} icon={s.icon} active={sub === s.id} onClick={() => setSub(s.id)}>{s.label}</Chip>)}
        <div style={{ flex: 1 }}></div>
        <Button variant="subtle" icon={<I.Link size={13} />}>前往 OmniBull 添加账号</Button>
      </div>

      {sub === "accounts" && (
        <div>
          <div className="info-banner">
            <div style={{ color: "#60a5fa" }}><I.Info size={18} /></div>
            <div style={{ flex: 1, fontSize: 12.5, color: "var(--fg-1)" }}>账号列表由 <b style={{ color: "#60a5fa" }}>OmniBull</b> 同步。请在 OmniBull 中登录你所有自媒体平台账号,本页面会自动获取。认证过期时会自动提醒。</div>
            <Button variant="outline" icon={<I.ArrowRight size={13} />}>打开 OmniBull</Button>
          </div>
          <div className="glass-table">
            <div style={{ display: "grid", gridTemplateColumns: "1.2fr 1fr 1fr 1fr 100px", padding: "11px 18px", borderBottom: "1px solid rgba(255,255,255,.6)", fontSize: 11, color: "var(--fg-3)", textTransform: "uppercase", letterSpacing: "0.06em", background: "rgba(255,255,255,.4)" }}>
              <div>账号</div><div>平台</div><div>粉丝数</div><div>状态</div><div style={{ textAlign: "right" }}>操作</div>
            </div>
            {accountPaged.map((a) => {
              const p = MOCK.platforms.find((x) => x.id === a.platform);
              return (
                <div key={a.id} style={{ display: "grid", gridTemplateColumns: "1.2fr 1fr 1fr 1fr 100px", padding: "14px 18px", borderBottom: "1px solid rgba(255,255,255,.55)", fontSize: 13, alignItems: "center" }}>
                  <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
                    <div style={{ width: 32, height: 32, borderRadius: 999, background: "var(--bg-3)", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 15 }}>{p.icon}</div>
                    <div style={{ fontWeight: 500 }}>{a.name}</div>
                  </div>
                  <div style={{ color: "var(--fg-2)" }}>{p.name}</div>
                  <div style={{ color: "var(--fg-1)", fontWeight: 500 }}>{a.followers}</div>
                  <div>
                    {a.expired
                      ? <Chip variant="danger" icon={<I.Warn size={11} />}>认证已过期</Chip>
                      : <Chip variant="success" icon={<span style={{ width: 6, height: 6, background: "#34d399", borderRadius: 999, display: "inline-block" }}></span>}>正常</Chip>
                    }
                  </div>
                  <div style={{ textAlign: "right" }}>
                    {a.expired ? <Button variant="outline" size="sm">重新登录</Button> : <Button variant="ghost" size="sm" icon={<I.Send size={12} />}>发布</Button>}
                  </div>
                </div>
              );
            })}
          </div>
          <Pagination total={accountList.length} page={accountPage} pageSize={MATRIX_PAGE_SIZE} onPageChange={setAccountPage} />
        </div>
      )}

      {sub === "history" && (
        <div>
          <div className="glass-table">
            <div style={{ display: "grid", gridTemplateColumns: "1.6fr 1fr 1fr 1fr 80px 80px 100px", padding: "11px 18px", borderBottom: "1px solid rgba(255,255,255,.6)", fontSize: 11, color: "var(--fg-3)", textTransform: "uppercase", letterSpacing: "0.06em", background: "rgba(255,255,255,.4)" }}>
              <div>内容</div><div>平台</div><div>账号</div><div>发布时间</div><div>浏览</div><div>点赞</div><div>结果</div>
            </div>
            {historyPaged.map((h) => {
            const p = MOCK.platforms.find((x) => x.id === h.platform);
            return (
              <div key={h.id} style={{ display: "grid", gridTemplateColumns: "1.6fr 1fr 1fr 1fr 80px 80px 100px", padding: "14px 18px", borderBottom: "1px solid rgba(255,255,255,.55)", fontSize: 13, alignItems: "center" }}>
                <div style={{ fontWeight: 500, overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>{h.title}</div>
                <div style={{ display: "inline-flex", alignItems: "center", gap: 6, color: "var(--fg-2)" }}><span>{p.icon}</span>{p.name}</div>
                <div style={{ color: "var(--fg-2)" }}>{h.account}</div>
                <div style={{ color: "var(--fg-2)" }}>{h.time}</div>
                <div style={{ color: "var(--fg-1)" }}>{h.views}</div>
                <div style={{ color: "var(--fg-1)" }}>{h.likes}</div>
                <div>
                  {h.status === "success" && <Chip variant="success" icon={<I.Check size={11} />}>成功</Chip>}
                  {h.status === "failed" && <Chip variant="danger" icon={<I.Warn size={11} />}>失败</Chip>}
                  {h.status === "scheduled" && <Chip variant="info" icon={<I.Clock size={11} />}>定时中</Chip>}
                </div>
              </div>
            );
          })}
          </div>
          <Pagination total={historyList.length} page={historyPage} pageSize={MATRIX_PAGE_SIZE} onPageChange={setHistoryPage} />
        </div>
      )}

      {sub === "schedule" && (
        <div style={{ background: "var(--bg-1)", border: "1px solid var(--line-1)", borderRadius: 14, padding: 40, textAlign: "center", color: "var(--fg-2)" }}>
          <div style={{ margin: "0 auto 16px", width: 64, height: 64, borderRadius: 16, background: "var(--bg-2)", display: "flex", alignItems: "center", justifyContent: "center", color: "#a78bfa" }}><I.Calendar size={28} /></div>
          <div style={{ fontSize: 15, color: "var(--fg-0)", fontWeight: 500 }}>发布日历</div>
          <div style={{ fontSize: 12.5, marginTop: 6, marginBottom: 16 }}>按日 / 周 / 月查看所有定时任务,支持拖拽改期</div>
          <Button variant="primary" icon={<I.Plus size={13} />}>创建定时发布</Button>
        </div>
      )}
    </div>
  );
}

// ——— Analytics ———
function AnalyticsPage() {
  const stats = [
    { label: "今日发布", val: "24", chg: "+12%", color: "#a78bfa" },
    { label: "总曝光", val: "42.8w", chg: "+34%", color: "#60a5fa" },
    { label: "互动率", val: "3.8%", chg: "+0.4%", color: "#34d399" },
    { label: "新增粉丝", val: "1,284", chg: "+18%", color: "#fbbf24" },
  ];
  return (
    <div>
      <div style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: 14, marginBottom: 20 }}>
        {stats.map((s, i) => (
          <Card key={i}>
            <div style={{ fontSize: 12, color: "var(--fg-2)" }}>{s.label}</div>
            <div style={{ display: "flex", alignItems: "baseline", gap: 10, marginTop: 6 }}>
              <div style={{ fontSize: 26, fontWeight: 600, letterSpacing: "-0.02em", color: "var(--fg-0)" }}>{s.val}</div>
              <div style={{ fontSize: 11.5, color: s.color, fontWeight: 500 }}>{s.chg}</div>
            </div>
            <div style={{ marginTop: 10, height: 36, borderRadius: 6, background: `linear-gradient(90deg, transparent, ${s.color}22, ${s.color}44)`, position: "relative" }}>
              <svg width="100%" height="36" viewBox="0 0 100 36" preserveAspectRatio="none">
                <path d="M0 28 Q10 22 20 26 T40 20 T60 12 T80 16 T100 8" stroke={s.color} strokeWidth="1.5" fill="none" />
              </svg>
            </div>
          </Card>
        ))}
      </div>
      <div style={{ display: "grid", gridTemplateColumns: "1.5fr 1fr", gap: 14 }}>
        <Card>
          <SectionHeader title="各平台数据对比" subtitle="点击平台可进入后台回复评论/私信" />
          <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
            {MOCK.platforms.slice(0, 6).map((p, i) => {
              const val = [42, 68, 25, 53, 18, 12][i];
              return (
                <div key={p.id} style={{ display: "flex", alignItems: "center", gap: 12 }}>
                  <div style={{ width: 32, height: 32, borderRadius: 8, background: "var(--bg-3)", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 16 }}>{p.icon}</div>
                  <div style={{ width: 70, fontSize: 12.5, color: "var(--fg-1)" }}>{p.name}</div>
                  <div style={{ flex: 1, height: 8, borderRadius: 999, background: "var(--bg-3)", overflow: "hidden" }}>
                    <div style={{ width: `${val}%`, height: "100%", background: "var(--a-grad)" }}></div>
                  </div>
                  <div style={{ fontSize: 12, fontWeight: 500, width: 80, textAlign: "right" }}>{val * 1.2}w 曝光</div>
                  <Button variant="ghost" size="sm" icon={<I.MessageSq size={12} />}>回复</Button>
                </div>
              );
            })}
          </div>
        </Card>
        <Card>
          <SectionHeader title="AI 优化建议" subtitle="本周基于数据的建议" />
          <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
            {[
              { t: "小红书发布时间建议调整到 21:00-22:00,互动率高 42%", c: "#a78bfa" },
              { t: "抖音视频时长控制在 22-28 秒,完播率最优", c: "#60a5fa" },
              { t: "#成分党 话题热度上升,建议加入下周选题", c: "#34d399" },
              { t: "@美妆日记本 账号近 3 条均未过 500 曝光,需要换内容方向", c: "#fb7185" },
            ].map((s, i) => (
              <div key={i} style={{ display: "flex", gap: 10, padding: 12, background: "var(--bg-2)", borderRadius: 10, border: "1px solid var(--line-1)" }}>
                <div style={{ width: 3, alignSelf: "stretch", borderRadius: 999, background: s.c }}></div>
                <div style={{ fontSize: 12.5, color: "var(--fg-1)", lineHeight: 1.55 }}>{s.t}</div>
              </div>
            ))}
          </div>
        </Card>
      </div>
    </div>
  );
}

window.AssetCenter = AssetCenter;
window.MatrixPublish = MatrixPublish;
window.AnalyticsPage = AnalyticsPage;
window.AssetDetailPage = AssetDetailPage;
window.TaskCard = TaskCard;
window.VideoPlayer = VideoPlayer;
