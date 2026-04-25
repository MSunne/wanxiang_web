// Content Factory — Jimeng-style compact composer (one big input per mode)
const FACTORY_MODES = [
  { id: "speech", title: "真人口播", desc: "数字分身 + 口播文案 · 像和同事聊天一样告诉 AI 你想要什么", ic: "🎙", color: "#ec4899" },
  { id: "mix",    title: "混剪工厂", desc: "素材自动剪辑 · 3-10 段素材一键成片",                         ic: "✂️", color: "#06b6d4" },
  { id: "ip",     title: "超级IP",  desc: "品牌故事短片 · 电影质感 IP 内容",                              ic: "👑", color: "#8b5cf6" },
  { id: "aivid",  title: "AI 视频", desc: "文生 / 图生视频 · Seedance 2 · Kling · Sora",                 ic: "🎬", color: "#10b981" },
  { id: "aiimg",  title: "AI 生图", desc: "海报 · 封面 · 商品图 · Flux / Midjourney / Ideogram",         ic: "🖼", color: "#fbbf24" },
];

function ContentFactory({ route, setRoute, openPublish }) {
  const sub = route.sub || "speech";
  const setSub = (v) => setRoute({ ...route, sub: v });
  const active = FACTORY_MODES.find((m) => m.id === sub) || FACTORY_MODES[0];

  return (
    <div className="chat-stack">
      {/* 一级：5 个模式 chip 行 */}
      <div className="chat-mode-row">
        {FACTORY_MODES.map((m) => {
          const on = sub === m.id;
          return (
            <button key={m.id} onClick={() => setSub(m.id)}
              className="chat-mode-chip"
              data-active={on}
              style={{ "--c": m.color }}
            >
              <span className="chat-mode-emoji">{m.ic}</span>
              <span className="chat-mode-label">{m.title}</span>
            </button>
          );
        })}
      </div>

      {sub === "speech" && <SpeechComposer  openPublish={openPublish} />}
      {sub === "mix"    && <MixComposer     openPublish={openPublish} />}
      {sub === "ip"     && <IPComposer      openPublish={openPublish} />}
      {sub === "aivid"  && <AIVideoComposer openPublish={openPublish} />}
      {sub === "aiimg"  && <AIImageComposer openPublish={openPublish} />}
    </div>
  );
}

