import { useState, useEffect, useRef } from "react";

const COLORS = {
  bg: "#0E0F12",
  bgSecondary: "#1A1C22",
  bgTertiary: "#22252D",
  accent: "#E1062C",
  accentDim: "rgba(225,6,44,0.15)",
  accentMid: "rgba(225,6,44,0.3)",
  textPrimary: "#F2F4F7",
  textSecondary: "#A1A6B0",
  textDim: "#5A6070",
  border: "rgba(242,244,247,0.08)",
  borderMid: "rgba(242,244,247,0.14)",
  success: "#22C55E",
  warning: "#F59E0B",
  warningDim: "rgba(245,158,11,0.12)",
};

const WORKOUTS = {
  compromisedRun: {
    id: "compromisedRun", name: "Compromised Run", tag: "GYM", color: COLORS.accent,
    exercises: [
      { id: "e1", name: "Warm Up", type: "warmup", detail: "Stretching + 5–10 min bike", timed: true, defaultDuration: 600 },
      { id: "e2", name: "Treadmill Run", type: "cardio", detail: "1 km @ 10 km/h", timed: true, defaultDuration: 360 },
      { id: "e3", name: "Wall Balls", type: "strength", sets: 3, reps: 20, weight: 6, weightType: "other" },
      { id: "e4", name: "Treadmill Run", type: "cardio", detail: "1 km @ 10 km/h", timed: true, defaultDuration: 360 },
      { id: "e5", name: "Burpee Broad Jumps", type: "strength", detail: "15m per round", sets: 3, weightType: "unweighted" },
      { id: "e6", name: "Treadmill Run", type: "cardio", detail: "1 km @ 10 km/h", timed: true, defaultDuration: 360 },
      { id: "e7", name: "Rowing Machine", type: "cardio", detail: "1 km (split if needed)", timed: true, defaultDuration: 300 },
      { id: "e8", name: "Warm Down", type: "warmdown", detail: "5–10 min bike + stretching", timed: true, defaultDuration: 600 },
    ],
  },
  upperBody: {
    id: "upperBody", name: "Upper Body", tag: "GYM", color: "#3B82F6",
    exercises: [
      { id: "e1", name: "Warm Up", type: "warmup", detail: "Stretching", timed: true, defaultDuration: 300 },
      { id: "e2", name: "Bench Press", type: "strength", sets: 4, reps: 5, weight: 75, weightType: "barbell" },
      { id: "e3", name: "Lat Pull Down", type: "strength", sets: 3, reps: 10, weight: 60, weightType: "other" },
      { id: "e4", name: "Shoulder Press", type: "strength", sets: 4, reps: 5, weight: 20, weightType: "dumbbell" },
      { id: "e5", name: "Skullcrushers", type: "strength", sets: 3, reps: 12, weight: 10, weightType: "ezbar", supersetWith: "e6" },
      { id: "e6", name: "Bicep Curls 21s", type: "strength", sets: 3, reps: 21, weight: 10, weightType: "ezbar", supersetSecond: true },
      { id: "e7", name: "Warm Down", type: "warmdown", detail: "Stretching", timed: true, defaultDuration: 300 },
    ],
  },
  hyroxStations: {
    id: "hyroxStations", name: "HYROX Stations", tag: "GYM", color: "#F59E0B",
    exercises: [
      { id: "e1", name: "Warm Up", type: "warmup", detail: "Stretching + 5–10 min bike", timed: true, defaultDuration: 600 },
      { id: "e2", name: "Ski Erg", type: "cardio", sets: 3, detail: "500m per round", timed: true, defaultDuration: 180 },
      { id: "e3", name: "Sled Push", type: "strength", sets: 3, detail: "30m per round", weight: 100, weightType: "other" },
      { id: "e4", name: "Farmer's Carry", type: "strength", sets: 3, detail: "60m per round", weight: 24, weightType: "kettlebell" },
      { id: "e5", name: "Weighted Lunges", type: "strength", sets: 3, detail: "30m per round", weight: 22.5, weightType: "barbell" },
      { id: "e6", name: "Warm Down", type: "warmdown", detail: "5–10 min bike + stretching", timed: true, defaultDuration: 600 },
    ],
  },
  runningStrength: {
    id: "runningStrength", name: "Running Strength", tag: "GYM", color: "#22C55E",
    exercises: [
      { id: "e1", name: "Warm Up", type: "warmup", detail: "Stretching + 5–10 min bike", timed: true, defaultDuration: 600 },
      { id: "e2", name: "Lateral Lunge (Floating Heel)", type: "strength", sets: 3, reps: 8, weightType: "unweighted", detail: "Each leg" },
      { id: "e3", name: "Single Leg RDL", type: "strength", sets: 2, reps: 8, weight: 20, weightType: "barbell", detail: "Each leg" },
      { id: "e4", name: "Box Step Ups", type: "strength", sets: 2, reps: 8, weight: 7, weightType: "dumbbell", detail: "Each leg" },
      { id: "e5", name: "Bulgarian Split Squat", type: "strength", sets: 2, reps: 8, weight: 7, weightType: "dumbbell", detail: "Each leg" },
      { id: "e6", name: "Single Leg Calf Raises", type: "strength", sets: 2, reps: 8, weightType: "unweighted", detail: "Each leg" },
      { id: "e7", name: "Warm Down", type: "warmdown", detail: "5–10 min bike + stretching", timed: true, defaultDuration: 600 },
    ],
  },
  hyroxSim: {
    id: "hyroxSim", name: "HYROX Simulation", tag: "HYROX", color: "#F59E0B", isHyrox: true,
    exercises: [
      { id: "h0", name: "Run", type: "cardio", detail: "1km", timed: true, defaultDuration: 360 },
      { id: "h1", name: "SkiErg", type: "hyrox", detail: "1,000m — Damper 6", timed: true, defaultDuration: 240 },
      { id: "h1r", name: "Run", type: "cardio", detail: "1km", timed: true, defaultDuration: 360 },
      { id: "h2", name: "Sled Push", type: "hyrox", detail: "50m — 152kg", timed: true, defaultDuration: 120 },
      { id: "h2r", name: "Run", type: "cardio", detail: "1km", timed: true, defaultDuration: 360 },
      { id: "h3", name: "Sled Pull", type: "hyrox", detail: "50m — 103kg", timed: true, defaultDuration: 150 },
      { id: "h3r", name: "Run", type: "cardio", detail: "1km", timed: true, defaultDuration: 360 },
      { id: "h4", name: "Burpee Broad Jumps", type: "hyrox", detail: "80m — Bodyweight", timed: true, defaultDuration: 300 },
      { id: "h4r", name: "Run", type: "cardio", detail: "1km", timed: true, defaultDuration: 360 },
      { id: "h5", name: "Rowing", type: "hyrox", detail: "1,000m — Damper 6", timed: true, defaultDuration: 240 },
      { id: "h5r", name: "Run", type: "cardio", detail: "1km", timed: true, defaultDuration: 360 },
      { id: "h6", name: "Farmer's Carry", type: "hyrox", detail: "200m — 2×24kg KBs", timed: true, defaultDuration: 180 },
      { id: "h6r", name: "Run", type: "cardio", detail: "1km", timed: true, defaultDuration: 360 },
      { id: "h7", name: "Sandbag Lunges", type: "hyrox", detail: "100m — 20kg", timed: true, defaultDuration: 300 },
      { id: "h7r", name: "Run", type: "cardio", detail: "1km", timed: true, defaultDuration: 360 },
      { id: "h8", name: "Wall Balls", type: "hyrox", detail: "100 reps — 6kg / 3.0m", timed: true, defaultDuration: 420 },
    ],
  },
  easyRun: { id: "easyRun", name: "Easy Run", tag: "RUN", color: "#3B82F6", isRun: true,
    exercises: [{ id: "r1", name: "Easy Run", type: "run", detail: "5–8km easy pace", timed: true, defaultDuration: 2400 }] },
  longRun: { id: "longRun", name: "Long Run", tag: "RUN", color: "#3B82F6", isRun: true,
    exercises: [{ id: "r1", name: "Long Run", type: "run", detail: "8km+ steady pace", timed: true, defaultDuration: 3600 }] },
  swim: { id: "swim", name: "Swim", tag: "SWIM", color: "#06B6D4", isRun: true,
    exercises: [{ id: "s1", name: "Swim", type: "run", detail: "Optional recovery session", timed: true, defaultDuration: 1800 }] },
};

const Q2_SCHEDULE = { 1: "easyRun", 2: null, 3: null, 4: "runningStrength", 5: "upperBody", 6: "longRun", 0: "hyroxStations" };

function formatTime(s) {
  if (!s || s < 0) s = 0;
  const h = Math.floor(s / 3600), m = Math.floor((s % 3600) / 60), sec = s % 60;
  if (h > 0) return `${h}:${String(m).padStart(2,"0")}:${String(sec).padStart(2,"0")}`;
  return `${String(m).padStart(2,"0")}:${String(sec).padStart(2,"0")}`;
}
function getTagColor(tag) {
  if (tag === "RUN") return "#3B82F6";
  if (tag === "HYROX") return "#F59E0B";
  if (tag === "SWIM") return "#06B6D4";
  return COLORS.accent;
}

// ─── HOOKS ────────────────────────────────────────────────────────────────────
function useTimer() {
  const [elapsed, setElapsed] = useState(0);
  const [running, setRunning] = useState(false);
  const ref = useRef(null);
  useEffect(() => {
    if (running) ref.current = setInterval(() => setElapsed(e => e + 1), 1000);
    else clearInterval(ref.current);
    return () => clearInterval(ref.current);
  }, [running]);
  return { elapsed, running, start: () => setRunning(true), pause: () => setRunning(false), toggle: () => setRunning(r => !r), reset: () => { setRunning(false); setElapsed(0); } };
}

// ─── SHARED UI ────────────────────────────────────────────────────────────────
function CircularTimer({ elapsed, target, size = 220, color = COLORS.accent }) {
  const r = size / 2 - 14, circ = 2 * Math.PI * r;
  const progress = target > 0 ? Math.min(elapsed / target, 1) : 0;
  return (
    <svg width={size} height={size} style={{ display: "block" }}>
      <circle cx={size/2} cy={size/2} r={r} fill="none" stroke={COLORS.bgTertiary} strokeWidth={8} />
      <circle cx={size/2} cy={size/2} r={r} fill="none" stroke={color} strokeWidth={8}
        strokeDasharray={`${circ * progress} ${circ}`} strokeLinecap="round"
        transform={`rotate(-90 ${size/2} ${size/2})`} style={{ transition: "stroke-dasharray 0.5s linear" }} />
    </svg>
  );
}

