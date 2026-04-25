// Asset Center, Matrix Publish, Analytics
const ASSET_PAGE_SIZE = 8;
function AssetCenter({ route, setRoute, openPublish }) {
  const [view, setView] = useState("all");
  const [search, setSearch] = useState("");
  const [selected, setSelected] = useState([]);
  const [page, setPage] = useState(1);

  // 切文件夹 / 改搜索词 → 回到第 1 页
  useEffect(() => { setPage(1); }, [view, search]);

  const folders = [
    { id: "all", label: "全部资产", icon: <I.Folder size={14} />, count: MOCK.assets.length },
    { id: "video", label: "视频", icon: <I.Video size={14} />, count: MOCK.assets.filter((a) => a.type === "video").length },
    { id: "image", label: "图片", icon: <I.Image size={14} />, count: MOCK.assets.filter((a) => a.type === "image").length },
    { id: "material", label: "原素材库", icon: <I.Upload size={14} />, count: MOCK.assets.filter((a) => a.type === "material" || a.uploaded).length, hint: "可在创作中作为素材选中" },
    { id: "draft", label: "草稿", icon: <I.Edit size={14} />, count: 2 },
    { id: "pub-ready", label: "待分发", icon: <I.Send size={14} />, count: 3, accent: "#fb7185" },
  ];

  const list = MOCK.assets.filter((a) => {
    if (view === "all") return true;
    if (view === "video") return a.type === "video";
    if (view === "image") return a.type === "image";
    if (view === "material") return a.type === "material" || a.uploaded;
    return true;
  }).filter((a) => !search || a.name.includes(search));

  const paged = list.slice((page - 1) * ASSET_PAGE_SIZE, page * ASSET_PAGE_SIZE);

  const toggleSel = (id) => setSelected((s) => s.includes(id) ? s.filter((x) => x !== id) : [...s, id]);

  return (
    <div style={{ display: "grid", gridTemplateColumns: "220px 1fr", gap: 20, alignItems: "flex-start" }}>
      {/* Left: folders */}
      <div style={{ display: "flex", flexDirection: "column", gap: 2 }}>
        <Button variant="primary" icon={<I.Upload size={13} />} full>批量上传素材</Button>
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
        <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 14 }}>
          <div className="glass-search">
            <I.Search size={14} style={{ color: "var(--fg-3)" }} />
            <input value={search} onChange={(e) => setSearch(e.target.value)} placeholder="搜索资产名称、标签..." />
          </div>
          <Button variant="subtle" icon={<I.Filter size={13} />}>筛选</Button>
          <Button variant="subtle" icon={<I.Sort size={13} />}>最新</Button>
        </div>

        {selected.length > 0 && (
          <div style={{ marginBottom: 14, padding: "10px 14px", background: "rgba(139,92,246,.08)", border: "1px solid rgba(139,92,246,.3)", borderRadius: 10, display: "flex", alignItems: "center", gap: 10, fontSize: 13 }}>
            <span style={{ color: "var(--fg-1)" }}>已选中 <b style={{ color: "#c4b5fd" }}>{selected.length}</b> 项</span>
            <div style={{ flex: 1 }}></div>
            <Button variant="subtle" size="sm" icon={<I.Download size={12} />}>下载</Button>
            <Button variant="subtle" size="sm" icon={<I.Copy size={12} />}>保存到素材库</Button>
            <Button variant="primary" size="sm" icon={<I.Send size={12} />} onClick={() => openPublish(MOCK.assets.find((a) => a.id === selected[0]))}>批量发布</Button>
          </div>
        )}

        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(180px, 1fr))", gap: 14 }}>
          {paged.map((a) => {
            const isSel = selected.includes(a.id);
            return (
              <div key={a.id}
                className={`fade-in asset-card${isSel ? " asset-card-selected" : ""}`}
              >
                <div onClick={() => toggleSel(a.id)} style={{ aspectRatio: a.type === "image" ? "3/4" : a.type === "video" ? "9/16" : "1/1", background: a.thumb, position: "relative" }}>
                  {a.type === "video" && (
                    <div style={{ position: "absolute", inset: 0, display: "flex", alignItems: "center", justifyContent: "center", color: "rgba(255,255,255,.9)" }}>
                      <I.PlayCircle size={36} />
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
        </div>

        <Pagination total={list.length} page={page} pageSize={ASSET_PAGE_SIZE} onPageChange={setPage} />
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