// Reusable — Jimeng-style composer shell
function Composer({ placeholder, richPlaceholder, text, onTextChange, thumbs, onAddThumb, onRemoveThumb, thumbHint, chips, actionLabel = "开始生成", onSubmit, credits, extra }) {
  const empty = !text || !text.trim();
  return (
    <div>
      <div className="chat-composer-card ring-focus" style={{ "--c": richPlaceholder?.accent || "var(--a-blue)" }}>
        <div style={{ display: "flex", alignItems: "flex-start", gap: 12, padding: "16px 18px 14px", position: "relative", zIndex: 1 }}>
          {/* Material stack */}
          <div style={{ display: "flex", flexDirection: "column", gap: 6, flexShrink: 0 }}>
            {thumbs && thumbs.length > 0 && (
              <div style={{ display: "flex", flexWrap: "wrap", gap: 6, maxWidth: 132 }}>
                {thumbs.map((t, i) => (
                  <div key={i} style={{ width: 40, height: 52, borderRadius: 8, background: t.bg || "var(--bg-3)", border: "1px solid var(--line-2)", position: "relative", display: "flex", alignItems: "center", justifyContent: "center", color: "#fff" }}>
                    {t.icon}
                    <button onClick={() => onRemoveThumb(i)} style={{ position: "absolute", top: -6, right: -6, width: 16, height: 16, borderRadius: 999, background: "var(--fg-1)", color: "var(--bg-1)", display: "flex", alignItems: "center", justifyContent: "center" }}>
                      <I.X size={9} stroke={2.5} />
                    </button>
                  </div>
                ))}
              </div>
            )}
            <button onClick={onAddThumb} title={thumbHint} style={{
              width: 56, height: 72, borderRadius: 12,
              background: "var(--bg-2)", border: "1px dashed var(--line-3)",
              display: "flex", alignItems: "center", justifyContent: "center",
              color: "var(--fg-3)", transition: "all .15s",
            }}
            onMouseEnter={(e) => { e.currentTarget.style.borderColor = "var(--a-blue)"; e.currentTarget.style.color = "var(--a-blue)"; }}
            onMouseLeave={(e) => { e.currentTarget.style.borderColor = "var(--line-3)"; e.currentTarget.style.color = "var(--fg-3)"; }}
            >
              <I.Plus size={22} />
            </button>
          </div>

          <div className="composer-textarea-wrap factory-textarea" style={{ "--accent-c": richPlaceholder?.accent || "var(--a-blue)" }}>
            <textarea value={text} onChange={(e) => onTextChange(e.target.value)}
              placeholder={richPlaceholder ? "" : placeholder} rows={3}
              onKeyDown={(e) => { if (e.key === "Enter" && (e.metaKey || e.ctrlKey)) { e.preventDefault(); onSubmit(); } }}
              style={{ width: "100%", background: "transparent", border: 0, resize: "none", color: "var(--fg-0)", fontSize: 15, lineHeight: 1.55, padding: "6px 0", minHeight: 110, fontFamily: "inherit", outline: "none" }}
            />
            {empty && richPlaceholder && (
              <div className="composer-placeholder">
                {richPlaceholder.subtitle && <div className="composer-placeholder-sub">{richPlaceholder.subtitle}</div>}
                {richPlaceholder.example && <div className="composer-placeholder-example">{richPlaceholder.example}</div>}
              </div>
            )}
          </div>
        </div>

        {/* Bottom chip rail */}
        <div className="composer-chip-rail" style={{ position: "relative", zIndex: 1, padding: "12px 14px 12px" }}>
          {chips}
          <div style={{ flex: 1 }}></div>
          {credits && <span style={{ fontSize: 11.5, color: "var(--fg-3)", display: "inline-flex", alignItems: "center", gap: 4, marginRight: 6 }}>
            <I.Diamond size={11} style={{ color: "#f59e0b" }} />{credits} 积分
          </span>}
          <button onClick={onSubmit}
            className={text && text.trim() ? "neon-submit-btn" : "neon-submit-btn neon-submit-btn-idle"}
            style={{
              display: "inline-flex", alignItems: "center", gap: 6,
              padding: "8px 18px", borderRadius: 10,
              fontSize: 13, fontWeight: 600,
            }}>
            <I.Sparkles size={13} />{actionLabel}
          </button>
        </div>
      </div>
      {extra}
    </div>
  );
}

// Small dropdown chip — opens a popover menu
function MenuChip({ icon, label, options, value, onChange, active }) {
  const [open, setOpen] = useState(false);
  const ref = useRef(null);
  useEffect(() => {
    const fn = (e) => { if (ref.current && !ref.current.contains(e.target)) setOpen(false); };
    if (open) document.addEventListener("mousedown", fn);
    return () => document.removeEventListener("mousedown", fn);
  }, [open]);
  const curr = options.find((o) => o.value === value);
  const has = !!curr && value !== undefined && value !== null && value !== "none";
  return (
    <div ref={ref} style={{ position: "relative" }}>
      <button onClick={() => setOpen(!open)}
        className={`menu-chip-3d${has ? " menu-chip-3d-active" : ""}`}
      >
        {icon}{has ? curr.label : label}<I.ChevronDown size={11} className="menu-chip-chevron" />
      </button>
      {open && (
        <div className="scale-in" style={{
          position: "absolute", bottom: "calc(100% + 6px)", left: 0, zIndex: 50,
          minWidth: 160, background: "var(--bg-1)", border: "1px solid var(--line-2)",
          borderRadius: 10, padding: 4, boxShadow: "var(--shadow-lg)",
        }}>
          {options.map((o) => (
            <button key={String(o.value)} onClick={() => { onChange(o.value); setOpen(false); }} style={{
              display: "flex", alignItems: "center", gap: 7, width: "100%",
              padding: "7px 10px", borderRadius: 6, fontSize: 12.5,
              color: value === o.value ? "var(--a-blue)" : "var(--fg-1)",
              background: value === o.value ? "rgba(47,111,235,.08)" : "transparent", textAlign: "left",
            }}
            onMouseEnter={(e) => { if (value !== o.value) e.currentTarget.style.background = "var(--bg-2)"; }}
            onMouseLeave={(e) => { if (value !== o.value) e.currentTarget.style.background = "transparent"; }}
            >
              {o.icon}<span style={{ flex: 1 }}>{o.label}</span>
              {o.hint && <span style={{ fontSize: 10.5, color: "var(--fg-3)" }}>{o.hint}</span>}
            </button>
          ))}
        </div>
      )}
    </div>
  );
}