function ConfirmDialog({ message, sub, onYes, onNo, yesLabel = "Yes", noLabel = "No", yesColor = COLORS.accent }) {
  return (
    <div style={{ position: "fixed", inset: 0, zIndex: 300, display: "flex", alignItems: "center", justifyContent: "center", padding: "0 32px" }}>
      <div style={{ position: "absolute", inset: 0, background: "rgba(14,15,18,0.88)" }} onClick={onNo} />
      <div style={{ position: "relative", background: COLORS.bgSecondary, borderRadius: 20, padding: "28px 24px", width: "100%", maxWidth: 340, border: `1px solid ${COLORS.borderMid}` }}>
        <div style={{ fontSize: 17, fontWeight: 700, color: COLORS.textPrimary, textAlign: "center", marginBottom: 6 }}>{message}</div>
        {sub && <div style={{ fontSize: 13, color: COLORS.textSecondary, textAlign: "center", marginBottom: 24 }}>{sub}</div>}
        <div style={{ display: "flex", gap: 12, marginTop: sub ? 0 : 24 }}>
          <button onClick={onNo} style={{ flex: 1, background: COLORS.bgTertiary, border: `1px solid ${COLORS.borderMid}`, borderRadius: 12, padding: "14px 0", fontSize: 14, fontWeight: 600, color: COLORS.textSecondary, cursor: "pointer" }}>{noLabel}</button>
          <button onClick={onYes} style={{ flex: 1, background: yesColor, border: "none", borderRadius: 12, padding: "14px 0", fontSize: 14, fontWeight: 700, color: "#fff", cursor: "pointer" }}>{yesLabel}</button>
        </div>
      </div>
    </div>
  );
}

function EditExerciseSheet({ ex, color, onSave, onClose }) {
  const [vals, setVals] = useState({ weight: ex.weight ?? "", sets: ex.sets ?? "", reps: ex.reps ?? "", weightType: ex.weightType || "other" });
  return (
    <div style={{ position: "fixed", inset: 0, zIndex: 250, display: "flex", flexDirection: "column", justifyContent: "flex-end" }}>
      <div style={{ position: "absolute", inset: 0, background: "rgba(14,15,18,0.85)" }} onClick={onClose} />
      <div style={{ position: "relative", background: COLORS.bgSecondary, borderRadius: "20px 20px 0 0", padding: "20px 20px 36px", zIndex: 1 }}>
        <div style={{ width: 36, height: 4, borderRadius: 2, background: COLORS.border, margin: "0 auto 16px" }} />
        <div style={{ fontSize: 16, fontWeight: 700, color: COLORS.textPrimary, marginBottom: 16 }}>Edit {ex.name}</div>
        {[["weight","Weight (kg)"],["sets","Sets"],["reps","Reps"]].filter(([f]) => vals[f] !== "").map(([field, label]) => (
          <div key={field} style={{ marginBottom: 14 }}>
            <div style={{ fontSize: 12, color: COLORS.textSecondary, marginBottom: 6 }}>{label}</div>
            <input type="number" value={vals[field]} onChange={e => setVals(v => ({ ...v, [field]: e.target.value }))}
              style={{ width: "100%", background: COLORS.bgTertiary, border: `1px solid ${COLORS.border}`, borderRadius: 10, padding: "11px 14px", color: COLORS.textPrimary, fontSize: 16, boxSizing: "border-box", outline: "none" }} />
          </div>
        ))}
        <div style={{ marginBottom: 20 }}>
          <div style={{ fontSize: 12, color: COLORS.textSecondary, marginBottom: 8 }}>Weight Type</div>
          <div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>
            {["barbell","dumbbell","kettlebell","ezbar","unweighted","other"].map(wt => (
              <button key={wt} onClick={() => setVals(v => ({ ...v, weightType: wt }))}
                style={{ padding: "6px 12px", borderRadius: 8, border: `1px solid ${vals.weightType === wt ? color : COLORS.border}`, background: vals.weightType === wt ? `${color}22` : "transparent", color: COLORS.textSecondary, fontSize: 12, cursor: "pointer", fontWeight: 600, textTransform: "uppercase" }}>
                {wt}
              </button>
            ))}
          </div>
        </div>
        <button onClick={() => onSave(vals)} style={{ width: "100%", background: color, border: "none", borderRadius: 12, padding: 15, color: "#fff", fontWeight: 700, cursor: "pointer", fontSize: 15 }}>Save Changes</button>
      </div>
    </div>
  );
}

// ─── SUPERSET SCREEN ──────────────────────────────────────────────────────────
function SupersetScreen({ exA, exB, overrides, workoutColor, onComplete, onEditA, onEditB }) {
  const totalSets = exA.sets || 3;
  const [currentSet, setCurrentSet] = useState(1);
  const [phase, setPhase] = useState("A");
  const a = { ...exA, ...(overrides[exA.id] || {}) };
  const b = { ...exB, ...(overrides[exB.id] || {}) };

  const handleDone = () => {
    if (phase === "A") { setPhase("B"); return; }
    if (currentSet >= totalSets) { onComplete(); return; }
    setCurrentSet(s => s + 1); setPhase("A");
  };

  const ctaLabel = phase === "A"
    ? `DONE — START ${b.name.toUpperCase()}`
    : currentSet >= totalSets ? "FINISH SUPERSET ✓" : `DONE — SET ${currentSet + 1} OF ${totalSets}`;

  return (
    <div style={{ flex: 1, padding: "20px 20px 0", display: "flex", flexDirection: "column" }}>
      <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 18 }}>
        <div style={{ fontSize: 10, fontWeight: 700, letterSpacing: "0.12em", color: workoutColor, background: `${workoutColor}22`, padding: "3px 10px", borderRadius: 6 }}>SUPERSET</div>
        <div style={{ fontSize: 12, color: COLORS.textSecondary }}>Set {currentSet} of {totalSets}</div>
      </div>
      {[{ ex: a, ph: "A", onEdit: onEditA }, { ex: b, ph: "B", onEdit: onEditB }].map(({ ex: e, ph, onEdit }) => {
        const active = phase === ph;
        const done = ph === "A" && phase === "B";
        return (
          <div key={ph} style={{ background: active ? COLORS.bgTertiary : COLORS.bgSecondary, borderRadius: 16, padding: 16, border: `1.5px solid ${active ? workoutColor : COLORS.border}`, marginBottom: 12, opacity: done ? 0.45 : 1, transition: "all 0.25s" }}>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start" }}>
              <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
                <div style={{ width: 22, height: 22, borderRadius: "50%", background: active ? workoutColor : COLORS.bgTertiary, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 11, fontWeight: 800, color: active ? "#fff" : COLORS.textDim, flexShrink: 0 }}>{ph}</div>
                <div>
                  <div style={{ fontSize: 16, fontWeight: 700, color: active ? COLORS.textPrimary : COLORS.textSecondary }}>{e.name}{done && " ✓"}</div>
                  <div style={{ display: "flex", gap: 12, marginTop: 3 }}>
                    {e.reps && <div style={{ fontSize: 13, color: COLORS.textSecondary }}>{e.reps} <span style={{ fontSize: 11, color: COLORS.textDim }}>reps</span></div>}
                    {e.weight && <div style={{ fontSize: 13, color: COLORS.textSecondary }}>{e.weight}<span style={{ fontSize: 11, color: COLORS.textDim }}>kg</span></div>}
                  </div>
                </div>
              </div>
              {active && <button onClick={onEdit} style={{ background: COLORS.bg, border: "none", borderRadius: 8, padding: "5px 10px", color: COLORS.textSecondary, fontSize: 12, cursor: "pointer" }}>Edit</button>}
            </div>
          </div>
        );
      })}
      <div style={{ display: "flex", gap: 8, justifyContent: "center", marginTop: 8 }}>
        {Array.from({ length: totalSets }).map((_, i) => (
          <div key={i} style={{ width: 8, height: 8, borderRadius: "50%", background: i < currentSet - 1 ? workoutColor : i === currentSet - 1 ? workoutColor : COLORS.bgTertiary, opacity: i < currentSet - 1 ? 0.4 : 1 }} />
        ))}
      </div>
      <div style={{ padding: "auto 0 28px", marginTop: "auto", paddingBottom: 28, paddingTop: 20 }}>
        <button onClick={handleDone} style={{ width: "100%", background: workoutColor, border: "none", borderRadius: 14, padding: "18px 0", fontSize: 15, fontWeight: 700, color: "#fff", cursor: "pointer", letterSpacing: "0.04em" }}>
          {ctaLabel}
        </button>
      </div>
    </div>
  );
}

