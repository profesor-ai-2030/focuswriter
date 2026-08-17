import { useEffect, useMemo, useRef, useState } from "react";
import {
  Archive, ArrowDownToLine, BookOpen, Check, ChevronDown, Command, Copy, FilePlus2,
  FileText, Focus, Hash, Menu, Maximize2, Minimize2, MoreHorizontal, Moon, PanelLeftClose, PanelLeftOpen,
  Plus, Search, Settings2, Sparkles, Sun, Trash2, Type, X, Zap
} from "lucide-react";
import { toast } from "sonner";

type DocumentItem = { id: string; title: string; content: string; updatedAt: string };
type Settings = { fontSize: number; lineHeight: number; width: "compact" | "comfortable" | "wide"; theme: "paper" | "night" };

const starter: DocumentItem = {
  id: "blank",
  title: "",
  updatedAt: new Date().toISOString(),
  content: ""
};

const makeId = () => `${Date.now()}-${Math.random().toString(16).slice(2)}`;
const formatDate = (date: string) => new Intl.DateTimeFormat("es-ES", { day: "2-digit", month: "short" }).format(new Date(date));

export default function Home() {
  const [documents, setDocuments] = useState<DocumentItem[]>(() => {
    try {
      const saved = localStorage.getItem("focuswrite-documents");
      const parsed = saved ? JSON.parse(saved) : null;
      const containsExample = Array.isArray(parsed) && parsed.some((doc: DocumentItem) => doc.id === "welcome" || doc.title === "El principio de una idea");
      return containsExample ? [starter] : (parsed || [starter]);
    } catch { return [starter]; }
  });
  const [activeId, setActiveId] = useState(() => {
    const saved = localStorage.getItem("focuswrite-active");
    return saved === "welcome" ? "blank" : (saved || "blank");
  });
  const [focusMode, setFocusMode] = useState(false);
  const [fullscreen, setFullscreen] = useState(false);
  const [sidebar, setSidebar] = useState(true);
  const [settingsOpen, setSettingsOpen] = useState(false);
  const [exportOpen, setExportOpen] = useState(false);
  const [moreOpen, setMoreOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [query, setQuery] = useState("");
  const [settings, setSettings] = useState<Settings>(() => { const defaults: Settings = { fontSize: 18, lineHeight: 1.8, width: "comfortable", theme: "paper" }; try { return { ...defaults, ...(JSON.parse(localStorage.getItem("focuswrite-settings") || "null") || {}) }; } catch { return defaults; } });
  const textareaRef = useRef<HTMLTextAreaElement>(null);
  const active = documents.find((doc) => doc.id === activeId) || documents[0];

  useEffect(() => {
    const persist = () => {
      try {
        localStorage.setItem("focuswrite-documents", JSON.stringify(documents));
        localStorage.setItem("focuswrite-active", activeId);
      } catch { toast.error("No se pudo guardar localmente", { description: "Comprueba el espacio disponible del navegador." }); }
    };
    persist();
    window.addEventListener("beforeunload", persist);
    return () => window.removeEventListener("beforeunload", persist);
  }, [documents, activeId]);
  useEffect(() => { try { localStorage.setItem("focuswrite-settings", JSON.stringify(settings)); } catch { /* preferencias opcionales */ } }, [settings]);
  useEffect(() => { const onFullscreenChange = () => setFullscreen(Boolean(document.fullscreenElement)); document.addEventListener("fullscreenchange", onFullscreenChange); return () => document.removeEventListener("fullscreenchange", onFullscreenChange); }, []);
  useEffect(() => {
    const keyHandler = (event: KeyboardEvent) => {
      if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === "k") { event.preventDefault(); setSearchOpen(true); }
      if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === "f") { event.preventDefault(); setFocusMode((value) => !value); }
      if (event.key === "Escape") { setSearchOpen(false); setSettingsOpen(false); }
    };
    window.addEventListener("keydown", keyHandler); return () => window.removeEventListener("keydown", keyHandler);
  }, []);

  const wordCount = useMemo(() => active.content.trim() ? active.content.trim().split(/\s+/).length : 0, [active.content]);
  const charCount = active.content.length;
  const readingTime = Math.max(1, Math.ceil(wordCount / 200));
  const filteredDocs = documents.filter((doc) => doc.title.toLowerCase().includes(query.toLowerCase()) || doc.content.toLowerCase().includes(query.toLowerCase()));

  const updateActive = (patch: Partial<DocumentItem>) => setDocuments((items) => items.map((doc) => doc.id === active.id ? { ...doc, ...patch, updatedAt: new Date().toISOString() } : doc));
  const createDocument = () => { const doc = { id: makeId(), title: "Sin título", content: "", updatedAt: new Date().toISOString() }; setDocuments((items) => [doc, ...items]); setActiveId(doc.id); setFocusMode(false); setTimeout(() => textareaRef.current?.focus(), 50); toast.success("Nuevo lienzo listo"); };
  const deleteDocument = () => { if (documents.length === 1) { toast.error("Conserva al menos un lienzo"); return; } const remaining = documents.filter((doc) => doc.id !== active.id); setDocuments(remaining); setActiveId(remaining[0].id); toast("Lienzo archivado"); };
  const clearCanvas = () => { if (!active.content.trim() || window.confirm("¿Borrar todo el contenido de este lienzo?")) { updateActive({ content: "" }); setMoreOpen(false); textareaRef.current?.focus(); toast.success("Lienzo borrado", { description: "El título se ha conservado." }); } };
  const exportDocument = (format: "txt" | "md") => { const safeTitle = active.title.trim() || "sin-titulo"; const filename = safeTitle.replace(/\s+/g, "-").toLowerCase(); const body = format === "md" ? `# ${active.title.trim() || "Sin título"}\n\n${active.content}` : `${active.title.trim() || "Sin título"}\n\n${active.content}`; const blob = new Blob([body], { type: format === "md" ? "text/markdown;charset=utf-8" : "text/plain;charset=utf-8" }); const url = URL.createObjectURL(blob); const anchor = document.createElement("a"); anchor.href = url; anchor.download = `${filename}.${format}`; anchor.click(); URL.revokeObjectURL(url); setExportOpen(false); toast.success(`Texto exportado como .${format}`, { description: `El archivo ya está en tus descargas.` }); };
  const toggleFullscreen = async () => { try { if (document.fullscreenElement) await document.exitFullscreen(); else await document.documentElement.requestFullscreen(); } catch { toast("La pantalla completa no está disponible en este navegador"); } };

  return <main className={`app-shell ${settings.theme === "night" ? "theme-night" : ""} ${focusMode ? "is-focus" : ""}`}>
    <header className="topbar">
      <div className="brand-lockup"><img src="/manus-storage/focuswrite-mark_c14cc28e.png" alt="" className="brand-mark" /><div><div className="brand-name">FocusWrite</div><div className="brand-caption">un lugar para escribir</div></div></div>
      <div className="topbar-center">{focusMode ? <span className="focus-status"><span className="status-dot" /> Modo enfoque activo</span> : <><span className="eyebrow">LÁPIZ DIGITAL</span><span className="topbar-divider" /><span className="save-state"><Check size={13} /> Guardado localmente</span></>}</div>
      <div className="topbar-actions"><button className="icon-button mobile-only" onClick={() => setSidebar((value) => !value)} aria-label="Abrir documentos"><Menu size={18} /></button><button className={`action-button ${focusMode ? "active" : ""}`} onClick={() => setFocusMode((value) => !value)}><Focus size={16} /> <span>{focusMode ? "Salir del enfoque" : "Modo enfoque"}</span><kbd>⌘F</kbd></button><button className="icon-button" onClick={toggleFullscreen} aria-label={fullscreen ? "Salir de pantalla completa" : "Activar pantalla completa"} title={fullscreen ? "Salir de pantalla completa" : "Pantalla completa"}>{fullscreen ? <Minimize2 size={17} /> : <Maximize2 size={17} />}</button><button className="icon-button" onClick={() => setSettings((s) => ({ ...s, theme: s.theme === "paper" ? "night" : "paper" }))} aria-label={settings.theme === "paper" ? "Activar modo oscuro" : "Activar modo claro"}>{settings.theme === "paper" ? <Moon size={17} /> : <Sun size={17} />}</button><button className="icon-button" onClick={() => setSettingsOpen(true)} aria-label="Abrir preferencias"><Settings2 size={18} /></button><button className="icon-button" onClick={() => setSearchOpen(true)} aria-label="Buscar"><Search size={18} /></button></div>
    </header>

    <div className="workspace">
      <aside className={`document-rail ${sidebar ? "rail-open" : "rail-closed"}`}>
        <div className="rail-header"><div><span className="section-kicker">TU ESCRITORIO</span><h2>Mis lienzos <span>{documents.length}</span></h2></div><button className="small-icon" onClick={createDocument} aria-label="Crear documento"><Plus size={17} /></button></div>
        <div className="doc-list">{filteredDocs.map((doc) => <button key={doc.id} className={`doc-card ${doc.id === active.id ? "selected" : ""}`} onClick={() => { setActiveId(doc.id); if (window.innerWidth < 800) setSidebar(false); }}><div className="doc-card-top"><FileText size={15} /><span>{formatDate(doc.updatedAt)}</span></div><strong>{doc.title || "Sin título"}</strong><p>{doc.content.trim().slice(0, 58) || "Lienzo vacío"}{doc.content.length > 58 ? "…" : ""}</p><div className="doc-card-meta">{doc.content.trim() ? doc.content.trim().split(/\s+/).length : 0} palabras <span>·</span> local</div></button>)}</div>
        <div className="rail-bottom"><div className="rail-note"><Sparkles size={15} /><span>Escribir también es<br /><b>hacer espacio.</b></span></div><button className="rail-collapse" onClick={() => setSidebar(false)}><PanelLeftClose size={16} /> Ocultar escritorio</button></div>
      </aside>

      <section className="editor-stage">
        {!sidebar && !focusMode && <button className="reopen-rail" onClick={() => setSidebar(true)} aria-label="Mostrar escritorio"><PanelLeftOpen size={17} /></button>}
        <div className="editor-toolbar"><div className="breadcrumb"><span>Escritorio</span><ChevronDown size={13} /><span className="current-crumb">{active.title || "Sin título"}</span></div><div className="toolbar-actions"><div className="export-menu-wrap"><button className="toolbar-button" onClick={() => setExportOpen((value) => !value)}><ArrowDownToLine size={15} /> Exportar <ChevronDown size={12} /></button>{exportOpen && <div className="export-menu"><button onClick={() => exportDocument("txt")}><FileText size={14} /><span><b>Texto plano</b><small>.txt</small></span></button><button onClick={() => exportDocument("md")}><Hash size={14} /><span><b>Markdown</b><small>.md</small></span></button></div>}</div><button className="toolbar-button subtle" onClick={deleteDocument} aria-label="Archivar lienzo" title="Archivar lienzo"><Trash2 size={15} /></button><div className="export-menu-wrap"><button className="toolbar-button subtle" onClick={() => setMoreOpen((value) => !value)} aria-label="Más acciones" title="Más acciones"><MoreHorizontal size={16} /></button>{moreOpen && <div className="export-menu more-menu"><button onClick={clearCanvas}><Trash2 size={14} /><span><b>Borrar lienzo</b><small>Vaciar el contenido actual</small></span></button></div>}</div></div></div>
        <div className={`editor-wrap width-${settings.width}`}>
          <div className="editor-kicker"><span>{focusMode ? "CONCENTRACIÓN" : "NOTA DE TRABAJO"}</span><span className="editor-kicker-line" /><span>{readingTime} min de lectura</span></div>
          <input aria-label="Título del documento" className="title-input" value={active.title} onChange={(event) => updateActive({ title: event.target.value })} placeholder="Sin título" />
          <textarea ref={textareaRef} aria-label="Contenido del documento" className="editor-textarea" style={{ fontSize: `${settings.fontSize}px`, lineHeight: settings.lineHeight }} value={active.content} onChange={(event) => updateActive({ content: event.target.value })} placeholder="Empieza a escribir aquí…" spellCheck />
          <div className="editor-footer"><div className="footer-counts"><span>{charCount.toLocaleString("es-ES")} caracteres</span><span className="footer-separator">/</span><span>{wordCount.toLocaleString("es-ES")} palabras</span><span className="footer-separator">/</span><span>{readingTime} min lectura</span></div><span className="footer-spacer" /><span className="autosave-label"><span className="status-dot small" /> Guardado automático</span></div>
        </div>
      </section>

      {!focusMode && <aside className="insight-rail"><div className="insight-heading"><span className="section-kicker">RESUMEN</span><button className="small-icon"><MoreHorizontal size={16} /></button></div><div className="insight-block"><div className="stat-label"><Hash size={14} /> Palabras</div><strong className="stat-value">{wordCount}</strong><div className="stat-caption">en este lienzo</div></div><div className="insight-block"><div className="stat-label"><Type size={14} /> Caracteres</div><strong className="stat-value">{charCount}</strong><div className="stat-caption">incluyendo espacios</div></div><div className="insight-block"><div className="stat-label"><BookOpen size={14} /> Ritmo</div><strong className="stat-value">{readingTime} <small>min</small></strong><div className="stat-caption">tiempo de lectura</div></div><div className="quote-card"><span className="quote-mark">“</span><p>La claridad llega cuando dejamos de perseguirla.</p><span className="quote-author">— A. de Saint-Exupéry</span></div></aside>}
    </div>

    <footer className="app-footer"><span>© 2026 | Creado por Profesor Bill Papas</span><span>© 2026 | Todos los Derechos Reservados</span><span className="footer-brand">FOCUSWRITE <span className="status-dot small" /></span></footer>

    {searchOpen && <div className="modal-backdrop" onClick={() => setSearchOpen(false)}><div className="search-modal" onClick={(event) => event.stopPropagation()}><div className="modal-top"><div className="modal-title"><Search size={17} /> Buscar en tus lienzos</div><button className="icon-button" onClick={() => setSearchOpen(false)}><X size={17} /></button></div><input autoFocus className="search-input" placeholder="Título o contenido…" value={query} onChange={(event) => setQuery(event.target.value)} /> <div className="search-results">{filteredDocs.map((doc) => <button key={doc.id} onClick={() => { setActiveId(doc.id); setSearchOpen(false); setQuery(""); }}><FileText size={15} /><div><b>{doc.title || "Sin título"}</b><span>{doc.content.slice(0, 70)}…</span></div></button>)}{filteredDocs.length === 0 && <div className="empty-search">No encontramos ese texto.</div>}</div><div className="modal-hint"><kbd>ESC</kbd> cerrar <span>·</span> busca entre tus documentos locales</div></div></div>}
    {settingsOpen && <div className="modal-backdrop" onClick={() => setSettingsOpen(false)}><div className="settings-modal" onClick={(event) => event.stopPropagation()}><div className="modal-top"><div><span className="section-kicker">PREFERENCIAS</span><h2>Hazlo tuyo.</h2></div><button className="icon-button" onClick={() => setSettingsOpen(false)}><X size={17} /></button></div><label className="setting-row"><span><b>Tamaño de texto</b><small>La medida del lienzo de escritura</small></span><div className="stepper"><button onClick={() => setSettings((s) => ({ ...s, fontSize: Math.max(14, s.fontSize - 1) }))}>−</button><strong>{settings.fontSize}px</strong><button onClick={() => setSettings((s) => ({ ...s, fontSize: Math.min(28, s.fontSize + 1) }))}>+</button></div></label><label className="setting-row"><span><b>Interlineado</b><small>Aire entre cada línea</small></span><select value={settings.lineHeight} onChange={(event) => setSettings((s) => ({ ...s, lineHeight: Number(event.target.value) }))}><option value={1.5}>Compacto</option><option value={1.8}>Cómodo</option><option value={2.1}>Amplio</option></select></label><label className="setting-row"><span><b>Ancho de escritura</b><small>Longitud de línea recomendada</small></span><div className="segmented">{(["compact", "comfortable", "wide"] as const).map((width) => <button key={width} className={settings.width === width ? "selected" : ""} onClick={() => setSettings((s) => ({ ...s, width }))}>{width === "compact" ? "Corto" : width === "comfortable" ? "Medio" : "Largo"}</button>)}</div></label><label className="setting-row"><span><b>Apariencia</b><small>Cambia la temperatura del espacio</small></span><div className="theme-toggle"><button className={settings.theme === "paper" ? "selected" : ""} onClick={() => setSettings((s) => ({ ...s, theme: "paper" }))}><Sun size={14} /> Papel</button><button className={settings.theme === "night" ? "selected" : ""} onClick={() => setSettings((s) => ({ ...s, theme: "night" }))}><Moon size={14} /> Noche</button></div></label><div className="settings-note"><Zap size={15} /> Tus preferencias se guardan en este dispositivo.</div></div></div>}
  </main>;
}