// ——— 真人口播 ———
function SpeechComposer({ openPublish }) {
  const [material, setMaterial] = useState([]);
  const [copy, setCopy] = useState("");
  const [voice, setVoice] = useState("v1");
  const [lang, setLang] = useState("cn");
  const [music, setMusic] = useState("none");
  const [ratio, setRatio] = useState("9:16");
  const [caption, setCaption] = useState("wordbyword");
  const [saveMat, setSaveMat] = useState(false);
  const [picker, setPicker] = useState(false);
  const [task, setTask] = useState(null);
  const [done, setDone] = useState(null);
  const toast = useToast();

  const submit = () => {
    if (material.length === 0) return toast({ msg: "请选择或上传视频素材", kind: "warn" });
    if (!copy.trim()) return toast({ msg: "请填写口播文案", kind: "warn" });
    if (lang === "en" && /[\u4e00-\u9fa5]/.test(copy)) toast({ msg: "文案含中文但选择了 English,语音和字幕将以选中语言为准", kind: "warn", duration: 4500 });
    if (music === "none") toast({ msg: "未选择背景音乐,将制作纯口播视频", kind: "info" });
    setTask({ title: "真人口播制作中" });
  };

  return (
    <>
      <Composer
        richPlaceholder={{
          title: "真人口播",
          subtitle: "数字分身 + 口播文案 · 像和同事聊天一样告诉 AI 你想要什么",
          example: "例如「姐妹们这支精华液我回购 3 次了，30 天黑头真的少了好多…」",
          accent: "#ec4899",
        }}
        text={copy} onTextChange={setCopy}
        thumbs={material.map(() => ({ bg: "linear-gradient(135deg,#ec4899,#8b5cf6)", icon: <I.Video size={16} /> }))}
        onAddThumb={() => setPicker(true)} onRemoveThumb={(i) => setMaterial(material.filter((_, j) => j !== i))}
        thumbHint="选择/上传真人视频素材"
        credits={85}
        onSubmit={submit}
        chips={<>
          <MenuChip icon={<I.Speaker size={11} />} label="音色" value={voice} onChange={setVoice} options={MOCK.models.voice.map((v) => ({ value: v.value, label: v.label, hint: v.desc }))} />
          <MenuChip icon={<I.Globe size={11} />} label="语言" value={lang} onChange={setLang} options={MOCK.models.language} />
          <MenuChip icon={<I.Music size={11} />} label="BGM" value={music} onChange={setMusic} options={MOCK.models.music} />
          <MenuChip icon={<I.Aspect size={11} />} label="比例" value={ratio} onChange={setRatio} options={[{value:"9:16",label:"9:16 竖"},{value:"16:9",label:"16:9 横"},{value:"1:1",label:"1:1 方"}]} />
          <MenuChip icon={<I.Text size={11} />} label="字幕" value={caption} onChange={setCaption} options={[{value:"wordbyword",label:"逐字高亮"},{value:"line",label:"整句"},{value:"none",label:"无字幕"}]} />
          <button onClick={() => setSaveMat(!saveMat)} style={{
            display: "inline-flex", alignItems: "center", gap: 5, padding: "6px 11px", borderRadius: 999,
            background: saveMat ? "rgba(16,185,129,.1)" : "var(--bg-2)",
            border: "1px solid " + (saveMat ? "rgba(16,185,129,.25)" : "var(--line-1)"),
            fontSize: 12, color: saveMat ? "#10b981" : "var(--fg-2)",
          }}>
            <I.Folder size={11} />{saveMat ? "已存至素材" : "另存素材"}
          </button>
        </>}
        extra={<Hints items={[
          {ic:<I.Warn size={12}/>,c:"#f59e0b",t:"文案与语言不一致时,最终语音和字幕以选中语言为准"},
          {ic:<I.Info size={12}/>,c:"var(--a-blue)",t:"生成成功默认保存到资产中心 30 天;勾选「另存素材」可在后续创作中选用"},
        ]} />}
      />
      <MaterialPicker open={picker} onClose={() => setPicker(false)} filter="video" onPick={(arr) => setMaterial([...material, ...arr])} />
      <GenerateTaskModal open={!!task} config={task} onClose={() => setTask(null)} onDone={() => { setTask(null); setDone({ name: "真人口播 · 夏季护肤 15s", thumb: "linear-gradient(135deg,#ec4899,#8b5cf6)", type: "video", size: "2.4MB", duration: "0:15" }); }} />
      <CompletionModal result={done} onClose={() => setDone(null)} openPublish={openPublish} />
    </>
  );
}