// ─── ROX ZONE ─────────────────────────────────────────────────────────────────
function RoxZone({ fromName, toName, onProceed, onSkip, roxTimer }) {
  return (
    <div style={{ display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", minHeight: "70vh", gap: 24, padding: "0 24px" }}>
      <div style={{ width: 64, height: 4, background: COLORS.warning, borderRadius: 2 }} />
      <div style={{ textAlign: "center" }}>
        <div style={{ fontSize: 11, fontWeight: 700, letterSpacing: "0.14em", color: COLORS.warning, textTransform: "uppercase", marginBottom: 10 }}>Rox Zone</div>
        <div style={{ fontSize: 13, color: COLORS.textSecondary, marginBottom: 4 }}>Transition</div>
        <div style={{ fontSize: 15, fontWeight: 600, color: COLORS.textPrimary }}>{fromName} → {toName}</div>
      </div>
      <div style={{ position: "relative", width: 160, height: 160, display: "flex", alignItems: "center", justifyContent: "center" }}>
        <CircularTimer elapsed={roxTimer.elapsed} target={0} size={160} color={COLORS.warning} />
        <div style={{ position: "absolute", textAlign: "center" }}>
          <div style={{ fontSize: 32, fontWeight: 800, color: COLORS.textPrimary, fontVariantNumeric: "tabular-nums" }}>{formatTime(roxTimer.elapsed)}</div>
          <div style={{ fontSize: 11, color: COLORS.textSecondary, letterSpacing: "0.06em" }}>TRANSITION</div>
        </div>
      </div>
      <div style={{ display: "flex", flexDirection: "column", gap: 12, width: "100%", maxWidth: 320 }}>
        <button onClick={onProceed} style={{ background: COLORS.warning, border: "none", borderRadius: 14, padding: "16px 0", fontSize: 16, fontWeight: 700, color: "#fff", cursor: "pointer" }}>PROCEED TO NEXT</button>
        <button onClick={onSkip} style={{ background: "transparent", border: `1.5px solid ${COLORS.border}`, borderRadius: 14, padding: "14px 0", fontSize: 14, fontWeight: 600, color: COLORS.textSecondary, cursor: "pointer" }}>Skip Rox Zone</button>
      </div>
    </div>
  );
}

// ─── ACTIVE WORKOUT ───────────────────────────────────────────────────────────
function ActiveWorkout({ workout, onComplete, onCancel }) {
  const [slotIndex, setSlotIndex] = useState(0);
  const [completedSets, setCompletedSets] = useState({});
  const [overrides, setOverrides] = useState({});
  const [inRoxZone, setInRoxZone] = useState(false);
  const [roxZoneTimes, setRoxZoneTimes] = useState([]);
  const [workoutNote, setWorkoutNote] = useState("");
  const [showNote, setShowNote] = useState(false);
  const [showComplete, setShowComplete] = useState(false);
  const [editingEx, setEditingEx] = useState(null);
  const [showCancelConfirm, setShowCancelConfirm] = useState(false);
  const workoutTimer = useTimer();
  const slotTimer = useTimer();
  const roxTimer = useTimer();

  // Build sequence: collapse superset pairs into single slots
  const sequence = [];
  const seen = new Set();
  workout.exercises.forEach(e => {
    if (seen.has(e.id)) return;
    if (e.supersetWith) {
      const partner = workout.exercises.find(x => x.id === e.supersetWith);
      if (partner) { sequence.push({ type: "superset", a: e, b: partner }); seen.add(e.id); seen.add(partner.id); return; }
    }
    if (e.supersetSecond) return;
    sequence.push({ type: "single", ex: e });
    seen.add(e.id);
  });

  useEffect(() => { workoutTimer.start(); }, []);
  useEffect(() => { slotTimer.reset(); slotTimer.start(); }, [slotIndex]);

  const getEx = (e) => ({ ...e, ...(overrides[e.id] || {}) });
  const currentSlot = sequence[slotIndex];
  const nextSlot = sequence[slotIndex + 1];
  const exColor = workout.color || COLORS.accent;

  const advanceSlot = () => {
    if (workout.isHyrox && slotIndex < sequence.length - 1) {
      roxTimer.reset(); roxTimer.start(); setInRoxZone(true);
    } else if (slotIndex < sequence.length - 1) {
      setSlotIndex(i => i + 1);
    } else {
      workoutTimer.pause(); setShowComplete(true);
    }
  };

  const getSlotName = (slot) => slot?.type === "superset" ? `${slot.a.name} + ${slot.b.name}` : slot?.ex?.name || "";

  if (showComplete) {
    const totalRox = roxZoneTimes.reduce((a, b) => a + b, 0);
    return (
      <div style={{ padding: "32px 20px", display: "flex", flexDirection: "column", gap: 20 }}>
        <div style={{ textAlign: "center" }}>
          <div style={{ fontSize: 11, fontWeight: 700, letterSpacing: "0.14em", color: COLORS.success, textTransform: "uppercase", marginBottom: 8 }}>Workout Complete</div>
          <div style={{ fontSize: 28, fontWeight: 800, color: COLORS.textPrimary }}>{workout.name}</div>
        </div>
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12 }}>
          {[{ label: "Total Time", value: formatTime(workoutTimer.elapsed) }, { label: "Exercises", value: sequence.length }, ...(workout.isHyrox ? [{ label: "Rox Zone", value: formatTime(totalRox) }] : [])].map(m => (
            <div key={m.label} style={{ background: COLORS.bgSecondary, borderRadius: 12, padding: 16, textAlign: "center" }}>
              <div style={{ fontSize: 11, color: COLORS.textSecondary, letterSpacing: "0.06em", marginBottom: 6 }}>{m.label.toUpperCase()}</div>
              <div style={{ fontSize: 22, fontWeight: 800, color: COLORS.textPrimary }}>{m.value}</div>
            </div>
          ))}
        </div>
        <div style={{ background: COLORS.bgSecondary, borderRadius: 12, padding: 16 }}>
          <div style={{ fontSize: 12, color: COLORS.textSecondary, marginBottom: 8, letterSpacing: "0.06em" }}>WORKOUT NOTES</div>
          <textarea value={workoutNote} onChange={e => setWorkoutNote(e.target.value)} placeholder="How did it feel?"
            style={{ width: "100%", minHeight: 80, background: COLORS.bgTertiary, border: `1px solid ${COLORS.border}`, borderRadius: 8, padding: 12, color: COLORS.textPrimary, fontSize: 14, resize: "vertical", boxSizing: "border-box", outline: "none" }} />
        </div>
        <button onClick={() => onComplete({ time: workoutTimer.elapsed, note: workoutNote, roxZoneTimes, completedAt: new Date() })}
          style={{ background: COLORS.success, border: "none", borderRadius: 14, padding: "18px 0", fontSize: 16, fontWeight: 700, color: "#fff", cursor: "pointer" }}>
          SAVE WORKOUT
        </button>
      </div>
    );
  }

  if (inRoxZone) {
    return (
      <div style={{ display: "flex", flexDirection: "column", minHeight: "100vh" }}>
        <div style={{ padding: "16px 20px 12px", display: "flex", alignItems: "center", justifyContent: "space-between", borderBottom: `1px solid ${COLORS.border}` }}>
          <div style={{ fontSize: 12, fontWeight: 700, letterSpacing: "0.1em", color: exColor, textTransform: "uppercase" }}>{workout.name}</div>
          <div style={{ fontSize: 11, color: COLORS.textSecondary }}>{formatTime(workoutTimer.elapsed)} elapsed</div>
          <button onClick={() => setShowCancelConfirm(true)} style={{ background: COLORS.accentDim, border: `1px solid ${COLORS.accentMid}`, borderRadius: 8, padding: "5px 10px", color: COLORS.accent, fontSize: 11, fontWeight: 700, cursor: "pointer" }}>CANCEL</button>
        </div>
        <RoxZone fromName={getSlotName(currentSlot)} toName={getSlotName(nextSlot)}
          onProceed={() => { setRoxZoneTimes(r => [...r, roxTimer.elapsed]); roxTimer.reset(); setInRoxZone(false); setSlotIndex(i => i + 1); }}
          onSkip={() => { roxTimer.reset(); setInRoxZone(false); setSlotIndex(i => i + 1); }}
          roxTimer={roxTimer} />
        {showCancelConfirm && <ConfirmDialog message="Cancel this workout?" sub="This workout won't be saved." onYes={onCancel} onNo={() => setShowCancelConfirm(false)} yesLabel="Yes, cancel" noLabel="Keep going" />}
      </div>
    );
  }

  const Header = () => (
    <>
      <div style={{ padding: "16px 20px 12px", display: "flex", alignItems: "center", justifyContent: "space-between", borderBottom: `1px solid ${COLORS.border}` }}>
        <button onClick={() => setShowCancelConfirm(true)} style={{ background: "none", border: "none", color: COLORS.textDim, cursor: "pointer", fontSize: 20, padding: 0, lineHeight: 1 }}>‹</button>
        <div style={{ textAlign: "center" }}>
          <div style={{ fontSize: 12, fontWeight: 700, letterSpacing: "0.1em", color: exColor, textTransform: "uppercase" }}>{workout.name}</div>
          <div style={{ fontSize: 11, color: COLORS.textSecondary }}>{formatTime(workoutTimer.elapsed)} elapsed</div>
        </div>
        <button onClick={() => setShowCancelConfirm(true)} style={{ background: COLORS.accentDim, border: `1px solid ${COLORS.accentMid}`, borderRadius: 8, padding: "5px 10px", color: COLORS.accent, fontSize: 11, fontWeight: 700, cursor: "pointer", letterSpacing: "0.06em" }}>CANCEL</button>
      </div>
      <div style={{ height: 3, background: COLORS.bgTertiary }}>
        <div style={{ height: "100%", background: exColor, width: `${((slotIndex + 1) / sequence.length) * 100}%`, transition: "width 0.4s ease", borderRadius: "0 2px 2px 0" }} />
      </div>
      <div style={{ padding: "10px 20px 0", display: "flex", gap: 4 }}>
        {sequence.map((_, i) => (
          <div key={i} style={{ height: 3, flex: 1, borderRadius: 2, background: i <= slotIndex ? exColor : COLORS.bgTertiary, opacity: i < slotIndex ? 0.4 : 1 }} />
        ))}
      </div>
    </>
  );

  // Superset slot
  if (currentSlot?.type === "superset") {
    return (
      <div style={{ display: "flex", flexDirection: "column", minHeight: "100vh" }}>
        <Header />
        <div style={{ padding: "14px 20px 0" }}>
          <div style={{ fontSize: 11, fontWeight: 700, letterSpacing: "0.14em", color: COLORS.textSecondary, textTransform: "uppercase" }}>Exercise {slotIndex + 1} of {sequence.length}</div>
        </div>
        <SupersetScreen exA={currentSlot.a} exB={currentSlot.b} overrides={overrides} workoutColor={exColor}
          onComplete={advanceSlot} onEditA={() => setEditingEx(currentSlot.a)} onEditB={() => setEditingEx(currentSlot.b)} />
        {showCancelConfirm && <ConfirmDialog message="Cancel this workout?" sub="This workout won't be saved." onYes={onCancel} onNo={() => setShowCancelConfirm(false)} yesLabel="Yes, cancel" noLabel="Keep going" />}
        {editingEx && <EditExerciseSheet ex={getEx(editingEx)} color={exColor} onSave={vals => { setOverrides(o => ({ ...o, [editingEx.id]: vals })); setEditingEx(null); }} onClose={() => setEditingEx(null)} />}
      </div>
    );
  }

  // Single exercise slot
  const ex = getEx(currentSlot?.ex || workout.exercises[0]);
  const totalSets = ex.sets || 1;
  const doneSets = completedSets[ex.id] || 0;
  const nextName = nextSlot ? getSlotName(nextSlot) : null;

  return (
    <div style={{ display: "flex", flexDirection: "column", minHeight: "100vh" }}>
      <Header />
      <div style={{ flex: 1, padding: "18px 20px 0", display: "flex", flexDirection: "column" }}>
        <div style={{ marginBottom: 6 }}>
          <div style={{ fontSize: 11, fontWeight: 700, letterSpacing: "0.14em", color: COLORS.textSecondary, textTransform: "uppercase", marginBottom: 6 }}>Exercise {slotIndex + 1} of {sequence.length}</div>
          <div style={{ display: "flex", alignItems: "flex-start", justifyContent: "space-between" }}>
            <div style={{ fontSize: 26, fontWeight: 800, color: COLORS.textPrimary, lineHeight: 1.2, flex: 1 }}>{ex.name}</div>
            <button onClick={() => setEditingEx(currentSlot?.ex)} style={{ background: COLORS.bgTertiary, border: "none", borderRadius: 8, padding: "6px 10px", color: COLORS.textSecondary, fontSize: 12, cursor: "pointer", marginLeft: 10, flexShrink: 0 }}>Edit</button>
          </div>
          {ex.detail && <div style={{ fontSize: 14, color: COLORS.textSecondary, marginTop: 4 }}>{ex.detail}</div>}
        </div>

        {ex.timed ? (
          <div style={{ display: "flex", flexDirection: "column", alignItems: "center", padding: "16px 0" }}>
            <div style={{ position: "relative", width: 220, height: 220, display: "flex", alignItems: "center", justifyContent: "center" }}>
              <CircularTimer elapsed={slotTimer.elapsed} target={ex.defaultDuration || 0} size={220} color={exColor} />
              <div style={{ position: "absolute", textAlign: "center" }}>
                <div style={{ fontSize: 44, fontWeight: 800, color: COLORS.textPrimary, fontVariantNumeric: "tabular-nums", letterSpacing: "-0.02em" }}>{formatTime(slotTimer.elapsed)}</div>
                {ex.defaultDuration > 0 && <div style={{ fontSize: 13, color: COLORS.textSecondary }}>/ {formatTime(ex.defaultDuration)}</div>}
              </div>
            </div>
            <div style={{ display: "flex", gap: 16, marginTop: 12 }}>
              <button onClick={slotTimer.toggle} style={{ background: exColor, border: "none", borderRadius: 50, width: 64, height: 64, fontSize: 22, color: "#fff", cursor: "pointer", display: "flex", alignItems: "center", justifyContent: "center" }}>
                {slotTimer.running ? "⏸" : "▶"}
              </button>
              <button onClick={slotTimer.reset} style={{ background: COLORS.bgTertiary, border: "none", borderRadius: 50, width: 52, height: 52, fontSize: 18, color: COLORS.textSecondary, cursor: "pointer", display: "flex", alignItems: "center", justifyContent: "center", alignSelf: "center" }}>⟳</button>
            </div>
          </div>
        ) : (
          <div style={{ padding: "12px 0 16px" }}>
            <div style={{ display: "flex", gap: 20, justifyContent: "center", marginBottom: 20 }}>
              {ex.weight !== undefined && <div style={{ textAlign: "center" }}><div style={{ fontSize: 30, fontWeight: 800, color: COLORS.textPrimary }}>{ex.weight}<span style={{ fontSize: 14, color: COLORS.textSecondary, marginLeft: 2 }}>kg</span></div></div>}
              {ex.reps && <div style={{ textAlign: "center" }}><div style={{ fontSize: 30, fontWeight: 800, color: COLORS.textPrimary }}>{ex.reps}<span style={{ fontSize: 14, color: COLORS.textSecondary, marginLeft: 2 }}>reps</span></div></div>}
            </div>
            <div style={{ display: "flex", gap: 10, justifyContent: "center", flexWrap: "wrap" }}>
              {Array.from({ length: totalSets }).map((_, i) => (
                <div key={i} onClick={() => setCompletedSets(c => ({ ...c, [ex.id]: i + 1 }))}
                  style={{ width: 54, height: 54, borderRadius: 12, border: `2px solid ${i < doneSets ? exColor : COLORS.border}`, background: i < doneSets ? `${exColor}22` : COLORS.bgSecondary, display: "flex", alignItems: "center", justifyContent: "center", cursor: "pointer", transition: "all 0.2s" }}>
                  <div style={{ fontSize: 11, fontWeight: 700, color: i < doneSets ? exColor : COLORS.textDim }}>SET {i + 1}</div>
                </div>
              ))}
            </div>
            <div style={{ textAlign: "center", marginTop: 14, fontSize: 13, color: COLORS.textSecondary }}>{doneSets} / {totalSets} sets</div>
          </div>
        )}

        {nextName && (
          <div style={{ background: COLORS.bgSecondary, borderRadius: 12, padding: "12px 14px", display: "flex", justifyContent: "space-between", alignItems: "center", marginTop: "auto", marginBottom: 12 }}>
            <div>
              <div style={{ fontSize: 10, color: COLORS.textDim, letterSpacing: "0.08em", textTransform: "uppercase", marginBottom: 3 }}>Up Next</div>
              <div style={{ fontSize: 14, fontWeight: 600, color: COLORS.textSecondary }}>{nextName}</div>
            </div>
            {workout.isHyrox && <div style={{ fontSize: 10, fontWeight: 700, background: COLORS.warningDim, color: COLORS.warning, padding: "4px 8px", borderRadius: 6 }}>ROX ZONE →</div>}
          </div>
        )}
      </div>

      <div style={{ padding: "12px 20px 28px", display: "flex", gap: 12 }}>
        {ex.timed ? (
          <button onClick={advanceSlot} style={{ flex: 1, background: exColor, border: "none", borderRadius: 14, padding: "18px 0", fontSize: 15, fontWeight: 700, color: "#fff", cursor: "pointer", letterSpacing: "0.04em" }}>
            {slotIndex === sequence.length - 1 ? "FINISH WORKOUT" : "NEXT EXERCISE →"}
          </button>
        ) : (
          <button onClick={() => {
            const nd = Math.min(doneSets + 1, totalSets);
            setCompletedSets(c => ({ ...c, [ex.id]: nd }));
            if (nd >= totalSets) setTimeout(advanceSlot, 350);
          }} style={{ flex: 1, background: doneSets >= totalSets ? COLORS.success : exColor, border: "none", borderRadius: 14, padding: "18px 0", fontSize: 15, fontWeight: 700, color: "#fff", cursor: "pointer", transition: "background 0.2s" }}>
            {doneSets >= totalSets ? (slotIndex === sequence.length - 1 ? "FINISH WORKOUT ✓" : "NEXT EXERCISE →") : `COMPLETE SET ${doneSets + 1}`}
          </button>
        )}
        <button onClick={() => setSlotIndex(i => Math.min(i + 1, sequence.length - 1))}
          style={{ background: COLORS.bgSecondary, border: "none", borderRadius: 14, padding: "18px 14px", fontSize: 14, color: COLORS.textSecondary, cursor: "pointer" }}>Skip</button>
      </div>

      {showNote && (
        <div style={{ position: "fixed", inset: 0, zIndex: 150, background: "rgba(14,15,18,0.92)", display: "flex", flexDirection: "column", justifyContent: "flex-end", padding: 20 }}>
          <div style={{ background: COLORS.bgSecondary, borderRadius: 16, padding: 20 }}>
            <div style={{ fontSize: 14, fontWeight: 600, color: COLORS.textPrimary, marginBottom: 12 }}>Workout Notes</div>
            <textarea value={workoutNote} onChange={e => setWorkoutNote(e.target.value)} placeholder="Add notes, reflections..."
              style={{ width: "100%", minHeight: 100, background: COLORS.bgTertiary, border: `1px solid ${COLORS.border}`, borderRadius: 10, padding: 12, color: COLORS.textPrimary, fontSize: 14, resize: "none", boxSizing: "border-box", outline: "none" }} />
            <button onClick={() => setShowNote(false)} style={{ width: "100%", background: exColor, border: "none", borderRadius: 12, padding: 14, color: "#fff", fontWeight: 700, cursor: "pointer", marginTop: 12 }}>Done</button>
          </div>
        </div>
      )}
      {showCancelConfirm && <ConfirmDialog message="Cancel this workout?" sub="This workout won't be saved." onYes={onCancel} onNo={() => setShowCancelConfirm(false)} yesLabel="Yes, cancel" noLabel="Keep going" />}
      {editingEx && <EditExerciseSheet ex={getEx(editingEx)} color={exColor} onSave={vals => { setOverrides(o => ({ ...o, [editingEx.id]: vals })); setEditingEx(null); }} onClose={() => setEditingEx(null)} />}
    </div>
  );
}

