// Shared UI primitives
const { useState, useEffect, useRef, useMemo, useCallback, createContext, useContext } = React;

// ——— Button ———
function Button({ variant = "ghost", size = "md", icon, children, onClick, disabled, active, full, className = "", ...rest }) {
  const base = {
    display: "inline-flex", alignItems: "center", justifyContent: "center",
    gap: 6, whiteSpace: "nowrap",
    borderRadius: size === "sm" ? 8 : 10,
    padding: size === "sm" ? "6px 10px" : size === "lg" ? "10px 18px" : "8px 14px",
    fontSize: size === "sm" ? 12.5 : 13.5,
    fontWeight: 500,
    transition: "all .15s ease",
    cursor: disabled ? "not-allowed" : "pointer",
    opacity: disabled ? 0.45 : 1,
    width: full ? "100%" : "auto",
    border: "1px solid transparent",
    letterSpacing: "-0.005em",
  };
  const variants = {
    primary: { background: "var(--a-grad)", color: "#fff", boxShadow: "0 4px 14px -6px rgba(59,130,246,.6)" },
    solid: { background: "var(--fg-0)", color: "#0a0a0f" },
    ghost: { background: active ? "var(--bg-3)" : "transparent", color: active ? "var(--fg-0)" : "var(--fg-1)", border: "1px solid " + (active ? "var(--line-2)" : "transparent") },
    outline: { background: active ? "var(--bg-3)" : "var(--bg-2)", color: "var(--fg-0)", border: "1px solid var(--line-2)" },
    subtle: { background: "var(--bg-3)", color: "var(--fg-1)", border: "1px solid var(--line-1)" },
    danger: { background: "rgba(244,63,94,.12)", color: "#fb7185", border: "1px solid rgba(244,63,94,.25)" },
  };
  return (
    <button
      onClick={disabled ? undefined : onClick}
      style={{ ...base, ...variants[variant] }}
      className={className}
      disabled={disabled}
      {...rest}
    >
      {icon}{children}
    </button>
  );
}

// ——— Chip / Tag ———
function Chip({ active, children, icon, onClick, variant = "default" }) {
  const colors = {
    default: { bg: active ? "rgba(139,92,246,.14)" : "var(--bg-2)", fg: active ? "#c4b5fd" : "var(--fg-2)", bd: active ? "rgba(139,92,246,.4)" : "var(--line-1)" },
    success: { bg: "rgba(16,185,129,.1)", fg: "#34d399", bd: "rgba(16,185,129,.25)" },
    warn: { bg: "rgba(245,158,11,.1)", fg: "#fbbf24", bd: "rgba(245,158,11,.25)" },
    danger: { bg: "rgba(244,63,94,.1)", fg: "#fb7185", bd: "rgba(244,63,94,.25)" },
    info: { bg: "rgba(59,130,246,.1)", fg: "#60a5fa", bd: "rgba(59,130,246,.25)" },
  };
  const c = colors[variant];
  return (
    <button
      onClick={onClick}
      style={{
        display: "inline-flex", alignItems: "center", gap: 4,
        padding: "3px 9px", borderRadius: 999,
        background: c.bg, color: c.fg,
        border: `1px solid ${c.bd}`,
        fontSize: 11.5, fontWeight: 500,
        cursor: onClick ? "pointer" : "default",
        transition: "all .15s ease",
      }}
    >
      {icon}{children}
    </button>
  );
}

// ——— Card ——— (玻璃 + 3D 立体)
function Card({ children, padding = 20, hoverable, onClick, style, glow }) {
  const [hover, setHover] = useState(false);
  return (
    <div
      className={`oc-card${hoverable ? " oc-card-hoverable" : ""}${glow ? " oc-card-glow" : ""}${hover ? " hovering" : ""}`}
      onClick={onClick}
      onMouseEnter={() => setHover(true)}
      onMouseLeave={() => setHover(false)}
      style={{ padding, cursor: onClick ? "pointer" : "default", ...style }}
    >
      {children}
    </div>
  );
}

// ——— Modal ———
function Modal({ open, onClose, children, width = 560, title, footer }) {
  useEffect(() => {
    if (!open) return;
    const h = (e) => e.key === "Escape" && onClose?.();
    window.addEventListener("keydown", h);
    return () => window.removeEventListener("keydown", h);
  }, [open, onClose]);

  if (!open) return null;
  return (
    <div
      onClick={onClose}
      className="oc-modal-backdrop"
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="scale-in oc-modal"
        style={{ width, maxWidth: "92vw", maxHeight: "88vh" }}
      >
        {title && (
          <div className="oc-modal-header">
            <div style={{ fontSize: 15, fontWeight: 600 }}>{title}</div>
            <button onClick={onClose} className="oc-modal-close" aria-label="关闭">
              <I.Close size={18} />
            </button>
          </div>
        )}
        <div className="oc-modal-body">{children}</div>
        {footer && (
          <div className="oc-modal-footer">{footer}</div>
        )}
      </div>
    </div>
  );
}