function MixComposer({ openPublish }) {
  const [material, setMaterial] = useState([]);
  const [copy, setCopy] = useState("");
  const [lang, setLang] = useState("cn");
  const [music, setMusic] = useState("none");
  const [ratio, setRatio] = useState("9:16");
  const [dur, setDur] = useState("30");
  const [picker, setPicker] = useState(false);
  const [task, setTask] = useState(null);
  const toast = useToast();
  return (
    <>
      <Composer
        richPlaceholder={{
          title: "混剪工厂",
          subtitle: "3-10 段素材一键成片 · 自动卡点 · 智能转场",
          example: "例如「卡点节奏快一些，前 3 秒要抓眼球，重点突出产品质感」",
          accent: "#06b6d4",
        }}
        text={copy} onTextChange={setCopy}
        thumbs={material.map(() => ({ bg: "linear-gradient(135deg,#06b6d4,#2f6feb)", icon: <I.Video size={16} /> }))}
        onAddThumb={() => setPicker(true)} onRemoveThumb={(i) => setMaterial(material.filter((_, j) => j !== i))}
        thumbHint="选择/上传 3-10 段素材"
        credits={160}
        onSubmit={() => {
          if (material.length < 2) return toast({ msg: "至少添加 2 段素材", kind: "warn" });
          if (!copy.trim()) return toast({ msg: "请填写文案", kind: "warn" });
          if (music === "none") toast({ msg: "未选 BGM,将按文案节奏自动合成", kind: "info" });
          setTask({ title: "混剪中" });
        }}
        chips={<>
          <MenuChip icon={<I.Music size={11} />} label="BGM" value={music} onChange={setMusic} options={MOCK.models.music} />
          <MenuChip icon={<I.Globe size={11} />} label="语言" value={lang} onChange={setLang} options={MOCK.models.language} />
          <MenuChip icon={<I.Clock size={11} />} label="时长" value={dur} onChange={setDur} options={[{value:"15",label:"15s"},{value:"30",label:"30s"},{value:"60",label:"60s"}]} />
          <MenuChip icon={<I.Aspect size={11} />} label="比例" value={ratio} onChange={setRatio} options={[{value:"9:16",label:"9:16 竖"},{value:"16:9",label:"16:9 横"},{value:"1:1",label:"1:1 方"}]} />
        </>}
      />
      <MaterialPicker open={picker} onClose={() => setPicker(false)} filter="all" onPick={(arr) => setMaterial([...material, ...arr])} />
      <GenerateTaskModal open={!!task} config={task} onClose={() => setTask(null)} onDone={() => { setTask(null); toast({ msg: "混剪视频已生成,保存至资产中心", kind: "success" }); }} />
    </>
  );
}