// ─── DAY SHEET ────────────────────────────────────────────────────────────────
function DaySheet({ date, onClose, onStartWorkout, completedWorkouts, onDeleteWorkout, dayOverrides, onSetDayOverride }) {
  const dow = date.getDay();
  const dateStr = date.toDateString();
  const override = dayOverrides[dateStr];
  // Effective planned: override can be "rest" or a workoutId
  const effectivePlannedId = override === "rest" ? null : (override || Q2_SCHEDULE[dow]);
  const planned = effectivePlannedId ? WORKOUTS[effectivePlannedId] : null;
  const isOverridden = override !== undefined;

  const [mode, setMode] = useState("preview");
  const [pendingWorkout, setPendingWorkout] = useState(null);
  const [runLog, setRunLog] = useState({ distance: "", duration: "", notes: "" });
  const DAY_NAMES = ["Sunday","Monday","Tuesday","Wednesday","Thursday","Friday","Saturday"];
  const MONTH_NAMES = ["Jan","Feb","Mar","Apr","May","Jun","Jul","Aug","Sep","Oct","Nov","Dec"];
  const dateLabel = `${DAY_NAMES[dow]}, ${date.getDate()} ${MONTH_NAMES[date.getMonth()]}`;
  const isToday = date.toDateString() === new Date().toDateString();
  const isPast = date < new Date(new Date().toDateString());
  const daySessions = completedWorkouts.filter(w => w.completedAt && new Date(w.completedAt).toDateString() === dateStr);

  const handlePickWorkout = (w) => {
    if (w === "rest") {
      onSetDayOverride(dateStr, "rest");
      setMode("preview");
      return;
    }
    if (w.isRun) { setPendingWorkout(w); setMode("runlog"); }
    else if (!isPast && w.id === effectivePlannedId) { onClose(); onStartWorkout(w); }
    else if (isPast) {
      // Past day: just set override, don't start workout
      onSetDayOverride(dateStr, w.id);
      setMode("preview");
    } else { setPendingWorkout(w); setMode("confirm"); }
  };

  if (mode === "runlog") {
    const rw = pendingWorkout || planned;
    return (
      <div style={{ padding: "8px 20px 36px" }}>
        <div style={{ width: 36, height: 4, borderRadius: 2, background: COLORS.border, margin: "0 auto 20px" }} />
        <button onClick={() => setMode("preview")} style={{ background: "none", border: "none", color: COLORS.textSecondary, fontSize: 13, cursor: "pointer", padding: 0, marginBottom: 12 }}>‹ Back</button>
        <div style={{ fontSize: 13, color: COLORS.textSecondary, marginBottom: 4 }}>{dateLabel}</div>
        <div style={{ fontSize: 20, fontWeight: 800, color: COLORS.textPrimary, marginBottom: 20 }}>Log {rw?.name || "Run"}</div>
        {[["distance","Distance (km)","number","e.g. 6.2"],["duration","Duration (MM:SS)","text","e.g. 32:15"]].map(([f,l,t,ph]) => (
          <div key={f} style={{ marginBottom: 14 }}>
            <div style={{ fontSize: 11, color: COLORS.textSecondary, marginBottom: 8, letterSpacing: "0.08em" }}>{l.toUpperCase()}</div>
            <input type={t} placeholder={ph} value={runLog[f]} onChange={e => setRunLog(r => ({ ...r, [f]: e.target.value }))}
              style={{ width: "100%", background: COLORS.bgTertiary, border: `1px solid ${COLORS.border}`, borderRadius: 10, padding: "12px 14px", color: COLORS.textPrimary, fontSize: 18, fontWeight: 700, boxSizing: "border-box", outline: "none" }} />
          </div>
        ))}
        <div style={{ fontSize: 11, color: COLORS.textSecondary, marginBottom: 8, letterSpacing: "0.08em" }}>NOTES (OPTIONAL)</div>
        <textarea placeholder="How did it feel?" value={runLog.notes} onChange={e => setRunLog(r => ({ ...r, notes: e.target.value }))}
          style={{ width: "100%", background: COLORS.bgTertiary, border: `1px solid ${COLORS.border}`, borderRadius: 10, padding: "12px 14px", color: COLORS.textPrimary, fontSize: 14, boxSizing: "border-box", outline: "none", resize: "none", minHeight: 64, marginBottom: 12 }} />
        <div style={{ fontSize: 11, color: COLORS.textDim, marginBottom: 16, textAlign: "center" }}>HealthKit sync coming soon — Apple Watch data will auto-populate here.</div>
        <button onClick={onClose} style={{ width: "100%", background: rw?.color || "#3B82F6", border: "none", borderRadius: 14, padding: "16px 0", fontSize: 15, fontWeight: 700, color: "#fff", cursor: "pointer" }}>
          {rw?.tag === "SWIM" ? "SAVE SWIM" : "SAVE RUN"}
        </button>
      </div>
    );
  }

  if (mode === "confirm") {
    const pw = pendingWorkout;
    return (
      <div style={{ padding: "8px 20px 36px" }}>
        <div style={{ width: 36, height: 4, borderRadius: 2, background: COLORS.border, margin: "0 auto 20px" }} />
        <button onClick={() => setMode("pick")} style={{ background: "none", border: "none", color: COLORS.textSecondary, fontSize: 13, cursor: "pointer", padding: 0, marginBottom: 14 }}>‹ Back</button>
        <div style={{ fontSize: 13, color: COLORS.textSecondary, marginBottom: 4 }}>{dateLabel}</div>
        <div style={{ fontSize: 18, fontWeight: 800, color: COLORS.textPrimary, marginBottom: 16 }}>Ready to start?</div>
        <div style={{ background: COLORS.bgTertiary, borderRadius: 16, overflow: "hidden", marginBottom: 20 }}>
          <div style={{ height: 3, background: pw?.color }} />
          <div style={{ padding: 16 }}>
            <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 8 }}>
              <span style={{ fontSize: 10, fontWeight: 700, padding: "2px 8px", borderRadius: 4, background: `${getTagColor(pw?.tag)}22`, color: getTagColor(pw?.tag) }}>{pw?.tag}</span>
            </div>
            <div style={{ fontSize: 20, fontWeight: 800, color: COLORS.textPrimary, marginBottom: 4 }}>{pw?.name}</div>
            <div style={{ fontSize: 13, color: COLORS.textSecondary, marginBottom: 12 }}>{pw?.exercises?.length} exercises</div>
            <div style={{ display: "flex", flexDirection: "column", gap: 7 }}>
              {pw?.exercises?.slice(0, 5).map((e, i) => (
                <div key={i} style={{ display: "flex", alignItems: "center", gap: 8 }}>
                  <div style={{ width: 4, height: 4, borderRadius: "50%", background: i === 0 ? pw.color : COLORS.textDim, flexShrink: 0 }} />
                  <div style={{ fontSize: 13, color: i === 0 ? COLORS.textPrimary : COLORS.textSecondary }}>{e.name}</div>
                  {e.sets && e.reps && <div style={{ fontSize: 11, color: COLORS.textDim }}>{e.sets}×{e.reps}</div>}
                </div>
              ))}
              {(pw?.exercises?.length || 0) > 5 && <div style={{ fontSize: 12, color: COLORS.textDim, paddingLeft: 12 }}>+{pw.exercises.length - 5} more</div>}
            </div>
          </div>
        </div>
        <button onClick={() => { onClose(); onStartWorkout(pw); }}
          style={{ width: "100%", background: pw?.color || COLORS.accent, border: "none", borderRadius: 14, padding: "17px 0", fontSize: 15, fontWeight: 700, color: "#fff", cursor: "pointer", marginBottom: 10 }}>
          START WORKOUT
        </button>
        <button onClick={() => setMode("pick")} style={{ width: "100%", background: "transparent", border: `1px solid ${COLORS.borderMid}`, borderRadius: 14, padding: "14px 0", fontSize: 14, fontWeight: 600, color: COLORS.textSecondary, cursor: "pointer" }}>
          Choose Different
        </button>
      </div>
    );
  }

  if (mode === "pick") {
    return (
      <div style={{ padding: "8px 20px 36px" }}>
        <div style={{ width: 36, height: 4, borderRadius: 2, background: COLORS.border, margin: "0 auto 20px" }} />
        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 20 }}>
          <div>
            <div style={{ fontSize: 13, color: COLORS.textSecondary }}>{dateLabel}</div>
            <div style={{ fontSize: 18, fontWeight: 800, color: COLORS.textPrimary }}>{isPast ? "Edit Day" : "Choose Workout"}</div>
          </div>
          <button onClick={() => setMode("preview")} style={{ background: COLORS.bgTertiary, border: "none", borderRadius: 8, padding: "6px 12px", color: COLORS.textSecondary, fontSize: 12, cursor: "pointer" }}>Back</button>
        </div>
        <div style={{ display: "flex", flexDirection: "column", gap: 10, maxHeight: 420, overflowY: "auto" }}>
          {/* Rest Day option */}
          <div onClick={() => handlePickWorkout("rest")}
            style={{ background: effectivePlannedId === null ? "rgba(161,166,176,0.12)" : COLORS.bgTertiary, borderRadius: 14, padding: "14px 16px", cursor: "pointer", border: `1px solid ${effectivePlannedId === null ? COLORS.borderMid : COLORS.border}`, display: "flex", alignItems: "center", justifyContent: "space-between" }}>
            <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
              <div style={{ width: 4, height: 40, borderRadius: 2, background: COLORS.textDim, flexShrink: 0 }} />
              <div>
                <div style={{ display: "flex", alignItems: "center", gap: 6, marginBottom: 3 }}>
                  <span style={{ fontSize: 10, fontWeight: 700, color: COLORS.textSecondary, textTransform: "uppercase" }}>REST</span>
                  {effectivePlannedId === null && <span style={{ fontSize: 9, fontWeight: 700, padding: "2px 6px", borderRadius: 4, background: "rgba(161,166,176,0.15)", color: COLORS.textSecondary }}>SELECTED</span>}
                </div>
                <div style={{ fontSize: 15, fontWeight: 700, color: COLORS.textPrimary }}>Rest Day</div>
              </div>
            </div>
            <div style={{ fontSize: 18, color: COLORS.textDim }}>›</div>
          </div>
          {/* All workouts */}
          {Object.values(WORKOUTS).map(w => (
            <div key={w.id} onClick={() => handlePickWorkout(w)}
              style={{ background: w.id === effectivePlannedId ? `${w.color}18` : COLORS.bgTertiary, borderRadius: 14, padding: "14px 16px", cursor: "pointer", border: `1px solid ${w.id === effectivePlannedId ? w.color + "55" : COLORS.border}`, display: "flex", alignItems: "center", justifyContent: "space-between" }}>
              <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
                <div style={{ width: 4, height: 40, borderRadius: 2, background: w.color, flexShrink: 0 }} />
                <div>
                  <div style={{ display: "flex", alignItems: "center", gap: 6, marginBottom: 3 }}>
                    <span style={{ fontSize: 10, fontWeight: 700, color: w.color, textTransform: "uppercase" }}>{w.tag}</span>
                    {w.id === effectivePlannedId && <span style={{ fontSize: 9, fontWeight: 700, padding: "2px 6px", borderRadius: 4, background: `${w.color}22`, color: w.color }}>{isOverridden && override === w.id ? "SELECTED" : "PLANNED"}</span>}
                  </div>
                  <div style={{ fontSize: 15, fontWeight: 700, color: COLORS.textPrimary }}>{w.name}</div>
                </div>
              </div>
              <div style={{ fontSize: 18, color: COLORS.textDim }}>›</div>
            </div>
          ))}
        </div>
        {isOverridden && (
          <button onClick={() => { onSetDayOverride(dateStr, undefined); setMode("preview"); }}
            style={{ width: "100%", marginTop: 14, background: "transparent", border: `1px solid ${COLORS.border}`, borderRadius: 12, padding: "12px 0", fontSize: 13, color: COLORS.textSecondary, cursor: "pointer" }}>
            Reset to default schedule
          </button>
        )}
      </div>
    );
  }

  // Preview mode
  return (
    <div style={{ padding: "8px 20px 36px" }}>
      <div style={{ width: 36, height: 4, borderRadius: 2, background: COLORS.border, margin: "0 auto 20px" }} />
      <div style={{ display: "flex", alignItems: "flex-start", justifyContent: "space-between", marginBottom: 4 }}>
        <div style={{ fontSize: 13, color: COLORS.textSecondary }}>
          {dateLabel}{isToday && <span style={{ marginLeft: 8, fontSize: 10, fontWeight: 700, color: COLORS.accent }}>TODAY</span>}
          {isOverridden && <span style={{ marginLeft: 8, fontSize: 10, fontWeight: 700, color: COLORS.warning, letterSpacing: "0.06em" }}>EDITED</span>}
        </div>
        <button onClick={() => setMode("pick")}
          style={{ background: COLORS.bgTertiary, border: "none", borderRadius: 8, padding: "5px 11px", color: COLORS.textSecondary, fontSize: 11, fontWeight: 600, cursor: "pointer", flexShrink: 0, marginLeft: 12 }}>
          Edit Day
        </button>
      </div>

      {daySessions.length > 0 && (
        <div style={{ marginBottom: 16, marginTop: 12 }}>
          <div style={{ fontSize: 11, color: COLORS.textSecondary, letterSpacing: "0.08em", marginBottom: 8, textTransform: "uppercase" }}>Completed</div>
          {daySessions.map((s, i) => (
            <div key={i} style={{ background: COLORS.bgTertiary, borderRadius: 12, padding: "12px 14px", display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 8 }}>
              <div>
                <div style={{ fontSize: 14, fontWeight: 700, color: COLORS.textPrimary }}>{s.name}</div>
                <div style={{ fontSize: 12, color: COLORS.textSecondary }}>{formatTime(s.time)}</div>
              </div>
              <button onClick={() => onDeleteWorkout(s)} style={{ background: "none", border: `1px solid ${COLORS.border}`, borderRadius: 8, padding: "5px 10px", color: COLORS.accent, fontSize: 11, cursor: "pointer" }}>Delete</button>
            </div>
          ))}
        </div>
      )}

      {planned ? (
        <>
          <div style={{ height: 3, background: planned.color, borderRadius: 2, marginBottom: 14, width: 48, marginTop: daySessions.length ? 0 : 12 }} />
          <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 8 }}>
            <span style={{ fontSize: 10, fontWeight: 700, letterSpacing: "0.1em", padding: "3px 10px", borderRadius: 6, background: `${getTagColor(planned.tag)}22`, color: getTagColor(planned.tag) }}>{planned.tag}</span>
          </div>
          <div style={{ fontSize: 22, fontWeight: 800, color: COLORS.textPrimary, marginBottom: 4 }}>{planned.name}</div>
          <div style={{ fontSize: 13, color: COLORS.textSecondary, marginBottom: 14 }}>{planned.exercises.length} exercises</div>
          <div style={{ display: "flex", flexDirection: "column", gap: 7, marginBottom: 22 }}>
            {planned.exercises.map((e, i) => (
              <div key={i} style={{ display: "flex", alignItems: "center", gap: 10 }}>
                <div style={{ width: 5, height: 5, borderRadius: "50%", background: i === 0 ? planned.color : COLORS.textDim, flexShrink: 0 }} />
                <div style={{ fontSize: 13, color: i === 0 ? COLORS.textPrimary : COLORS.textSecondary, flex: 1 }}>{e.name}</div>
                {e.sets && e.reps && <div style={{ fontSize: 11, color: COLORS.textDim }}>{e.sets}×{e.reps}</div>}
                {e.detail && !e.sets && <div style={{ fontSize: 11, color: COLORS.textDim }}>{e.detail}</div>}
              </div>
            ))}
          </div>
          {!isPast && (
            <>
              <button onClick={() => planned.isRun ? setMode("runlog") : (onClose(), onStartWorkout(planned))}
                style={{ width: "100%", background: planned.color, border: "none", borderRadius: 14, padding: "17px 0", fontSize: 15, fontWeight: 700, color: "#fff", cursor: "pointer", marginBottom: 10 }}>
                {planned.isRun ? (planned.tag === "SWIM" ? "LOG SWIM" : "LOG RUN") : "START WORKOUT"}
              </button>
              <button onClick={() => setMode("pick")}
                style={{ width: "100%", background: "transparent", border: `1px solid ${COLORS.borderMid}`, borderRadius: 14, padding: "14px 0", fontSize: 14, fontWeight: 600, color: COLORS.textSecondary, cursor: "pointer" }}>
                Choose Different Workout
              </button>
            </>
          )}
        </>
      ) : (
        <div style={{ textAlign: "center", padding: "16px 0 20px", marginTop: daySessions.length ? 0 : 8 }}>
          <div style={{ fontSize: 36, marginBottom: 10 }}>🛌</div>
          <div style={{ fontSize: 18, fontWeight: 700, color: COLORS.textPrimary, marginBottom: 6 }}>Rest Day</div>
          <div style={{ fontSize: 13, color: COLORS.textSecondary, marginBottom: 24 }}>Recovery is part of the programme.</div>
          {!isPast && (
            <button onClick={() => setMode("pick")}
              style={{ width: "100%", background: COLORS.bgTertiary, border: `1px solid ${COLORS.borderMid}`, borderRadius: 14, padding: "15px 0", fontSize: 14, fontWeight: 600, color: COLORS.textPrimary, cursor: "pointer" }}>
              Add a Workout Anyway
            </button>
          )}
        </div>
      )}
    </div>
  );
}

