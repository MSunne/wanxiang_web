// Material picker modal — choose from asset library
function MaterialPicker({ open, onClose, onPick, filter = "all", multi = true }) {
  const [selected, setSelected] = useState([]);
  const [tab, setTab] = useState(filter);
  useEffect(() => { if (open) setSelected([]); }, [open]);
  const items = MOCK.assets.filter((a) => {
    if (tab === "all") return true;
    if (tab === "video") return a.type === "video";
    if (tab === "image") return a.type === "image";
    if (tab === "audio") return a.type === "material" && a.tags?.includes("音频");
    if (tab === "material") return a.type === "material" || a.tags?.includes("原素材");
    return true;
  });

  const toggle = (id) => {
    if (multi) setSelected((s) => s.includes(id) ? s.filter((x) => x !== id) : [...s, id]);
    else setSelected([id]);
  };

  return (
    <Modal open={open} onClose={onClose} title="从素材库选择" width={760}
      footer={<>
        <Button variant="subtle" onClick={onClose}>取消</Button>
        <Button variant="primary" disabled={selected.length === 0} onClick={() => { onPick(selected.map((id) => MOCK.assets.find((a) => a.id === id))); onClose(); }}>
          选择 {selected.length > 0 && `(${selected.length})`}
        </Button>
      </>}
    >
      <div style={{ display: "flex", gap: 6, marginBottom: 14 }}>
        {[
          { v: "all", l: "全部" },
          { v: "video", l: "视频" },
          { v: "image", l: "图片" },
          { v: "audio", l: "音频" },
          { v: "material", l: "原素材" },
        ].map((t) => (
          <Chip key={t.v} active={tab === t.v} onClick={() => setTab(t.v)}>{t.l}</Chip>
        ))}
      </div>
      <div style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: 10 }}>
        {items.map((a) => {
          const isSel = selected.includes(a.id);
          return (
            <button key={a.id} onClick={() => toggle(a.id)}
              style={{
                position: "relative", textAlign: "left",
                borderRadius: 12, overflow: "hidden",
                border: "2px solid " + (isSel ? "#8b5cf6" : "var(--line-1)"),
                background: "var(--bg-2)",
                transition: "all .15s",
              }}
            >
              <div style={{ aspectRatio: "1/1", background: a.thumb, position: "relative" }}>
                {a.type === "video" && (
                  <div style={{ position: "absolute", inset: 0, display: "flex", alignItems: "center", justifyContent: "center", color: "rgba(255,255,255,.9)" }}>
                    <I.PlayCircle size={32} />
                  </div>
                )}
                {a.duration && <div style={{ position: "absolute", bottom: 6, right: 6, padding: "2px 6px", background: "rgba(0,0,0,.6)", borderRadius: 4, fontSize: 10, color: "#fff" }}>{a.duration}</div>}
                {isSel && (
                  <div style={{ position: "absolute", top: 6, right: 6, width: 22, height: 22, borderRadius: 999, background: "var(--a-grad)", display: "flex", alignItems: "center", justifyContent: "center", color: "#fff" }}>
                    <I.Check size={13} stroke={2.5} />
                  </div>
                )}
              </div>
              <div style={{ padding: 8 }}>
                <div style={{ fontSize: 11.5, color: "var(--fg-1)", overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>{a.name}</div>
                <div style={{ fontSize: 10, color: "var(--fg-3)", marginTop: 2 }}>{a.date}</div>
              </div>
            </button>
          );
        })}
      </div>
    </Modal>
  );
}