function IPComposer({ openPublish }) {
  const [material, setMaterial] = useState([]);
  const [copy, setCopy] = useState("");
  const [voice, setVoice] = useState("v1");
  const [lang, setLang] = useState("cn");
  const [music, setMusic] = useState("m1");
  const [ratio, setRatio] = useState("9:16");
  const [picker, setPicker] = useState(false);
  const [task, setTask] = useState(null);
  const toast = useToast();
  return (
    <>
      <Composer
        richPlaceholder={{
          title: "超级 IP",
          subtitle: "电影质感品牌故事短片 · 人物 + 产品 · 一镜到底",
          example: "例如「我们是新锐有机护肤品牌，三位创始人来自皮肤研究所…」",
          accent: "#8b5cf6",
        }}
        text={copy} onTextChange={setCopy}
        thumbs={material.map(() => ({ bg: "linear-gradient(135deg,#8b5cf6,#2f6feb)", icon: <I.Image size={16} /> }))}
        onAddThumb={() => setPicker(true)} onRemoveThumb={(i) => setMaterial(material.filter((_, j) => j !== i))}
        thumbHint="上传人物/产品实拍图"
        credits={240}
        onSubmit={() => {
          if (material.length === 0 || !copy.trim()) return toast({ msg: "请上传实拍图并填写故事文案", kind: "warn" });
          setTask({ title: "超级 IP 制作中" });
        }}
        chips={<>
          <MenuChip icon={<I.Speaker size={11} />} label="音色" value={voice} onChange={setVoice} options={MOCK.models.voice.map((v) => ({ value: v.value, label: v.label }))} />
          <MenuChip icon={<I.Globe size={11} />} label="语言" value={lang} onChange={setLang} options={MOCK.models.language} />
          <MenuChip icon={<I.Music size={11} />} label="BGM" value={music} onChange={setMusic} options={MOCK.models.music} />
          <MenuChip icon={<I.Aspect size={11} />} label="比例" value={ratio} onChange={setRatio} options={[{value:"9:16",label:"9:16 竖"},{value:"16:9",label:"16:9 横"}]} />
        </>}
      />
      <MaterialPicker open={picker} onClose={() => setPicker(false)} filter="image" onPick={(arr) => setMaterial([...material, ...arr])} />
      <GenerateTaskModal open={!!task} config={task} onClose={() => setTask(null)} onDone={() => { setTask(null); toast({ msg: "超级 IP 视频已生成", kind: "success" }); }} />
    </>
  );
}

function AIVideoComposer({ openPublish }) {
  const [ref, setRef] = useState([]);
  const [copy, setCopy] = useState("");
  const [model, setModel] = useState("seedance2");
  const [dur, setDur] = useState("5");
  const [ratio, setRatio] = useState("9:16");
  const [picker, setPicker] = useState(false);
  const [task, setTask] = useState(null);
  const toast = useToast();
  return (
    <>
      <Composer
        richPlaceholder={{
          title: "AI 视频",
          subtitle: "Seedance 2.0 · Kling · Sora · Runway · 即梦",
          example: "上传参考、输入文字或 @ 主体，创意无限可能",
          accent: "#10b981",
        }}
        text={copy} onTextChange={setCopy}
        thumbs={ref.map(() => ({ bg: "linear-gradient(135deg,#10b981,#06b6d4)", icon: <I.Image size={16} /> }))}
        onAddThumb={() => setPicker(true)} onRemoveThumb={(i) => setRef(ref.filter((_, j) => j !== i))}
        thumbHint="上传首帧参考图 (可选)"
        credits={dur === "5" ? 60 : dur === "8" ? 100 : 120}
        onSubmit={() => { if (!copy.trim()) return toast({ msg: "请输入提示词", kind: "warn" }); setTask({ title: "AI 视频生成中" }); }}
        chips={<>
          <MenuChip icon={<I.Cube size={11} />} label="模型" value={model} onChange={setModel} options={MOCK.models.video.map((m) => ({ value: m.value, label: m.label }))} />
          <MenuChip icon={<I.Clock size={11} />} label="时长" value={dur} onChange={setDur} options={[{value:"5",label:"5s"},{value:"8",label:"8s"},{value:"10",label:"10s"}]} />
          <MenuChip icon={<I.Aspect size={11} />} label="比例" value={ratio} onChange={setRatio} options={[{value:"9:16",label:"9:16 竖"},{value:"16:9",label:"16:9 横"},{value:"1:1",label:"1:1 方"}]} />
        </>}
      />
      <MaterialPicker open={picker} onClose={() => setPicker(false)} filter="image" onPick={(arr) => setRef([...ref, ...arr])} />
      <GenerateTaskModal open={!!task} config={task} onClose={() => setTask(null)} onDone={() => { setTask(null); toast({ msg: "AI 视频已生成", kind: "success" }); }} />
    </>
  );
}