// ─── SHARED SHEET WRAPPER ─────────────────────────────────────────────────────
function BottomSheet({ onClose, children }) {
  return (
    <div style={{ position: "fixed", inset: 0, zIndex: 100, display: "flex", flexDirection: "column", justifyContent: "flex-end" }}>
      <div style={{ position: "absolute", inset: 0, background: "rgba(14,15,18,0.75)" }} onClick={onClose} />
      <div style={{ position: "relative", background: COLORS.bgSecondary, borderRadius: "24px 24px 0 0", maxHeight: "88vh", overflowY: "auto", zIndex: 1, maxWidth: 430, width: "100%", margin: "0 auto" }}>
        {children}
      </div>
    </div>
  );
}

// ─── CALENDAR VIEW ────────────────────────────────────────────────────────────
function CalendarView({ onStartWorkout, completedWorkouts, onDeleteWorkout, dayOverrides, onSetDayOverride }) {
  const today = new Date();
  const [viewMode, setViewMode] = useState("week");
  const [weekOffset, setWeekOffset] = useState(0);
  const [selectedDate, setSelectedDate] = useState(null);

  const getWeekDays = (offset) => {
    const d = new Date(today);
    d.setDate(d.getDate() - d.getDay() + 1 + offset * 7);
    return Array.from({ length: 7 }, (_, i) => { const day = new Date(d); day.setDate(d.getDate() + i); return day; });
  };
  const days3 = () => [-1, 0, 1].map(i => { const d = new Date(today); d.setDate(d.getDate() + i); return d; });
  const displayDays = viewMode === "3day" ? days3() : getWeekDays(weekOffset);

  const getEffectiveWorkout = (d) => {
    const override = dayOverrides[d.toDateString()];
    if (override === "rest") return null;
    if (override) return WORKOUTS[override] || null;
    const id = Q2_SCHEDULE[d.getDay()];
    return id ? WORKOUTS[id] : null;
  };

  const isToday = (d) => d.toDateString() === today.toDateString();
  const isPast = (d) => d < new Date(today.toDateString());
  const hasCompleted = (d) => completedWorkouts.some(w => w.completedAt && new Date(w.completedAt).toDateString() === d.toDateString());
  const isOverridden = (d) => dayOverrides[d.toDateString()] !== undefined;
  const DAY_LABELS = ["Mon","Tue","Wed","Thu","Fri","Sat","Sun"];

  return (
    <div style={{ padding: "0 0 20px" }}>
      <div style={{ padding: "16px 20px 0", display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 16 }}>
        <div style={{ fontSize: 22, fontWeight: 800, color: COLORS.textPrimary }}>Schedule</div>
        <div style={{ display: "flex", background: COLORS.bgSecondary, borderRadius: 10, padding: 3, gap: 2 }}>
          {["3day","week"].map(m => (
            <button key={m} onClick={() => setViewMode(m)}
              style={{ padding: "5px 12px", borderRadius: 8, border: "none", background: viewMode === m ? COLORS.bgTertiary : "transparent", color: viewMode === m ? COLORS.textPrimary : COLORS.textSecondary, fontSize: 12, fontWeight: 600, cursor: "pointer", textTransform: "uppercase", letterSpacing: "0.06em" }}>
              {m}
            </button>
          ))}
        </div>
      </div>
      {viewMode === "week" && (
        <div style={{ display: "flex", justifyContent: "space-between", padding: "0 20px", marginBottom: 12 }}>
          <button onClick={() => setWeekOffset(w => w - 1)} style={{ background: "none", border: `1px solid ${COLORS.border}`, borderRadius: 8, padding: "6px 14px", color: COLORS.textSecondary, cursor: "pointer", fontSize: 13 }}>‹ Prev</button>
          <div style={{ fontSize: 13, color: COLORS.textSecondary, alignSelf: "center" }}>{weekOffset === 0 ? "This Week" : weekOffset === 1 ? "Next Week" : weekOffset === -1 ? "Last Week" : `Week ${weekOffset > 0 ? "+" : ""}${weekOffset}`}</div>
          <button onClick={() => setWeekOffset(w => w + 1)} style={{ background: "none", border: `1px solid ${COLORS.border}`, borderRadius: 8, padding: "6px 14px", color: COLORS.textSecondary, cursor: "pointer", fontSize: 13 }}>Next ›</button>
        </div>
      )}
      <div style={{ padding: "0 20px", display: "flex", flexDirection: "column", gap: 10 }}>
        {displayDays.map((day, idx) => {
          const workout = getEffectiveWorkout(day);
          const todayFlag = isToday(day);
          const past = isPast(day) && !todayFlag;
          const completed = hasCompleted(day);
          const edited = isOverridden(day);
          return (
            <div key={idx} onClick={() => setSelectedDate(day)}
              style={{ background: todayFlag ? COLORS.bgTertiary : COLORS.bgSecondary, borderRadius: 14, padding: "14px 16px", border: `1px solid ${todayFlag ? COLORS.accent + "44" : COLORS.border}`, display: "flex", alignItems: "center", gap: 14, cursor: "pointer" }}>
              <div style={{ minWidth: 44, textAlign: "center" }}>
                <div style={{ fontSize: 10, fontWeight: 700, color: todayFlag ? COLORS.accent : COLORS.textDim, textTransform: "uppercase", letterSpacing: "0.08em" }}>{DAY_LABELS[idx]}</div>
                <div style={{ fontSize: 20, fontWeight: 800, color: todayFlag ? COLORS.textPrimary : past ? COLORS.textDim : COLORS.textSecondary }}>{day.getDate()}</div>
              </div>
              <div style={{ flex: 1, display: "flex", alignItems: "center", justifyContent: "space-between" }}>
                <div>
                  {workout ? (
                    <>
                      <div style={{ display: "flex", alignItems: "center", gap: 6, marginBottom: 3 }}>
                        <div style={{ width: 6, height: 6, borderRadius: "50%", background: workout.color }} />
                        <span style={{ fontSize: 10, fontWeight: 700, color: workout.color, textTransform: "uppercase", letterSpacing: "0.08em" }}>{workout.tag}</span>
                        {edited && <span style={{ fontSize: 9, fontWeight: 700, color: COLORS.warning, letterSpacing: "0.06em" }}>EDITED</span>}
                      </div>
                      <div style={{ fontSize: 15, fontWeight: 700, color: past ? COLORS.textSecondary : COLORS.textPrimary }}>{workout.name}</div>
                    </>
                  ) : (
                    <div style={{ fontSize: 14, color: completed ? COLORS.success : COLORS.textDim, fontWeight: completed ? 600 : 400 }}>
                      {edited ? <span style={{ color: COLORS.textSecondary }}>Rest Day <span style={{ fontSize: 10, color: COLORS.warning, fontWeight: 700 }}>EDITED</span></span> : completed ? "Extra workout logged ✓" : "Rest Day"}
                    </div>
                  )}
                </div>
                <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
                  {completed && <div style={{ fontSize: 13, color: COLORS.success, fontWeight: 700 }}>✓</div>}
                  <div style={{ fontSize: 18, color: COLORS.textDim }}>›</div>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {selectedDate && (
        <BottomSheet onClose={() => setSelectedDate(null)}>
          <DaySheet date={selectedDate} onClose={() => setSelectedDate(null)}
            onStartWorkout={(w) => { setSelectedDate(null); onStartWorkout(w); }}
            completedWorkouts={completedWorkouts} onDeleteWorkout={onDeleteWorkout}
            dayOverrides={dayOverrides} onSetDayOverride={onSetDayOverride} />
        </BottomSheet>
      )}
    </div>
  );
}

// ─── STATS SCREEN ─────────────────────────────────────────────────────────────
function StatsScreen({ completedWorkouts, onDeleteWorkout }) {
  const [selected, setSelected] = useState("Bench Press");
  const [deletingEntry, setDeletingEntry] = useState(null);
  const exercises = ["Bench Press","Wall Balls","Treadmill Run","Farmer's Carry","Sled Push"];
  const [mockHistory, setMockHistory] = useState({
    "Bench Press": [
      { id: "bp1", date: "Mar 10", weight: 72.5, sets: 4, reps: 5 },
      { id: "bp2", date: "Mar 14", weight: 75, sets: 4, reps: 5 },
      { id: "bp3", date: "Mar 18", weight: 75, sets: 4, reps: 5 },
      { id: "bp4", date: "Mar 21", weight: 77.5, sets: 4, reps: 4 },
    ],
  });
  const history = mockHistory[selected] || [];
  const pb = history.length ? Math.max(...history.map(h => h.weight || 0)) : 0;

  const handleDeleteEntry = () => {
    setMockHistory(prev => ({ ...prev, [selected]: (prev[selected] || []).filter(h => h.id !== deletingEntry.id) }));
    setDeletingEntry(null);
  };

  return (
    <div style={{ padding: "0 0 20px" }}>
      <div style={{ padding: "16px 20px 16px" }}>
        <div style={{ fontSize: 22, fontWeight: 800, color: COLORS.textPrimary, marginBottom: 16 }}>Stats</div>
        <div style={{ display: "flex", gap: 8, overflowX: "auto", paddingBottom: 4 }}>
          {exercises.map(e => (
            <button key={e} onClick={() => setSelected(e)}
              style={{ whiteSpace: "nowrap", padding: "7px 14px", borderRadius: 20, border: `1px solid ${selected === e ? COLORS.accent : COLORS.border}`, background: selected === e ? COLORS.accentDim : "transparent", color: selected === e ? COLORS.accent : COLORS.textSecondary, fontSize: 12, fontWeight: 600, cursor: "pointer" }}>
              {e}
            </button>
          ))}
        </div>
      </div>
      {pb > 0 && (
        <div style={{ margin: "0 20px 16px", background: COLORS.accentDim, border: `1px solid ${COLORS.accentMid}`, borderRadius: 14, padding: "14px 18px", display: "flex", justifyContent: "space-between", alignItems: "center" }}>
          <div>
            <div style={{ fontSize: 11, color: COLORS.accent, letterSpacing: "0.1em", fontWeight: 700, marginBottom: 4 }}>PERSONAL BEST</div>
            <div style={{ fontSize: 28, fontWeight: 800, color: COLORS.textPrimary }}>{pb}<span style={{ fontSize: 15, color: COLORS.textSecondary, marginLeft: 4 }}>kg</span></div>
          </div>
          <div style={{ fontSize: 36 }}>🏆</div>
        </div>
      )}
      <div style={{ padding: "0 20px" }}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 10 }}>
          <div style={{ fontSize: 13, fontWeight: 600, color: COLORS.textSecondary, letterSpacing: "0.06em", textTransform: "uppercase" }}>History</div>
          {history.length > 0 && (
            <button onClick={() => setDeletingEntry({ id: "__all__", label: `all ${selected} history` })}
              style={{ background: "none", border: "none", color: COLORS.accent, fontSize: 11, fontWeight: 600, cursor: "pointer", padding: 0 }}>
              Clear all
            </button>
          )}
        </div>
        {history.length === 0 ? (
          <div style={{ textAlign: "center", padding: "32px 0", color: COLORS.textDim, fontSize: 14 }}>No history logged yet</div>
        ) : history.map((h) => (
          <div key={h.id} style={{ background: COLORS.bgSecondary, borderRadius: 12, padding: "14px 16px", marginBottom: 10, display: "flex", justifyContent: "space-between", alignItems: "center" }}>
            <div>
              <div style={{ fontSize: 13, color: COLORS.textSecondary, marginBottom: 3 }}>{h.date}</div>
              <div style={{ fontSize: 16, fontWeight: 700, color: COLORS.textPrimary }}>{h.sets} × {h.reps} reps</div>
            </div>
            <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
              <div style={{ textAlign: "right" }}>
                <div style={{ fontSize: 20, fontWeight: 800, color: h.weight === pb ? COLORS.accent : COLORS.textPrimary }}>{h.weight}kg</div>
                {h.weight === pb && <div style={{ fontSize: 10, color: COLORS.accent, fontWeight: 700 }}>PB</div>}
              </div>
              <button onClick={() => setDeletingEntry(h)}
                style={{ background: "none", border: `1px solid ${COLORS.border}`, borderRadius: 8, padding: "5px 10px", color: COLORS.accent, fontSize: 11, cursor: "pointer" }}>
                Delete
              </button>
            </div>
          </div>
        ))}

        {completedWorkouts.length > 0 && (
          <div style={{ marginTop: 28 }}>
            <div style={{ fontSize: 13, fontWeight: 600, color: COLORS.textSecondary, marginBottom: 10, letterSpacing: "0.06em", textTransform: "uppercase" }}>Recent Sessions</div>
            {[...completedWorkouts].reverse().map((s, i) => (
              <div key={i} style={{ background: COLORS.bgSecondary, borderRadius: 12, padding: "14px 16px", marginBottom: 10, display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                <div style={{ flex: 1 }}>
                  <div style={{ fontSize: 13, color: COLORS.textSecondary, marginBottom: 3 }}>{s.completedAt ? new Date(s.completedAt).toLocaleDateString("en-AU", { weekday: "short", day: "numeric", month: "short" }) : ""}</div>
                  <div style={{ fontSize: 16, fontWeight: 700, color: COLORS.textPrimary }}>{s.name}</div>
                  {s.note && <div style={{ fontSize: 12, color: COLORS.textDim, marginTop: 2 }}>{s.note}</div>}
                </div>
                <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
                  <div style={{ fontSize: 14, fontWeight: 700, color: COLORS.textPrimary }}>{formatTime(s.time)}</div>
                  <button onClick={() => onDeleteWorkout(s)} style={{ background: "none", border: `1px solid ${COLORS.border}`, borderRadius: 8, padding: "5px 10px", color: COLORS.accent, fontSize: 11, cursor: "pointer" }}>Delete</button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {deletingEntry && (
        <ConfirmDialog
          message={deletingEntry.id === "__all__" ? `Clear all ${selected} history?` : `Delete this ${selected} entry?`}
          sub={deletingEntry.id === "__all__" ? "All logged sets for this exercise will be removed." : `${deletingEntry.date} — ${deletingEntry.sets}×${deletingEntry.reps} @ ${deletingEntry.weight}kg`}
          onYes={() => {
            if (deletingEntry.id === "__all__") {
              setMockHistory(prev => ({ ...prev, [selected]: [] }));
            } else {
              handleDeleteEntry();
            }
            setDeletingEntry(null);
          }}
          onNo={() => setDeletingEntry(null)}
          yesLabel="Delete"
          noLabel="Keep it"
        />
      )}
    </div>
  );
}

// ─── WORKOUT PREVIEW SHEET ────────────────────────────────────────────────────
function WorkoutPreviewSheet({ workout: w, onClose, onStart }) {
  return (
    <div style={{ padding: "8px 20px 36px" }}>
      <div style={{ width: 36, height: 4, borderRadius: 2, background: COLORS.border, margin: "0 auto 20px" }} />
      <div style={{ height: 3, background: w.color, borderRadius: 2, marginBottom: 14, width: 48 }} />
      <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 8 }}>
        <span style={{ fontSize: 10, fontWeight: 700, letterSpacing: "0.1em", padding: "3px 10px", borderRadius: 6, background: `${getTagColor(w.tag)}22`, color: getTagColor(w.tag) }}>{w.tag}</span>
      </div>
      <div style={{ fontSize: 22, fontWeight: 800, color: COLORS.textPrimary, marginBottom: 4 }}>{w.name}</div>
      <div style={{ fontSize: 13, color: COLORS.textSecondary, marginBottom: 16 }}>{w.exercises.length} exercises</div>
      <div style={{ display: "flex", flexDirection: "column", gap: 8, marginBottom: 24 }}>
        {w.exercises.map((e, i) => (
          <div key={i} style={{ display: "flex", alignItems: "center", gap: 10 }}>
            <div style={{ width: 5, height: 5, borderRadius: "50%", background: i === 0 ? w.color : COLORS.textDim, flexShrink: 0 }} />
            <div style={{ fontSize: 13, color: i === 0 ? COLORS.textPrimary : COLORS.textSecondary, flex: 1 }}>{e.name}</div>
            {e.sets && e.reps && <div style={{ fontSize: 11, color: COLORS.textDim }}>{e.sets}×{e.reps}</div>}
            {e.detail && !e.sets && <div style={{ fontSize: 11, color: COLORS.textDim }}>{e.detail}</div>}
          </div>
        ))}
      </div>
      <button onClick={() => onStart(w)}
        style={{ width: "100%", background: w.color, border: "none", borderRadius: 14, padding: "17px 0", fontSize: 15, fontWeight: 700, color: "#fff", cursor: "pointer", marginBottom: 10 }}>
        {w.isRun ? (w.tag === "SWIM" ? "LOG SWIM" : "LOG RUN") : "START WORKOUT"}
      </button>
      <button onClick={onClose}
        style={{ width: "100%", background: "transparent", border: `1px solid ${COLORS.borderMid}`, borderRadius: 14, padding: "14px 0", fontSize: 14, fontWeight: 600, color: COLORS.textSecondary, cursor: "pointer" }}>
        Cancel
      </button>
    </div>
  );
}

// ─── HOME SCREEN ──────────────────────────────────────────────────────────────
function HomeScreen({ onStartWorkout, completedWorkouts, onDeleteWorkout, dayOverrides, onSetDayOverride }) {
  const today = new Date();
  const dow = today.getDay();
  const todayWorkoutId = Q2_SCHEDULE[dow];
  const todayWorkout = todayWorkoutId ? WORKOUTS[todayWorkoutId] : null;
  const DAY_NAMES = ["Sunday","Monday","Tuesday","Wednesday","Thursday","Friday","Saturday"];
  const [showSheet, setShowSheet] = useState(false);
  const [previewWorkout, setPreviewWorkout] = useState(null);

  return (
    <div style={{ padding: "0 0 20px" }}>
      <div style={{ padding: "24px 20px 20px" }}>
        <div style={{ fontSize: 13, color: COLORS.textSecondary, marginBottom: 4 }}>{DAY_NAMES[dow]}</div>
        <div style={{ fontSize: 28, fontWeight: 800, color: COLORS.textPrimary, lineHeight: 1.1, marginBottom: 6 }}>
          {todayWorkout ? "Today's Workout" : "Rest Day"}
        </div>
        {todayWorkout && <div style={{ fontSize: 14, color: COLORS.textSecondary, marginBottom: 20 }}>{todayWorkout.exercises.length} exercises planned</div>}

        {todayWorkout ? (
          <div style={{ background: COLORS.bgSecondary, borderRadius: 20, overflow: "hidden", marginBottom: 20 }}>
            <div style={{ height: 4, background: todayWorkout.color }} />
            <div style={{ padding: 20 }}>
              <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 12 }}>
                <span style={{ fontSize: 11, fontWeight: 700, letterSpacing: "0.1em", padding: "3px 10px", borderRadius: 6, background: `${getTagColor(todayWorkout.tag)}22`, color: getTagColor(todayWorkout.tag) }}>{todayWorkout.tag}</span>
              </div>
              <div style={{ fontSize: 22, fontWeight: 800, color: COLORS.textPrimary, marginBottom: 6 }}>{todayWorkout.name}</div>
              <div style={{ display: "flex", flexDirection: "column", gap: 6, marginBottom: 20 }}>
                {todayWorkout.exercises.slice(0, 4).map((e, i) => (
                  <div key={i} style={{ display: "flex", alignItems: "center", gap: 10 }}>
                    <div style={{ width: 5, height: 5, borderRadius: "50%", background: i === 0 ? todayWorkout.color : COLORS.textDim, flexShrink: 0 }} />
                    <div style={{ fontSize: 13, color: i === 0 ? COLORS.textPrimary : COLORS.textSecondary }}>{e.name}</div>
                    {e.sets && e.reps && <div style={{ fontSize: 11, color: COLORS.textDim }}>{e.sets}×{e.reps}</div>}
                  </div>
                ))}
                {todayWorkout.exercises.length > 4 && <div style={{ fontSize: 12, color: COLORS.textDim, paddingLeft: 15 }}>+{todayWorkout.exercises.length - 4} more</div>}
              </div>
              <button onClick={() => setShowSheet(true)}
                style={{ width: "100%", background: todayWorkout.color, border: "none", borderRadius: 14, padding: "18px 0", fontSize: 16, fontWeight: 700, color: "#fff", cursor: "pointer", letterSpacing: "0.06em", marginBottom: 10 }}>
                {todayWorkout.isRun ? "LOG RUN" : "START WORKOUT"}
              </button>
              <button onClick={() => setShowSheet(true)}
                style={{ width: "100%", background: "transparent", border: `1px solid ${COLORS.borderMid}`, borderRadius: 14, padding: "13px 0", fontSize: 13, fontWeight: 600, color: COLORS.textSecondary, cursor: "pointer" }}>
                Choose Different Workout
              </button>
            </div>
          </div>
        ) : (
          <div style={{ background: COLORS.bgSecondary, borderRadius: 20, padding: 24, textAlign: "center", marginBottom: 20 }}>
            <div style={{ fontSize: 32, marginBottom: 8 }}>🛌</div>
            <div style={{ fontSize: 18, fontWeight: 700, color: COLORS.textPrimary, marginBottom: 6 }}>Recovery Day</div>
            <div style={{ fontSize: 14, color: COLORS.textSecondary, marginBottom: 20 }}>Rest, hydrate, and prepare for tomorrow.</div>
            <button onClick={() => setShowSheet(true)}
              style={{ width: "100%", background: COLORS.bgTertiary, border: `1px solid ${COLORS.borderMid}`, borderRadius: 14, padding: "14px 0", fontSize: 14, fontWeight: 600, color: COLORS.textPrimary, cursor: "pointer" }}>
              Add a Workout Anyway
            </button>
          </div>
        )}
      </div>

      <div style={{ padding: "0 20px" }}>
        <div style={{ fontSize: 13, fontWeight: 700, color: COLORS.textSecondary, letterSpacing: "0.1em", textTransform: "uppercase", marginBottom: 12 }}>All Workouts</div>
        <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
          {Object.values(WORKOUTS).map(w => (
            <div key={w.id} style={{ background: COLORS.bgSecondary, borderRadius: 16, padding: "14px 16px", cursor: "pointer", border: `1px solid ${COLORS.border}`, position: "relative", overflow: "hidden" }}
              onClick={() => setPreviewWorkout(w)}>
              <div style={{ position: "absolute", top: 0, left: 0, width: 3, height: "100%", background: w.color }} />
              <div style={{ paddingLeft: 10 }}>
                <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 4 }}>
                  <span style={{ fontSize: 10, fontWeight: 700, letterSpacing: "0.1em", padding: "2px 8px", borderRadius: 4, background: `${getTagColor(w.tag)}22`, color: getTagColor(w.tag) }}>{w.tag}</span>
                </div>
                <div style={{ fontSize: 16, fontWeight: 800, color: COLORS.textPrimary, marginBottom: 3 }}>{w.name}</div>
                <div style={{ fontSize: 12, color: COLORS.textSecondary }}>{w.exercises.length} exercises</div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {showSheet && (
        <BottomSheet onClose={() => setShowSheet(false)}>
          <DaySheet date={today} onClose={() => setShowSheet(false)}
            onStartWorkout={(w) => { setShowSheet(false); onStartWorkout(w); }}
            completedWorkouts={completedWorkouts} onDeleteWorkout={onDeleteWorkout}
            dayOverrides={dayOverrides} onSetDayOverride={onSetDayOverride} />
        </BottomSheet>
      )}

      {previewWorkout && (
        <BottomSheet onClose={() => setPreviewWorkout(null)}>
          <WorkoutPreviewSheet workout={previewWorkout} onClose={() => setPreviewWorkout(null)}
            onStart={(w) => { setPreviewWorkout(null); onStartWorkout(w); }} />
        </BottomSheet>
      )}
    </div>
  );
}

// ─── ROOT APP ─────────────────────────────────────────────────────────────────
export default function App() {
  const [screen, setScreen] = useState("home");
  const [activeWorkout, setActiveWorkout] = useState(null);
  const [completedWorkouts, setCompletedWorkouts] = useState([]);
  const [tab, setTab] = useState("home");
  const [deletingSession, setDeletingSession] = useState(null);
  const [dayOverrides, setDayOverrides] = useState({});

  const handleSetDayOverride = (dateStr, value) => {
    setDayOverrides(prev => {
      const next = { ...prev };
      if (value === undefined) delete next[dateStr];
      else next[dateStr] = value;
      return next;
    });
  };

  const handleStartWorkout = (w) => { setActiveWorkout(w); setScreen("active"); };
  const handleCompleteWorkout = (data) => { setCompletedWorkouts(c => [...c, { ...activeWorkout, ...data }]); setActiveWorkout(null); setScreen("home"); setTab("home"); };
  const handleCancelWorkout = () => { setActiveWorkout(null); setScreen("home"); };
  const handleDeleteRequest = (s) => setDeletingSession(s);
  const handleDeleteConfirm = () => { setCompletedWorkouts(c => c.filter(w => w !== deletingSession)); setDeletingSession(null); };

  const NAV = [{ id: "home", label: "Today", icon: "⊙" }, { id: "schedule", label: "Schedule", icon: "⊞" }, { id: "stats", label: "Stats", icon: "↗" }];

  return (
    <div style={{ background: COLORS.bg, minHeight: "100vh", maxWidth: 430, margin: "0 auto", position: "relative", fontFamily: "'SF Pro Display', -apple-system, 'Helvetica Neue', sans-serif", color: COLORS.textPrimary, overflowX: "hidden" }}>
      {screen === "active" ? (
        <ActiveWorkout workout={activeWorkout} onComplete={handleCompleteWorkout} onCancel={handleCancelWorkout} />
      ) : (
        <>
          <div style={{ padding: "18px 20px 0", display: "flex", alignItems: "center", justifyContent: "space-between" }}>
            <div style={{ display: "flex", alignItems: "baseline", gap: 1 }}>
              <span style={{ fontSize: 22, fontWeight: 900, color: COLORS.textPrimary, letterSpacing: "-0.03em" }}>HY</span>
              <span style={{ fontSize: 22, fontWeight: 900, color: COLORS.accent, letterSpacing: "-0.03em" }}>Ti</span>
            </div>
            <div style={{ fontSize: 11, fontWeight: 700, color: COLORS.textSecondary, background: COLORS.bgSecondary, borderRadius: 20, padding: "5px 12px", letterSpacing: "0.06em" }}>Q2 2026</div>
          </div>
          <div style={{ paddingBottom: 80 }}>
            {tab === "home" && <HomeScreen onStartWorkout={handleStartWorkout} completedWorkouts={completedWorkouts} onDeleteWorkout={handleDeleteRequest} dayOverrides={dayOverrides} onSetDayOverride={handleSetDayOverride} />}
            {tab === "schedule" && <CalendarView onStartWorkout={handleStartWorkout} completedWorkouts={completedWorkouts} onDeleteWorkout={handleDeleteRequest} dayOverrides={dayOverrides} onSetDayOverride={handleSetDayOverride} />}
            {tab === "stats" && <StatsScreen completedWorkouts={completedWorkouts} onDeleteWorkout={handleDeleteRequest} />}
          </div>
          <div style={{ position: "fixed", bottom: 0, left: "50%", transform: "translateX(-50%)", width: "100%", maxWidth: 430, background: COLORS.bgSecondary, borderTop: `1px solid ${COLORS.border}`, padding: "10px 0 20px", display: "flex", justifyContent: "space-around" }}>
            {NAV.map(n => (
              <button key={n.id} onClick={() => setTab(n.id)}
                style={{ background: "none", border: "none", cursor: "pointer", display: "flex", flexDirection: "column", alignItems: "center", gap: 4, padding: "4px 20px" }}>
                <span style={{ fontSize: 20, color: tab === n.id ? COLORS.accent : COLORS.textDim }}>{n.icon}</span>
                <span style={{ fontSize: 10, fontWeight: tab === n.id ? 700 : 500, color: tab === n.id ? COLORS.accent : COLORS.textDim, letterSpacing: "0.08em", textTransform: "uppercase" }}>{n.label}</span>
              </button>
            ))}
          </div>
        </>
      )}
      {deletingSession && (
        <ConfirmDialog message={`Delete "${deletingSession.name}"?`} sub="This session will be permanently removed." onYes={handleDeleteConfirm} onNo={() => setDeletingSession(null)} yesLabel="Delete" noLabel="Keep it" />
      )}
    </div>
  );
}