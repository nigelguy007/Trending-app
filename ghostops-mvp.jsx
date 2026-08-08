import React, { useState, useEffect, useCallback } from "react";

// ————————————————————————————————————————————————
// GhostOps — MVP for ghostwriting operators
// Manage client voices → generate drafts → client approval → push queue
// Design: "carbon copy" — porcelain ground, ink text, carbon-paper blue accent
// ————————————————————————————————————————————————

const T = {
  bg: "#F5F6F4",
  panel: "#FFFFFF",
  ink: "#181D22",
  inkSoft: "#5A636C",
  line: "#E3E6E2",
  carbon: "#2B4C9B",
  carbonSoft: "#EDF1FA",
  approve: "#2E6B4F",
  approveSoft: "#EAF3EE",
  reject: "#9B3B2B",
  rejectSoft: "#F9EEEB",
  amber: "#8A6D1F",
  amberSoft: "#F7F1DE",
};

const FONT_LINK = "https://fonts.googleapis.com/css2?family=Fraunces:opsz,wght@9..144,500;9..144,600&family=Inter:wght@400;500;600&family=JetBrains+Mono:wght@400;500&display=swap";

const uid = () => Math.random().toString(36).slice(2, 10);

const SEED_CLIENT = {
  id: "demo0001",
  name: "Maya Chen",
  handle: "Fractional CMO, B2B SaaS",
  tone: "Direct, contrarian, first-person. Short punchy sentences. Opens with a hook that challenges conventional wisdom. No hashtags in the body, max 2 at the end. Uses line breaks generously. Never uses corporate jargon.",
  banned: "synergy, leverage, game-changer, delve, thrilled to announce, humbled",
  samples: `Most B2B marketing budgets are 60% waste.\n\nNot because the channels are wrong. Because nobody killed the campaigns that stopped working in 2023.\n\nI audited 14 SaaS marketing orgs last year. Every single one was still funding at least 3 zombie programs.\n\nKill your zombies before you ask for more budget.\n---\nUnpopular opinion: your ICP doc is fiction.\n\nIt was written by someone who has never spoken to a customer, approved by someone who joined last quarter.\n\nGo listen to 5 sales calls this week. Rewrite it from what you hear, not what you wish.`,
};

const STORAGE_KEY = "ghostops-state-v1";