// ——— Popover ———
function Popover({ anchor, open, onClose, children, align = "right", width = 340 }) {
  const ref = useRef(null);
  useEffect(() => {
    if (!open) return;
    const h = (e) => { if (ref.current && !ref.current.contains(e.target) && anchor?.current && !anchor.current.contains(e.target)) onClose?.(); };
    setTimeout(() => document.addEventListener("mousedown", h), 10);
    return () => document.removeEventListener("mousedown", h);
  }, [open, anchor, onClose]);

  if (!open || !anchor?.current) return null;
  const rect = anchor.current.getBoundingClientRect();
  const top = rect.bottom + 8;
  const left = align === "right" ? rect.right - width : rect.left;
  return (
    <div
      ref={ref}
      className="scale-in oc-popover"
      style={{ position: "fixed", top, left, width, zIndex: 900 }}
    >
      {children}
    </div>
  );
}

// ——— Toast ———
const ToastCtx = createContext(null);
function ToastProvider({ children }) {
  const [toasts, setToasts] = useState([]);
  const push = useCallback((toast) => {
    const id = Math.random().toString(36);
    setToasts((t) => [...t, { id, ...toast }]);
    setTimeout(() => setToasts((t) => t.filter((x) => x.id !== id)), toast.duration || 3400);
  }, []);
  return (
    <ToastCtx.Provider value={push}>
      {children}
      <div style={{ position: "fixed", top: 20, left: "50%", transform: "translateX(-50%)", zIndex: 2000, display: "flex", flexDirection: "column", gap: 8, pointerEvents: "none" }}>
        {toasts.map((t) => (
          <div key={t.id} className="scale-in oc-toast">
            {t.kind === "warn" ? <div style={{ color: "#fbbf24" }}><I.Warn size={16} /></div>
              : t.kind === "error" ? <div style={{ color: "#fb7185" }}><I.Warn size={16} /></div>
              : t.kind === "success" ? <div style={{ color: "#34d399" }}><I.Check size={16} /></div>
              : <div style={{ color: "#60a5fa" }}><I.Info size={16} /></div>}
            <div style={{ flex: 1 }}>{t.msg}</div>
          </div>
        ))}
      </div>
    </ToastCtx.Provider>
  );
}
const useToast = () => useContext(ToastCtx);

// ——— Section header ———
function SectionHeader({ title, subtitle, right }) {
  return (
    <div style={{ display: "flex", alignItems: "flex-end", justifyContent: "space-between", marginBottom: 18 }}>
      <div>
        <div style={{ fontSize: 18, fontWeight: 600, letterSpacing: "-0.02em" }}>{title}</div>
        {subtitle && <div style={{ color: "var(--fg-2)", fontSize: 13, marginTop: 4 }}>{subtitle}</div>}
      </div>
      {right}
    </div>
  );
}

// ——— Segmented tabs ———
function Segmented({ items, value, onChange, size = "md" }) {
  return (
    <div style={{
      display: "inline-flex",
      background: "var(--bg-2)",
      border: "1px solid var(--line-1)",
      borderRadius: 10,
      padding: 4,
      gap: 2,
    }}>
      {items.map((it) => (
        <button
          key={it.value}
          onClick={() => onChange(it.value)}
          style={{
            display: "inline-flex", alignItems: "center", gap: 6,
            padding: size === "sm" ? "4px 10px" : "6px 14px",
            fontSize: size === "sm" ? 12 : 13,
            fontWeight: 500,
            borderRadius: 7,
            color: value === it.value ? "var(--fg-0)" : "var(--fg-2)",
            background: value === it.value ? "var(--bg-4)" : "transparent",
            transition: "all .15s",
          }}
        >
          {it.icon}{it.label}
        </button>
      ))}
    </div>
  );
}