// Generate task — simulated progress modal
function GenerateTaskModal({ open, onClose, config, onDone }) {
  const [progress, setProgress] = useState(0);
  const [stage, setStage] = useState(0);
  const stages = ["准备素材", "生成画面", "合成音频", "渲染字幕", "导出视频"];
  useEffect(() => {
    if (!open) { setProgress(0); setStage(0); return; }
    const t = setInterval(() => {
      setProgress((p) => {
        const next = p + 2 + Math.random() * 4;
        if (next >= 100) {
          clearInterval(t);
          setTimeout(() => onDone?.(), 500);
          return 100;
        }
        setStage(Math.min(4, Math.floor(next / 20)));
        return next;
      });
    }, 140);
    return () => clearInterval(t);
  }, [open, onDone]);

  return (
    <Modal open={open} onClose={onClose} width={440}
      footer={<Button variant="subtle" onClick={onClose}>后台运行</Button>}
    >
      <div style={{ textAlign: "center", padding: "12px 0 4px" }}>
        <div style={{
          width: 72, height: 72, margin: "0 auto 20px", borderRadius: 999,
          background: "var(--a-grad-soft)", display: "flex", alignItems: "center", justifyContent: "center",
          position: "relative",
        }}>
          <div style={{
            position: "absolute", inset: -4, borderRadius: 999,
            border: "2px solid transparent",
            borderTopColor: "#a78bfa", borderRightColor: "#60a5fa",
          }} className="spin"></div>
          <I.Sparkles size={30} style={{ color: "#c4b5fd" }} />
        </div>
        <div style={{ fontSize: 16, fontWeight: 600 }}>{config?.title || "AI 创作中"}</div>
        <div style={{ fontSize: 12.5, color: "var(--fg-2)", marginTop: 6 }}>{stages[stage]} · {Math.round(progress)}%</div>
        <div style={{ marginTop: 18, height: 6, background: "var(--bg-3)", borderRadius: 999, overflow: "hidden" }}>
          <div style={{ width: `${progress}%`, height: "100%", background: "var(--a-grad)", transition: "width .2s" }}></div>
        </div>
        <div style={{ marginTop: 16, display: "flex", justifyContent: "space-between", gap: 4 }}>
          {stages.map((s, i) => (
            <div key={i} style={{ flex: 1, textAlign: "center" }}>
              <div style={{ width: 20, height: 20, margin: "0 auto 4px", borderRadius: 999, background: i <= stage ? "var(--a-grad)" : "var(--bg-3)", color: "#fff", display: "flex", alignItems: "center", justifyContent: "center" }}>
                {i < stage ? <I.Check size={11} stroke={2.5} /> : <div style={{ width: 6, height: 6, borderRadius: 999, background: i === stage ? "#fff" : "var(--fg-3)" }}></div>}
              </div>
              <div style={{ fontSize: 10, color: i <= stage ? "var(--fg-1)" : "var(--fg-3)" }}>{s}</div>
            </div>
          ))}
        </div>
      </div>
    </Modal>
  );
}