export default function GhostOps() {
  const [clients, setClients] = useState([]);
  const [drafts, setDrafts] = useState([]);
  const [activeClientId, setActiveClientId] = useState(null);
  const [view, setView] = useState("operator"); // operator | clientReview
  const [loaded, setLoaded] = useState(false);
  const [generating, setGenerating] = useState(false);
  const [genError, setGenError] = useState("");
  const [trigger, setTrigger] = useState("");
  const [editingClient, setEditingClient] = useState(null); // client object or "new"
  const [toast, setToast] = useState("");

  // ——— persistence ———
  useEffect(() => {
    (async () => {
      try {
        const res = await window.storage.get(STORAGE_KEY);
        if (res && res.value) {
          const s = JSON.parse(res.value);
          setClients(s.clients || []);
          setDrafts(s.drafts || []);
          setActiveClientId(s.activeClientId || (s.clients && s.clients[0] && s.clients[0].id) || null);
        } else {
          setClients([SEED_CLIENT]);
          setActiveClientId(SEED_CLIENT.id);
        }
      } catch (e) {
        setClients([SEED_CLIENT]);
        setActiveClientId(SEED_CLIENT.id);
      }
      setLoaded(true);
    })();
  }, []);

  useEffect(() => {
    if (!loaded) return;
    (async () => {
      try {
        await window.storage.set(STORAGE_KEY, JSON.stringify({ clients, drafts, activeClientId }));
      } catch (e) {
        console.error("save failed", e);
      }
    })();
  }, [clients, drafts, activeClientId, loaded]);

  const activeClient = clients.find((c) => c.id === activeClientId) || null;
  const clientDrafts = drafts.filter((d) => d.clientId === activeClientId);

  const showToast = (msg) => {
    setToast(msg);
    setTimeout(() => setToast(""), 2600);
  };

  // ——— generation ———
  const generateDrafts = useCallback(async () => {
    if (!activeClient || !trigger.trim()) return;
    setGenerating(true);
    setGenError("");
    try {
      const prompt = `You are a professional LinkedIn ghostwriter. Write 3 distinct LinkedIn post drafts in this client's voice.

CLIENT: ${activeClient.name} — ${activeClient.handle}
TONE RULES: ${activeClient.tone}
BANNED WORDS/PHRASES (never use): ${activeClient.banned}
SAMPLE POSTS IN THEIR VOICE (separated by ---):
${activeClient.samples}

TRIGGER / TOPIC FOR THE NEW POSTS:
${trigger}

Each draft should take a different angle on the trigger. Match the voice, sentence rhythm, and formatting of the samples exactly. Use real line breaks. Do not use any banned phrases.

Respond ONLY with valid JSON, no markdown fences, no preamble:
{"drafts":[{"angle":"3-5 word angle label","body":"full post text with \\n for line breaks"},{...},{...}]}`;

      const response = await fetch("https://api.anthropic.com/v1/messages", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          model: "claude-sonnet-4-6",
          max_tokens: 1000,
          messages: [{ role: "user", content: prompt }],
        }),
      });
      const data = await response.json();
      const text = (data.content || [])
        .filter((b) => b.type === "text")
        .map((b) => b.text)
        .join("\n");
      const clean = text.replace(/```json|```/g, "").trim();
      const parsed = JSON.parse(clean);
      const now = Date.now();
      const newDrafts = (parsed.drafts || []).slice(0, 3).map((d, i) => ({
        id: uid(),
        clientId: activeClient.id,
        angle: d.angle || `Angle ${i + 1}`,
        body: d.body || "",
        trigger: trigger.trim(),
        status: "draft", // draft | awaiting | approved | rejected | pushed
        comment: "",
        createdAt: now + i,
      }));
      setDrafts((prev) => [...newDrafts, ...prev]);
      setTrigger("");
      showToast(`${newDrafts.length} drafts generated for ${activeClient.name}`);
    } catch (e) {
      console.error(e);
      setGenError("Generation failed — check the trigger and try again.");
    }
    setGenerating(false);
  }, [activeClient, trigger]);

  // ——— draft actions ———
  const setDraftStatus = (id, status, comment) => {
    setDrafts((prev) =>
      prev.map((d) => (d.id === id ? { ...d, status, comment: comment !== undefined ? comment : d.comment } : d))
    );
  };
  const deleteDraft = (id) => setDrafts((prev) => prev.filter((d) => d.id !== id));
  const updateDraftBody = (id, body) => setDrafts((prev) => prev.map((d) => (d.id === id ? { ...d, body } : d)));

  const sendForApproval = (id) => {
    setDraftStatus(id, "awaiting");
    showToast("Sent to client review link");
  };
  const pushToScheduler = (id) => {
    setDraftStatus(id, "pushed");
    showToast("Queued for scheduler (Metricool/Buffer — connect API in production)");
  };

  // ——— client CRUD ———
  const saveClient = (c) => {
    if (c.id) {
      setClients((prev) => prev.map((x) => (x.id === c.id ? c : x)));
    } else {
      const nc = { ...c, id: uid() };
      setClients((prev) => [...prev, nc]);
      setActiveClientId(nc.id);
    }
    setEditingClient(null);
  };
  const removeClient = (id) => {
    setClients((prev) => prev.filter((c) => c.id !== id));
    setDrafts((prev) => prev.filter((d) => d.clientId !== id));
    if (activeClientId === id) setActiveClientId(clients.find((c) => c.id !== id)?.id || null);
    setEditingClient(null);
  };

  const resetAll = async () => {
    try { await window.storage.delete(STORAGE_KEY); } catch (e) {}
    setClients([SEED_CLIENT]);
    setDrafts([]);
    setActiveClientId(SEED_CLIENT.id);
    showToast("Workspace reset");
  };

  const initials = (name) =>
    name.split(" ").map((w) => w[0]).join("").slice(0, 2).toUpperCase();

  const statusMeta = {
    draft: { label: "Draft", bg: T.line, fg: T.inkSoft },
    awaiting: { label: "Awaiting client", bg: T.amberSoft, fg: T.amber },
    approved: { label: "Approved", bg: T.approveSoft, fg: T.approve },
    rejected: { label: "Rejected", bg: T.rejectSoft, fg: T.reject },
    pushed: { label: "Pushed to queue", bg: T.carbonSoft, fg: T.carbon },
  };

  if (!loaded) {
    return (
      <div style={{ minHeight: "100vh", background: T.bg, display: "flex", alignItems: "center", justifyContent: "center", fontFamily: "Inter, sans-serif", color: T.inkSoft }}>
        Loading workspace…
      </div>
    );
  }

  // ————————————————————————————————————————————————
  // CLIENT REVIEW VIEW (simulates the no-login approval link)
  // ————————————————————————————————————————————————
  if (view === "clientReview") {
    const reviewDrafts = drafts.filter((d) => d.clientId === activeClientId && (d.status === "awaiting" || d.status === "approved" || d.status === "rejected"));
    return (
      <div style={{ minHeight: "100vh", background: T.bg, fontFamily: "Inter, sans-serif", color: T.ink }}>
        <link rel="stylesheet" href={FONT_LINK} />
        <div style={{ maxWidth: 640, margin: "0 auto", padding: "32px 20px 80px" }}>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 8 }}>
            <div style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: 11, letterSpacing: "0.08em", color: T.carbon }}>
              REVIEW LINK · ghostops.app/r/x7k2m
            </div>
            <button onClick={() => setView("operator")} style={btnGhost}>← Back to operator view</button>
          </div>
          <h1 style={{ fontFamily: "'Fraunces', serif", fontWeight: 600, fontSize: 30, margin: "16px 0 4px" }}>
            Posts for your review
          </h1>
          <p style={{ color: T.inkSoft, fontSize: 14, marginBottom: 28 }}>
            {activeClient ? `Hi ${activeClient.name.split(" ")[0]} — approve, reject, or leave a note on each draft below. No login needed.` : "No client selected."}
          </p>
          {reviewDrafts.length === 0 && (
            <div style={{ ...card, textAlign: "center", color: T.inkSoft, padding: 40 }}>
              Nothing waiting for review. Drafts appear here when your ghostwriter sends them.
            </div>
          )}
          {reviewDrafts.map((d) => (
            <ReviewCard key={d.id} draft={d} meta={statusMeta[d.status]} onDecision={(status, comment) => setDraftStatus(d.id, status, comment)} />
          ))}
        </div>
      </div>
    );
  }

  // ————————————————————————————————————————————————
  // OPERATOR VIEW
  // ————————————————————————————————————————————————
  return (
    <div style={{ minHeight: "100vh", background: T.bg, fontFamily: "Inter, sans-serif", color: T.ink }}>
      <link rel="stylesheet" href={FONT_LINK} />

      {/* Header */}
      <header style={{ borderBottom: `1px solid ${T.line}`, background: T.panel }}>
        <div style={{ maxWidth: 1100, margin: "0 auto", padding: "14px 20px", display: "flex", alignItems: "center", justifyContent: "space-between", gap: 12, flexWrap: "wrap" }}>
          <div style={{ display: "flex", alignItems: "baseline", gap: 10 }}>
            <span style={{ fontFamily: "'Fraunces', serif", fontWeight: 600, fontSize: 22 }}>GhostOps</span>
            <span style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: 10, letterSpacing: "0.1em", color: T.carbon, border: `1px solid ${T.carbon}`, padding: "2px 6px", borderRadius: 3 }}>CC</span>
            <span style={{ fontSize: 12, color: T.inkSoft }}>voice ops for ghostwriters</span>
          </div>
          <div style={{ display: "flex", gap: 8 }}>
            <button onClick={() => setView("clientReview")} style={btnSecondary} disabled={!activeClient}>
              Open client review link ↗
            </button>
            <button onClick={resetAll} style={btnGhost}>Reset</button>
          </div>
        </div>
      </header>

      <div style={{ maxWidth: 1100, margin: "0 auto", padding: "24px 20px 80px", display: "grid", gridTemplateColumns: "minmax(220px, 260px) 1fr", gap: 24 }} className="go-grid">
        <style>{`
          @media (max-width: 760px) { .go-grid { grid-template-columns: 1fr !important; } }
          button:focus-visible, textarea:focus-visible, input:focus-visible { outline: 2px solid ${T.carbon}; outline-offset: 2px; }
          @media (prefers-reduced-motion: reduce) { * { transition: none !important; } }
        `}</style>

        {/* Sidebar — clients */}
        <aside>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 10 }}>
            <span style={sectionLabel}>Clients</span>
            <button onClick={() => setEditingClient("new")} style={btnGhost}>+ Add</button>
          </div>
          {clients.map((c) => {
            const waiting = drafts.filter((d) => d.clientId === c.id && d.status === "awaiting").length;
            const approved = drafts.filter((d) => d.clientId === c.id && d.status === "approved").length;
            return (
              <button
                key={c.id}
                onClick={() => setActiveClientId(c.id)}
                style={{
                  ...card,
                  width: "100%",
                  textAlign: "left",
                  cursor: "pointer",
                  display: "flex",
                  gap: 10,
                  alignItems: "center",
                  marginBottom: 8,
                  border: c.id === activeClientId ? `1.5px solid ${T.carbon}` : `1px solid ${T.line}`,
                  background: c.id === activeClientId ? T.carbonSoft : T.panel,
                }}
              >
                <span style={{
                  fontFamily: "'Fraunces', serif", fontWeight: 600, fontSize: 15,
                  width: 36, height: 36, borderRadius: 4, display: "flex", alignItems: "center", justifyContent: "center",
                  background: T.ink, color: "#fff", flexShrink: 0,
                }}>{initials(c.name)}</span>
                <span style={{ minWidth: 0 }}>
                  <span style={{ display: "block", fontWeight: 600, fontSize: 13.5, whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis" }}>{c.name}</span>
                  <span style={{ display: "block", fontSize: 11.5, color: T.inkSoft, whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis" }}>{c.handle}</span>
                  {(waiting > 0 || approved > 0) && (
                    <span style={{ display: "block", fontSize: 10.5, marginTop: 2, color: waiting ? T.amber : T.approve }}>
                      {waiting ? `${waiting} awaiting` : `${approved} approved`}
                    </span>
                  )}
                </span>
              </button>
            );
          })}
          {activeClient && (
            <button onClick={() => setEditingClient(activeClient)} style={{ ...btnGhost, marginTop: 4 }}>
              Edit voice profile
            </button>
          )}
        </aside>

        {/* Main */}
        <main>
          {!activeClient ? (
            <div style={{ ...card, textAlign: "center", padding: 48, color: T.inkSoft }}>
              Add a client to start. A voice profile is 10–15 sample posts plus tone rules.
            </div>
          ) : (
            <>
              {/* Generate panel */}
              <div style={{ ...card, marginBottom: 24 }}>
                <div style={sectionLabel}>Generate for {activeClient.name}</div>
                <textarea
                  value={trigger}
                  onChange={(e) => setTrigger(e.target.value)}
                  placeholder="Trigger: paste an article summary, a voice-note transcript, a trend, or a rough idea…"
                  rows={3}
                  style={textArea}
                />
                <div style={{ display: "flex", gap: 8, alignItems: "center", marginTop: 10, flexWrap: "wrap" }}>
                  <button onClick={generateDrafts} disabled={generating || !trigger.trim()} style={{ ...btnPrimary, opacity: generating || !trigger.trim() ? 0.5 : 1 }}>
                    {generating ? "Writing in their voice…" : "Generate 3 drafts"}
                  </button>
                  {genError && <span style={{ color: T.reject, fontSize: 12.5 }}>{genError}</span>}
                </div>
              </div>

              {/* Pipeline */}
              <div style={sectionLabel}>Pipeline · {clientDrafts.length} drafts</div>
              {clientDrafts.length === 0 && (
                <div style={{ ...card, color: T.inkSoft, textAlign: "center", padding: 36 }}>
                  No drafts yet. Add a trigger above and generate.
                </div>
              )}
              {clientDrafts.map((d) => (
                <DraftCard
                  key={d.id}
                  draft={d}
                  meta={statusMeta[d.status]}
                  onEdit={(body) => updateDraftBody(d.id, body)}
                  onSend={() => sendForApproval(d.id)}
                  onPush={() => pushToScheduler(d.id)}
                  onRevise={() => setDraftStatus(d.id, "draft")}
                  onDelete={() => deleteDraft(d.id)}
                />
              ))}
            </>
          )}
        </main>
      </div>

      {editingClient && (
        <ClientEditor
          client={editingClient === "new" ? null : editingClient}
          onSave={saveClient}
          onDelete={removeClient}
          onClose={() => setEditingClient(null)}
        />
      )}

      {toast && (
        <div style={{
          position: "fixed", bottom: 20, left: "50%", transform: "translateX(-50%)",
          background: T.ink, color: "#fff", padding: "10px 18px", borderRadius: 6,
          fontSize: 13, boxShadow: "0 6px 24px rgba(0,0,0,0.18)", zIndex: 60, maxWidth: "90vw",
        }}>{toast}</div>
      )}
    </div>
  );
}

// ————————————————————————————————————————————————
// Components
// ————————————————————————————————————————————————

function DraftCard({ draft, meta, onEdit, onSend, onPush, onRevise, onDelete }) {
  const [editing, setEditing] = useState(false);
  const [body, setBody] = useState(draft.body);
  useEffect(() => setBody(draft.body), [draft.body]);

  return (
    <div style={{ ...card, marginBottom: 14, borderLeft: `3px solid ${meta.fg}` }}>
      <div style={{ display: "flex", justifyContent: "space-between", gap: 8, flexWrap: "wrap", marginBottom: 8 }}>
        <div>
          <span style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: 10.5, letterSpacing: "0.06em", color: T.inkSoft }}>
            {draft.angle.toUpperCase()}
          </span>
          <span style={{ fontSize: 11, color: T.inkSoft, marginLeft: 10 }}>trigger: {draft.trigger.slice(0, 48)}{draft.trigger.length > 48 ? "…" : ""}</span>
        </div>
        <span style={{ fontSize: 11, fontWeight: 600, color: meta.fg, background: meta.bg, padding: "3px 8px", borderRadius: 4 }}>{meta.label}</span>
      </div>

      {editing ? (
        <>
          <textarea value={body} onChange={(e) => setBody(e.target.value)} rows={8} style={textArea} />
          <div style={{ display: "flex", gap: 8, marginTop: 8 }}>
            <button style={btnPrimary} onClick={() => { onEdit(body); setEditing(false); }}>Save</button>
            <button style={btnGhost} onClick={() => { setBody(draft.body); setEditing(false); }}>Cancel</button>
          </div>
        </>
      ) : (
        <p style={{ whiteSpace: "pre-wrap", fontSize: 14, lineHeight: 1.55, margin: "0 0 12px" }}>{draft.body}</p>
      )}

      {draft.status === "rejected" && draft.comment && (
        <div style={{ background: T.rejectSoft, color: T.reject, fontSize: 12.5, padding: "8px 10px", borderRadius: 5, marginBottom: 10 }}>
          Client note: “{draft.comment}”
        </div>
      )}

      {!editing && (
        <div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>
          {draft.status === "draft" && (
            <>
              <button style={btnPrimary} onClick={onSend}>Send for approval</button>
              <button style={btnSecondary} onClick={() => setEditing(true)}>Edit</button>
              <button style={btnGhost} onClick={onDelete}>Delete</button>
            </>
          )}
          {draft.status === "awaiting" && (
            <span style={{ fontSize: 12.5, color: T.inkSoft }}>Visible on the client review link. Waiting for a decision.</span>
          )}
          {draft.status === "approved" && (
            <>
              <button style={btnPrimary} onClick={onPush}>Push to scheduler</button>
              <button style={btnGhost} onClick={() => setEditing(true)}>Edit first</button>
            </>
          )}
          {draft.status === "rejected" && (
            <>
              <button style={btnSecondary} onClick={() => { setEditing(true); onRevise(); }}>Revise draft</button>
              <button style={btnGhost} onClick={onDelete}>Delete</button>
            </>
          )}
          {draft.status === "pushed" && (
            <span style={{ fontSize: 12.5, color: T.carbon }}>In the scheduler queue. Connect Metricool/Buffer API to publish for real.</span>
          )}
        </div>
      )}
    </div>
  );
}