// ——— Upload box ———
function UploadBox({ label = "上传素材", hint, thumbs = [], onUpload, onRemove, onPickAsset, aspect = "1/1", compact }) {
  return (
    <div>
      <div style={{
        border: "1.5px dashed var(--line-2)", borderRadius: 14,
        background: "var(--bg-2)",
        padding: compact ? 14 : 20,
        display: "flex", flexDirection: "column", gap: 12,
        transition: "border-color .15s",
      }}
      onMouseEnter={(e) => e.currentTarget.style.borderColor = "var(--line-3)"}
      onMouseLeave={(e) => e.currentTarget.style.borderColor = "var(--line-2)"}
      >
        {thumbs.length > 0 && (
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(84px, 1fr))", gap: 8 }}>
            {thumbs.map((t, i) => (
              <div key={i} style={{ position: "relative", aspectRatio: aspect, borderRadius: 10, overflow: "hidden", background: t.bg || "var(--bg-3)", border: "1px solid var(--line-2)" }}>
                {t.img && <img src={t.img} style={{ width: "100%", height: "100%", objectFit: "cover" }} alt="" />}
                {!t.img && <div style={{ width: "100%", height: "100%", display: "flex", alignItems: "center", justifyContent: "center", color: "var(--fg-3)" }}>{t.icon || <I.Image size={22} />}</div>}
                {onRemove && (
                  <button onClick={() => onRemove(i)} style={{ position: "absolute", top: 4, right: 4, background: "rgba(0,0,0,.6)", color: "#fff", borderRadius: 999, padding: 3 }}>
                    <I.Close size={12} />
                  </button>
                )}
              </div>
            ))}
          </div>
        )}
        <div style={{ display: "flex", alignItems: "center", gap: 10, justifyContent: thumbs.length > 0 ? "flex-start" : "center", flexDirection: thumbs.length > 0 ? "row" : "column", padding: thumbs.length > 0 ? "4px 0" : "20px 0" }}>
          {thumbs.length === 0 && (
            <div style={{ width: 44, height: 44, borderRadius: 12, background: "var(--bg-3)", display: "flex", alignItems: "center", justifyContent: "center", color: "var(--fg-2)" }}>
              <I.Plus size={22} />
            </div>
          )}
          <div style={{ textAlign: thumbs.length > 0 ? "left" : "center", flex: thumbs.length > 0 ? 1 : "none" }}>
            <div style={{ fontSize: 13, color: "var(--fg-1)", fontWeight: 500 }}>{label}</div>
            {hint && <div style={{ fontSize: 11.5, color: "var(--fg-3)", marginTop: 2 }}>{hint}</div>}
          </div>
          <div style={{ display: "flex", gap: 6 }}>
            {onPickAsset && <Button variant="subtle" size="sm" icon={<I.Folder size={13} />} onClick={onPickAsset}>素材库</Button>}
            <Button variant="subtle" size="sm" icon={<I.Upload size={13} />} onClick={onUpload}>上传</Button>
          </div>
        </div>
      </div>
    </div>
  );
}

// ——— Form field ———
function Field({ label, required, hint, children }) {
  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 7 }}>
      <div style={{ fontSize: 12.5, color: "var(--fg-1)", fontWeight: 500 }}>
        {label}{required && <span style={{ color: "#fb7185", marginLeft: 3 }}>*</span>}
        {hint && <span style={{ color: "var(--fg-3)", fontWeight: 400, marginLeft: 8 }}>{hint}</span>}
      </div>
      {children}
    </div>
  );
}

function TextArea({ value, onChange, placeholder, rows = 3 }) {
  return (
    <textarea
      value={value} onChange={(e) => onChange?.(e.target.value)}
      placeholder={placeholder} rows={rows}
      style={{
        width: "100%", background: "var(--bg-2)",
        border: "1px solid var(--line-1)", borderRadius: 10,
        padding: "10px 12px", color: "var(--fg-0)",
        fontSize: 13, resize: "vertical", minHeight: 60,
        fontFamily: "inherit",
      }}
      onFocus={(e) => e.target.style.borderColor = "var(--line-3)"}
      onBlur={(e) => e.target.style.borderColor = "var(--line-1)"}
    />
  );
}

function TextInput({ value, onChange, placeholder, icon }) {
  return (
    <div style={{
      display: "flex", alignItems: "center", gap: 8,
      background: "var(--bg-2)", border: "1px solid var(--line-1)",
      borderRadius: 10, padding: "0 12px",
    }}
      className="ring-focus"
    >
      {icon && <div style={{ color: "var(--fg-3)" }}>{icon}</div>}
      <input
        value={value} onChange={(e) => onChange?.(e.target.value)}
        placeholder={placeholder}
        style={{ flex: 1, background: "transparent", border: 0, padding: "10px 0", color: "var(--fg-0)", fontSize: 13 }}
      />
    </div>
  );
}