// Publish flow modal — platform → account → copy/topic → expired hint
function PublishModal({ open, onClose, asset }) {
  const [step, setStep] = useState(1);
  const [picked, setPicked] = useState({ platforms: [], accounts: [], title: "", body: "", topics: [] });
  const toast = useToast();
  useEffect(() => { if (open) { setStep(1); setPicked({ platforms: [], accounts: [], title: asset?.name || "", body: "", topics: [] }); } }, [open, asset]);

  const togglePlatform = (id) => setPicked((p) => ({ ...p, platforms: p.platforms.includes(id) ? p.platforms.filter((x) => x !== id) : [...p.platforms, id] }));
  const toggleAccount = (id) => {
    const acc = MOCK.accounts.find((a) => a.id === id);
    if (acc?.expired) { toast({ msg: `账号「${acc.name}」认证已过期，请前往 OmniBull 重新登录`, kind: "warn", duration: 5000 }); return; }
    setPicked((p) => ({ ...p, accounts: p.accounts.includes(id) ? p.accounts.filter((x) => x !== id) : [...p.accounts, id] }));
  };

  const availableAccounts = MOCK.accounts.filter((a) => picked.platforms.includes(a.platform));
  const validAccounts = picked.accounts.filter((id) => !MOCK.accounts.find((a) => a.id === id)?.expired);

  const submit = () => {
    if (validAccounts.length === 0) { toast({ msg: "请至少选择一个有效账号", kind: "warn" }); return; }
    toast({ msg: `已提交发布任务,将同步至 ${validAccounts.length} 个账号`, kind: "success" });
    onClose();
  };

  return (
    <Modal open={open} onClose={onClose} title="发布到自媒体平台" width={640}
      footer={<>
        {step > 1 && <Button variant="subtle" onClick={() => setStep(step - 1)}>上一步</Button>}
        <div style={{ flex: 1 }}></div>
        <Button variant="subtle" onClick={onClose}>取消</Button>
        {step < 3 ? (
          <Button variant="primary" disabled={step === 1 ? picked.platforms.length === 0 : picked.accounts.length === 0} onClick={() => setStep(step + 1)}>下一步</Button>
        ) : (
          <Button variant="primary" icon={<I.Send size={13} />} onClick={submit}>立即发布</Button>
        )}
      </>}
    >
      {/* Stepper */}
      <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 22, fontSize: 12 }}>
        {["选择平台", "选择账号", "文案与话题"].map((label, i) => {
          const n = i + 1;
          const active = step === n, done = step > n;
          return (
            <React.Fragment key={i}>
              <div style={{ display: "flex", alignItems: "center", gap: 7 }}>
                <div style={{
                  width: 22, height: 22, borderRadius: 999,
                  background: active ? "var(--a-grad)" : done ? "rgba(139,92,246,.2)" : "var(--bg-3)",
                  color: active ? "#fff" : done ? "#c4b5fd" : "var(--fg-3)",
                  display: "flex", alignItems: "center", justifyContent: "center",
                  fontSize: 11, fontWeight: 600,
                }}>{done ? <I.Check size={12} stroke={2.5} /> : n}</div>
                <div style={{ color: active ? "var(--fg-0)" : "var(--fg-2)", fontWeight: active ? 600 : 400 }}>{label}</div>
              </div>
              {i < 2 && <div style={{ flex: 1, height: 1, background: done ? "rgba(139,92,246,.3)" : "var(--line-1)" }}></div>}
            </React.Fragment>
          );
        })}
      </div>

      {step === 1 && (
        <div>
          {asset && (
            <div style={{ display: "flex", gap: 12, padding: 12, background: "var(--bg-2)", borderRadius: 10, marginBottom: 16 }}>
              <div style={{ width: 60, height: 60, borderRadius: 8, background: asset.thumb, flexShrink: 0 }}></div>
              <div>
                <div style={{ fontSize: 13, fontWeight: 500 }}>{asset.name}</div>
                <div style={{ fontSize: 11.5, color: "var(--fg-3)", marginTop: 3 }}>{asset.duration || asset.size} · {asset.date}</div>
              </div>
            </div>
          )}
          <div style={{ fontSize: 12.5, color: "var(--fg-2)", marginBottom: 10 }}>选择要发布的目标平台 (可多选)</div>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: 10 }}>
            {MOCK.platforms.map((p) => {
              const on = picked.platforms.includes(p.id);
              return (
                <button key={p.id} onClick={() => togglePlatform(p.id)} disabled={p.accounts === 0}
                  style={{
                    padding: "14px 10px", borderRadius: 12,
                    background: on ? "rgba(139,92,246,.1)" : "var(--bg-2)",
                    border: "1.5px solid " + (on ? "rgba(139,92,246,.4)" : "var(--line-1)"),
                    opacity: p.accounts === 0 ? 0.4 : 1,
                    display: "flex", flexDirection: "column", alignItems: "center", gap: 6,
                    position: "relative",
                  }}
                >
                  <div style={{ fontSize: 26 }}>{p.icon}</div>
                  <div style={{ fontSize: 12, color: "var(--fg-1)", fontWeight: 500 }}>{p.name}</div>
                  <div style={{ fontSize: 10, color: "var(--fg-3)" }}>{p.accounts} 个账号</div>
                  {on && <div style={{ position: "absolute", top: 6, right: 6, color: "#a78bfa" }}><I.Check size={14} stroke={2.5} /></div>}
                </button>
              );
            })}
          </div>
        </div>
      )}

      {step === 2 && (
        <div>
          <div style={{ fontSize: 12.5, color: "var(--fg-2)", marginBottom: 10 }}>选择发布账号 (过期账号需要在 OmniBull 重新登录)</div>
          {availableAccounts.length === 0 && <div style={{ padding: 30, textAlign: "center", color: "var(--fg-3)" }}>该平台下还没有已授权的账号</div>}
          <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
            {availableAccounts.map((a) => {
              const on = picked.accounts.includes(a.id);
              const p = MOCK.platforms.find((x) => x.id === a.platform);
              return (
                <button key={a.id} onClick={() => toggleAccount(a.id)}
                  style={{
                    display: "flex", alignItems: "center", gap: 12,
                    padding: "11px 14px", borderRadius: 10,
                    background: on ? "rgba(139,92,246,.08)" : "var(--bg-2)",
                    border: "1.5px solid " + (on ? "rgba(139,92,246,.35)" : "var(--line-1)"),
                    textAlign: "left",
                  }}
                >
                  <div style={{ width: 34, height: 34, borderRadius: 8, background: "var(--bg-3)", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 18 }}>{p.icon}</div>
                  <div style={{ flex: 1 }}>
                    <div style={{ fontSize: 13.5, color: "var(--fg-0)", fontWeight: 500 }}>{a.name}</div>
                    <div style={{ fontSize: 11, color: "var(--fg-3)", marginTop: 2 }}>{p.name} · {a.followers} 粉丝</div>
                  </div>
                  {a.expired ? (
                    <Chip variant="danger" icon={<I.Warn size={11} />}>认证过期</Chip>
                  ) : (
                    <div style={{
                      width: 20, height: 20, borderRadius: 6,
                      border: "1.5px solid " + (on ? "var(--a-violet)" : "var(--line-3)"),
                      background: on ? "var(--a-grad)" : "transparent",
                      display: "flex", alignItems: "center", justifyContent: "center", color: "#fff",
                    }}>{on && <I.Check size={12} stroke={2.5} />}</div>
                  )}
                </button>
              );
            })}
          </div>
        </div>
      )}

      {step === 3 && (
        <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
          <Field label="标题" required>
            <TextInput value={picked.title} onChange={(v) => setPicked({ ...picked, title: v })} placeholder="输入发布标题..." />
          </Field>
          <Field label="正文" required hint="AI 会根据平台调性自动改写">
            <TextArea value={picked.body} onChange={(v) => setPicked({ ...picked, body: v })} placeholder="输入正文内容,可以 @商品 / @话题..." rows={4} />
          </Field>
          <Field label="话题标签" hint="回车添加">
            <div style={{
              display: "flex", flexWrap: "wrap", gap: 6,
              padding: "8px 10px", background: "var(--bg-2)",
              border: "1px solid var(--line-1)", borderRadius: 10, minHeight: 44,
            }}>
              {picked.topics.map((t, i) => (
                <Chip key={i} variant="info" onClick={() => setPicked({ ...picked, topics: picked.topics.filter((_, j) => j !== i) })}>
                  #{t} <I.Close size={10} />
                </Chip>
              ))}
              <input
                placeholder={picked.topics.length === 0 ? "#护肤 #早C晚A ..." : ""}
                onKeyDown={(e) => {
                  if (e.key === "Enter" && e.target.value.trim()) {
                    setPicked({ ...picked, topics: [...picked.topics, e.target.value.trim().replace(/^#/, "")] });
                    e.target.value = "";
                  }
                }}
                style={{ background: "transparent", border: 0, color: "var(--fg-0)", fontSize: 13, padding: "3px 0", flex: 1, minWidth: 120 }}
              />
            </div>
          </Field>
          <div style={{ padding: 12, background: "rgba(59,130,246,.06)", border: "1px solid rgba(59,130,246,.2)", borderRadius: 10, fontSize: 12, color: "var(--fg-1)", display: "flex", gap: 10 }}>
            <div style={{ color: "#60a5fa" }}><I.Info size={16} /></div>
            <div>即将发布到 <span style={{ color: "#60a5fa", fontWeight: 600 }}>{validAccounts.length}</span> 个账号。AI 会自动根据各平台调性改写标题和首段,避免重复导致的限流。</div>
          </div>
        </div>
      )}
    </Modal>
  );
}

window.MaterialPicker = MaterialPicker;
window.GenerateTaskModal = GenerateTaskModal;
window.PublishModal = PublishModal;