function ReviewCard({ draft, meta, onDecision }) {
  const [note, setNote] = useState("");
  const decided = draft.status === "approved" || draft.status === "rejected";
  return (
    <div style={{ ...card, marginBottom: 16 }}>
      <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 10 }}>
        <span style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: 10.5, letterSpacing: "0.06em", color: T.inkSoft }}>{draft.angle.toUpperCase()}</span>
        <span style={{ fontSize: 11, fontWeight: 600, color: meta.fg, background: meta.bg, padding: "3px 8px", borderRadius: 4 }}>{meta.label}</span>
      </div>
      <p style={{ whiteSpace: "pre-wrap", fontSize: 14.5, lineHeight: 1.6, margin: "0 0 14px" }}>{draft.body}</p>
      {!decided ? (
        <>
          <textarea value={note} onChange={(e) => setNote(e.target.value)} placeholder="Optional note for your ghostwriter…" rows={2} style={textArea} />
          <div style={{ display: "flex", gap: 8, marginTop: 10 }}>
            <button style={{ ...btnPrimary, background: T.approve }} onClick={() => onDecision("approved", note)}>Approve</button>
            <button style={{ ...btnSecondary, color: T.reject, borderColor: T.reject }} onClick={() => onDecision("rejected", note)}>Reject</button>
          </div>
        </>
      ) : (
        <div style={{ fontSize: 12.5, color: T.inkSoft }}>
          Decision recorded{draft.comment ? ` — “${draft.comment}”` : ""}. Your ghostwriter can see this.
        </div>
      )}
    </div>
  );
}