function Select({ value, onChange, options }) {
  const [open, setOpen] = useState(false);
  const ref = useRef(null);
  useEffect(() => {
    const h = (e) => ref.current && !ref.current.contains(e.target) && setOpen(false);
    document.addEventListener("mousedown", h);
    return () => document.removeEventListener("mousedown", h);
  }, []);
  const current = options.find((o) => o.value === value);
  return (
    <div ref={ref} style={{ position: "relative" }}>
      <button
        onClick={() => setOpen(!open)}
        style={{
          width: "100%", display: "flex", alignItems: "center", justifyContent: "space-between", gap: 8,
          background: "var(--bg-2)", border: "1px solid var(--line-1)",
          borderRadius: 10, padding: "10px 12px",
          color: "var(--fg-0)", fontSize: 13,
        }}
      >
        <span style={{ display: "flex", alignItems: "center", gap: 8 }}>
          {current?.icon}
          {current?.label || "请选择"}
        </span>
        <I.ChevronDown size={15} />
      </button>
      {open && (
        <div className="scale-in" style={{
          position: "absolute", top: "calc(100% + 6px)", left: 0, right: 0,
          background: "var(--bg-2)", border: "1px solid var(--line-2)",
          borderRadius: 10, padding: 4, zIndex: 50,
          boxShadow: "var(--shadow-md)",
          maxHeight: 280, overflowY: "auto",
        }}>
          {options.map((o) => (
            <button
              key={o.value}
              onClick={() => { onChange(o.value); setOpen(false); }}
              style={{
                width: "100%", display: "flex", alignItems: "center", gap: 10,
                padding: "8px 10px", borderRadius: 7, fontSize: 13,
                color: value === o.value ? "var(--fg-0)" : "var(--fg-1)",
                background: value === o.value ? "var(--bg-4)" : "transparent",
                textAlign: "left",
              }}
              onMouseEnter={(e) => { if (value !== o.value) e.currentTarget.style.background = "var(--bg-3)"; }}
              onMouseLeave={(e) => { if (value !== o.value) e.currentTarget.style.background = "transparent"; }}
            >
              {o.icon}
              <span style={{ flex: 1 }}>{o.label}</span>
              {o.desc && <span style={{ fontSize: 11, color: "var(--fg-3)" }}>{o.desc}</span>}
              {value === o.value && <I.Check size={14} />}
            </button>
          ))}
        </div>
      )}
    </div>
  );
}

// ——— Radio group (chips) ———
function RadioChips({ value, onChange, options }) {
  return (
    <div style={{ display: "flex", flexWrap: "wrap", gap: 6 }}>
      {options.map((o) => (
        <button
          key={o.value}
          onClick={() => onChange(o.value)}
          style={{
            display: "inline-flex", alignItems: "center", gap: 5,
            padding: "6px 12px", borderRadius: 999,
            fontSize: 12.5,
            background: value === o.value ? "rgba(139,92,246,.14)" : "var(--bg-2)",
            color: value === o.value ? "#c4b5fd" : "var(--fg-1)",
            border: "1px solid " + (value === o.value ? "rgba(139,92,246,.4)" : "var(--line-1)"),
            transition: "all .15s",
          }}
        >
          {o.icon}{o.label}
        </button>
      ))}
    </div>
  );
}

// ——— Checkbox ———
function Checkbox({ checked, onChange, label, hint }) {
  return (
    <button
      onClick={() => onChange(!checked)}
      style={{ display: "flex", alignItems: "flex-start", gap: 10, textAlign: "left" }}
    >
      <div style={{
        width: 18, height: 18, flexShrink: 0, marginTop: 1,
        borderRadius: 5,
        border: "1.5px solid " + (checked ? "var(--a-blue)" : "var(--line-3)"),
        background: checked ? "var(--a-grad)" : "transparent",
        display: "flex", alignItems: "center", justifyContent: "center",
        color: "#fff",
        transition: "all .15s",
      }}>
        {checked && <I.Check size={12} stroke={2.5} />}
      </div>
      <div style={{ flex: 1 }}>
        <div style={{ fontSize: 13, color: "var(--fg-1)" }}>{label}</div>
        {hint && <div style={{ fontSize: 11.5, color: "var(--fg-3)", marginTop: 2 }}>{hint}</div>}
      </div>
    </button>
  );
}