function AIImageComposer({ openPublish }) {
  const [ref, setRef] = useState([]);
  const [copy, setCopy] = useState("");
  const [model, setModel] = useState("flux");
  const [ratio, setRatio] = useState("3:4");
  const [count, setCount] = useState(4);
  const [picker, setPicker] = useState(false);
  const [task, setTask] = useState(null);
  const toast = useToast();
  return (
    <>
      <Composer
        richPlaceholder={{
          title: "AI 生图",
          subtitle: "海报 · 封面 · 商品图 · Flux / Midjourney / Ideogram",
          example: "例如「小红书封面，早 C 晚 A 护肤攻略，明亮清新，加粗文字标题」",
          accent: "#fbbf24",
        }}
        text={copy} onTextChange={setCopy}
        thumbs={ref.map(() => ({ bg: "linear-gradient(135deg,#fbbf24,#f43f5e)", icon: <I.Image size={16} /> }))}
        onAddThumb={() => setPicker(true)} onRemoveThumb={(i) => setRef(ref.filter((_, j) => j !== i))}
        thumbHint="上传参考图 (可选)"
        credits={count * 8}
        onSubmit={() => { if (!copy.trim()) return toast({ msg: "请输入提示词", kind: "warn" }); setTask({ title: "AI 生图中" }); }}
        chips={<>
          <MenuChip icon={<I.Cube size={11} />} label="模型" value={model} onChange={setModel} options={MOCK.models.image.map((m) => ({ value: m.value, label: m.label }))} />
          <MenuChip icon={<I.Aspect size={11} />} label="比例" value={ratio} onChange={setRatio} options={[{value:"3:4",label:"3:4 竖"},{value:"1:1",label:"1:1 方"},{value:"16:9",label:"16:9 横"},{value:"9:16",label:"9:16 长"}]} />
          <MenuChip icon={<I.Grid size={11} />} label="数量" value={count} onChange={setCount} options={[{value:1,label:"1 张"},{value:2,label:"2 张"},{value:4,label:"4 张"},{value:6,label:"6 张"}]} />
        </>}
      />
      <MaterialPicker open={picker} onClose={() => setPicker(false)} filter="image" onPick={(arr) => setRef([...ref, ...arr])} />
      <GenerateTaskModal open={!!task} config={task} onClose={() => setTask(null)} onDone={() => { setTask(null); toast({ msg: `${count} 张图片已生成,保存至资产中心`, kind: "success" }); }} />
    </>
  );
}

function Hints({ items }) {
  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 6, marginTop: 14, fontSize: 11.5, color: "var(--fg-3)", textAlign: "center" }}>
      {items.map((it, i) => (
        <div key={i} style={{ display: "inline-flex", alignItems: "center", justifyContent: "center", gap: 6 }}>
          <span style={{ color: it.c }}>{it.ic}</span>{it.t}
        </div>
      ))}
    </div>
  );
}

function CompletionModal({ result, onClose, openPublish }) {
  return (
    <Modal open={!!result} onClose={onClose} title="制作完成 🎉" width={420}
      footer={<>
        <Button variant="subtle" onClick={onClose}>关闭</Button>
        <Button variant="outline" icon={<I.Folder size={13} />}>前往资产中心</Button>
        <Button variant="primary" icon={<I.Send size={13} />} onClick={() => { openPublish(result); onClose(); }}>发布到平台</Button>
      </>}
    >
      {result && <div style={{ textAlign: "center" }}>
        <div style={{ aspectRatio: "9/16", width: 200, margin: "0 auto 16px", borderRadius: 14, background: result.thumb, display: "flex", alignItems: "center", justifyContent: "center", color: "#fff" }}>
          <I.PlayCircle size={44} />
        </div>
        <div style={{ fontSize: 14, fontWeight: 500 }}>{result.name}</div>
        <div style={{ fontSize: 12, color: "var(--fg-3)", marginTop: 4 }}>已保存到资产中心 · 保留 30 天</div>
      </div>}
    </Modal>
  );
}

window.ContentFactory = ContentFactory;