function ClientEditor({ client, onSave, onDelete, onClose }) {
  const [form, setForm] = useState(
    client || { name: "", handle: "", tone: "", banned: "", samples: "" }
  );
  const set = (k) => (e) => setForm({ ...form, [k]: e.target.value });
  const valid = form.name.trim() && form.samples.trim();

  return (
    <div style={{
      position: "fixed", inset: 0, background: "rgba(24,29,34,0.45)", zIndex: 50,
      display: "flex", alignItems: "flex-start", justifyContent: "center", padding: "40px 16px", overflowY: "auto",
    }}>
      <div style={{ ...card, maxWidth: 560, width: "100%", padding: 24 }}>
        <h2 style={{ fontFamily: "'Fraunces', serif", fontWeight: 600, fontSize: 22, margin: "0 0 16px" }}>
          {client ? "Edit voice profile" : "New client"}
        </h2>
        <Field label="Client name"><input value={form.name} onChange={set("name")} style={inputStyle} placeholder="Full name" /></Field>
        <Field label="Role / positioning"><input value={form.handle} onChange={set("handle")} style={inputStyle} placeholder="e.g. Founder, climate fintech" /></Field>
        <Field label="Tone rules"><textarea value={form.tone} onChange={set("tone")} rows={3} style={textArea} placeholder="Sentence length, formality, formatting habits, POV…" /></Field>
        <Field label="Banned phrases"><input value={form.banned} onChange={set("banned")} style={inputStyle} placeholder="comma, separated, list" /></Field>
        <Field label="Sample posts (separate with ---)">
          <textarea value={form.samples} onChange={set("samples")} rows={8} style={textArea} placeholder="Paste 10–15 real posts. This is what the voice is learned from." />
        </Field>
        <div style={{ display: "flex", gap: 8, marginTop: 16, flexWrap: "wrap" }}>
          <button style={{ ...btnPrimary, opacity: valid ? 1 : 0.5 }} disabled={!valid} onClick={() => onSave(form)}>Save profile</button>
          <button style={btnGhost} onClick={onClose}>Cancel</button>
          {client && (
            <button style={{ ...btnGhost, color: T.reject, marginLeft: "auto" }} onClick={() => onDelete(client.id)}>Remove client</button>
          )}
        </div>
      </div>
    </div>
  );
}