// ——— Logo ———
function Logo({ size = 28, showText = true }) {
  return (
    <div style={{ display: "inline-flex", alignItems: "center", gap: 9 }}>
      <svg width={size} height={size} viewBox="0 0 32 32" fill="none">
        <defs>
          <linearGradient id="lg-g" x1="0" y1="0" x2="32" y2="32">
            <stop offset="0" stopColor="#a78bfa"/>
            <stop offset="1" stopColor="#3b82f6"/>
          </linearGradient>
        </defs>
        <rect x="1" y="1" width="30" height="30" rx="9" fill="url(#lg-g)"/>
        {/* Claw strokes */}
        <path d="M10 20 C 10 13, 14 10, 16 10 M16 10 C 18 10, 22 13, 22 20" stroke="#fff" strokeWidth="1.8" strokeLinecap="round" fill="none"/>
        <circle cx="11" cy="13" r="1.4" fill="#fff"/>
        <circle cx="16" cy="11.5" r="1.4" fill="#fff"/>
        <circle cx="21" cy="13" r="1.4" fill="#fff"/>
        <path d="M13 22 L14 19 M16 22 L16 19 M19 22 L18 19" stroke="#fff" strokeWidth="1.6" strokeLinecap="round"/>
      </svg>
      {showText && (
        <div style={{ fontSize: 16, fontWeight: 600, letterSpacing: "-0.02em", color: "var(--fg-0)" }}>
          Open<span className="grad-text">Claw</span>
        </div>
      )}
    </div>
  );
}

// ——— Pagination ———
// 通用分页：‹ 1 ... 4 [5] 6 ... 12 ›  +  「共 N 条」
function paginationWindow(page, totalPages) {
  if (totalPages <= 7) return Array.from({ length: totalPages }, (_, i) => i + 1);
  const pages = new Set([1, totalPages, page, page - 1, page + 1, page - 2, page + 2]);
  const sorted = [...pages].filter((n) => n >= 1 && n <= totalPages).sort((a, b) => a - b);
  const out = [];
  for (let i = 0; i < sorted.length; i++) {
    if (i > 0 && sorted[i] - sorted[i - 1] > 1) out.push("...");
    out.push(sorted[i]);
  }
  return out;
}

function Pagination({ total, page, pageSize, onPageChange, alwaysShow = false }) {
  const totalPages = Math.max(1, Math.ceil(total / pageSize));
  // 单页 + alwaysShow=false 时不渲染；alwaysShow=true 时仅渲染计数
  if (total === 0) return null;
  if (total <= pageSize && !alwaysShow) return null;
  if (total <= pageSize && alwaysShow) {
    return (
      <div className="pagination">
        <span className="pagination-total">共 <b>{total}</b> 条</span>
        <span className="pagination-spacer" />
        <span className="pagination-single">第 1 / 1 页</span>
      </div>
    );
  }
  const win = paginationWindow(page, totalPages);
  const go = (p) => { if (p >= 1 && p <= totalPages && p !== page) onPageChange(p); };
  return (
    <div className="pagination">
      <span className="pagination-total">共 <b>{total}</b> 条</span>
      <span className="pagination-spacer" />
      <div className="pagination-list" role="navigation" aria-label="分页">
        <button className="page-btn" aria-label="上一页" disabled={page <= 1} onClick={() => go(page - 1)}>
          <I.ChevronLeft size={13} />
        </button>
        {win.map((n, i) =>
          n === "..." ? (
            <span key={`e${i}`} className="page-ellipsis" aria-hidden>…</span>
          ) : (
            <button key={n} className="page-btn"
              data-active={n === page}
              aria-current={n === page ? "page" : undefined}
              onClick={() => go(n)}
            >{n}</button>
          )
        )}
        <button className="page-btn" aria-label="下一页" disabled={page >= totalPages} onClick={() => go(page + 1)}>
          <I.ChevronRight size={13} />
        </button>
      </div>
    </div>
  );
}

// ——— ChatTitle ———
// 聊天工作区上方的标题块（hero 之下、composer 之上）
function ChatTitle({ title, subtitle, accent }) {
  return (
    <div className="chat-title">
      <h2 className={accent ? "chat-title-grad" : undefined} style={accent ? { "--accent-c": accent } : undefined}>{title}</h2>
      {subtitle && <p>{subtitle}</p>}
    </div>
  );
}

Object.assign(window, {
  Button, Chip, Card, Modal, Popover, ToastProvider, useToast,
  SectionHeader, Segmented, UploadBox, Field, TextArea, TextInput, Select, RadioChips, Checkbox, Logo,
  ChatTitle, Pagination,
  useState, useEffect, useRef, useMemo, useCallback,
});