function Field({ label, children }) {
  return (
    <label style={{ display: "block", marginBottom: 12 }}>
      <span style={{ display: "block", fontSize: 11.5, fontWeight: 600, letterSpacing: "0.04em", color: T.inkSoft, marginBottom: 5, textTransform: "uppercase" }}>{label}</span>
      {children}
    </label>
  );
}

// ————————————————————————————————————————————————
// Shared styles
// ————————————————————————————————————————————————
const card = {
  background: T.panel,
  border: `1px solid ${T.line}`,
  borderRadius: 8,
  padding: 16,
  boxShadow: "0 1px 2px rgba(24,29,34,0.04)",
};
const sectionLabel = {
  fontFamily: "'JetBrains Mono', monospace",
  fontSize: 11,
  letterSpacing: "0.1em",
  textTransform: "uppercase",
  color: T.inkSoft,
  display: "block",
  marginBottom: 10,
};
const btnPrimary = {
  background: T.carbon, color: "#fff", border: "none", borderRadius: 6,
  padding: "9px 16px", fontSize: 13, fontWeight: 600, cursor: "pointer", fontFamily: "Inter, sans-serif",
};
const btnSecondary = {
  background: T.panel, color: T.ink, border: `1px solid ${T.ink}`, borderRadius: 6,
  padding: "8px 14px", fontSize: 13, fontWeight: 500, cursor: "pointer", fontFamily: "Inter, sans-serif",
};
const btnGhost = {
  background: "transparent", color: T.inkSoft, border: "none", borderRadius: 6,
  padding: "8px 10px", fontSize: 12.5, cursor: "pointer", fontFamily: "Inter, sans-serif",
};
const textArea = {
  width: "100%", boxSizing: "border-box", border: `1px solid ${T.line}`, borderRadius: 6,
  padding: "10px 12px", fontSize: 13.5, fontFamily: "Inter, sans-serif", lineHeight: 1.5,
  resize: "vertical", background: T.bg, color: T.ink,
};
const inputStyle = { ...textArea, resize: "none" };
