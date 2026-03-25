import React, { useEffect, useMemo, useState } from 'react';

const STORAGE_KEY = 'life_control_v9';

const THEME_PRESETS = {
  darkRed: {
    label: 'Preto + Vermelho',
    vars: {
      bg: '#020202',
      shell: 'radial-gradient(circle at top, rgba(255,0,70,0.08), transparent 28%), linear-gradient(to bottom, #030303, #080808)',
      panel: '#090909',
      panel2: '#050505',
      border: 'rgba(255,255,255,0.10)',
      text: '#ffffff',
      textSoft: 'rgba(255,255,255,0.72)',
      textDim: 'rgba(255,255,255,0.45)',
      accent: '#ef4444',
      accent2: '#f97316',
      accentSoft: 'rgba(239,68,68,0.14)',
      success: '#22c55e',
      danger: '#ef4444',
      chipBg: 'rgba(255,255,255,0.03)',
      chipBorder: 'rgba(255,255,255,0.08)',
    },
  },
  darkBlue: {
    label: 'Preto + Azul',
    vars: {
      bg: '#02060d',
      shell: 'radial-gradient(circle at top, rgba(59,130,246,0.10), transparent 28%), linear-gradient(to bottom, #040813, #08111b)',
      panel: '#09111b',
      panel2: '#071018',
      border: 'rgba(255,255,255,0.10)',
      text: '#ffffff',
      textSoft: 'rgba(255,255,255,0.72)',
      textDim: 'rgba(255,255,255,0.45)',
      accent: '#3b82f6',
      accent2: '#06b6d4',
      accentSoft: 'rgba(59,130,246,0.14)',
      success: '#22c55e',
      danger: '#ef4444',
      chipBg: 'rgba(255,255,255,0.03)',
      chipBorder: 'rgba(255,255,255,0.08)',
    },
  },
  darkGreen: {
    label: 'Preto + Verde',
    vars: {
      bg: '#020704',
      shell: 'radial-gradient(circle at top, rgba(34,197,94,0.10), transparent 28%), linear-gradient(to bottom, #030905, #09130c)',
      panel: '#09110b',
      panel2: '#071009',
      border: 'rgba(255,255,255,0.10)',
      text: '#ffffff',
      textSoft: 'rgba(255,255,255,0.72)',
      textDim: 'rgba(255,255,255,0.45)',
      accent: '#22c55e',
      accent2: '#84cc16',
      accentSoft: 'rgba(34,197,94,0.14)',
      success: '#22c55e',
      danger: '#ef4444',
      chipBg: 'rgba(255,255,255,0.03)',
      chipBorder: 'rgba(255,255,255,0.08)',
    },
  },
  monoDark: {
    label: 'Preto + Branco',
    vars: {
      bg: '#050505',
      shell: 'linear-gradient(to bottom, #040404, #0d0d0d)',
      panel: '#0d0d0d',
      panel2: '#090909',
      border: 'rgba(255,255,255,0.14)',
      text: '#ffffff',
      textSoft: 'rgba(255,255,255,0.76)',
      textDim: 'rgba(255,255,255,0.50)',
      accent: '#f5f5f5',
      accent2: '#a3a3a3',
      accentSoft: 'rgba(255,255,255,0.12)',
      success: '#22c55e',
      danger: '#ef4444',
      chipBg: 'rgba(255,255,255,0.03)',
      chipBorder: 'rgba(255,255,255,0.10)',
    },
  },
  lightRed: {
    label: 'Branco + Vermelho',
    vars: {
      bg: '#f7f7fb',
      shell: 'linear-gradient(to bottom, #fff7f7, #f8fafc)',
      panel: '#ffffff',
      panel2: '#f8fafc',
      border: 'rgba(15,23,42,0.10)',
      text: '#111827',
      textSoft: 'rgba(17,24,39,0.74)',
      textDim: 'rgba(17,24,39,0.50)',
      accent: '#dc2626',
      accent2: '#f97316',
      accentSoft: 'rgba(220,38,38,0.10)',
      success: '#16a34a',
      danger: '#dc2626',
      chipBg: 'rgba(15,23,42,0.03)',
      chipBorder: 'rgba(15,23,42,0.08)',
    },
  },
  lightBlue: {
    label: 'Branco + Azul',
    vars: {
      bg: '#f5f9ff',
      shell: 'linear-gradient(to bottom, #f7fbff, #eff6ff)',
      panel: '#ffffff',
      panel2: '#f8fbff',
      border: 'rgba(15,23,42,0.10)',
      text: '#111827',
      textSoft: 'rgba(17,24,39,0.74)',
      textDim: 'rgba(17,24,39,0.50)',
      accent: '#2563eb',
      accent2: '#06b6d4',
      accentSoft: 'rgba(37,99,235,0.10)',
      success: '#16a34a',
      danger: '#dc2626',
      chipBg: 'rgba(15,23,42,0.03)',
      chipBorder: 'rgba(15,23,42,0.08)',
    },
  },
  lightGreen: {
    label: 'Branco + Verde',
    vars: {
      bg: '#f6fff9',
      shell: 'linear-gradient(to bottom, #f7fff9, #eefcf3)',
      panel: '#ffffff',
      panel2: '#f8fff9',
      border: 'rgba(15,23,42,0.10)',
      text: '#111827',
      textSoft: 'rgba(17,24,39,0.74)',
      textDim: 'rgba(17,24,39,0.50)',
      accent: '#16a34a',
      accent2: '#65a30d',
      accentSoft: 'rgba(22,163,74,0.10)',
      success: '#16a34a',
      danger: '#dc2626',
      chipBg: 'rgba(15,23,42,0.03)',
      chipBorder: 'rgba(15,23,42,0.08)',
    },
  },
  monoLight: {
    label: 'Branco + Preto',
    vars: {
      bg: '#fafafa',
      shell: 'linear-gradient(to bottom, #ffffff, #f5f5f5)',
      panel: '#ffffff',
      panel2: '#f5f5f5',
      border: 'rgba(15,23,42,0.12)',
      text: '#111111',
      textSoft: 'rgba(17,17,17,0.76)',
      textDim: 'rgba(17,17,17,0.52)',
      accent: '#111111',
      accent2: '#525252',
      accentSoft: 'rgba(17,17,17,0.08)',
      success: '#16a34a',
      danger: '#dc2626',
      chipBg: 'rgba(15,23,42,0.03)',
      chipBorder: 'rgba(15,23,42,0.08)',
    },
  },
};

const WIDGET_LIBRARY = {
  challenge: { label: 'Desafio' },
  habits: { label: 'Hábitos' },
  mood: { label: 'Rastreamento de humor' },
  finance: { label: 'Financeiro' },
  calendar: { label: 'Calendário' },
  pomodoro: { label: 'Pomodoro' },
  rewards: { label: 'Recompensas' },
  stats: { label: 'Resumo' },
};

const DEFAULT_OVERVIEW_WIDGETS = ['challenge', 'habits', 'mood'];
const DEFAULT_WIDGET_SIZES = {
  challenge: { width: 760, height: 250 },
  habits: { width: 760, height: 260 },
  mood: { width: 760, height: 420 },
  finance: { width: 420, height: 240 },
  calendar: { width: 540, height: 360 },
  pomodoro: { width: 440, height: 300 },
  rewards: { width: 460, height: 320 },
  stats: { width: 460, height: 240 },
};

const sidebarItems = [
  { key: 'overview', icon: '⌂', label: 'Início' },
  { key: 'habits', icon: '✓', label: 'Hábitos' },
  { key: 'mood', icon: '◌', label: 'Humor' },
  { key: 'calendar', icon: '▣', label: 'Calendário' },
  { key: 'pomodoro', icon: '◷', label: 'Pomodoro' },
  { key: 'finance', icon: '$', label: 'Financeiro' },
  { key: 'rewards', icon: '♛', label: 'Recompensas' },
  { key: 'notes', icon: '✎', label: 'Notas' },
  { key: 'done', icon: '◉', label: 'Concluídos' },
  { key: 'stats', icon: '◔', label: 'Stats' },
  { key: 'settings', icon: '⚙', label: 'Ajustes' },
];

function toISODate(date) {
  const y = date.getFullYear();
  const m = String(date.getMonth() + 1).padStart(2, '0');
  const d = String(date.getDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
}

function monthDates(baseDate) {
  const year = baseDate.getFullYear();
  const month = baseDate.getMonth();
  const total = new Date(year, month + 1, 0).getDate();
  return Array.from({ length: total }, (_, i) => new Date(year, month, i + 1));
}

function getCalendarGrid(baseDate) {
  const year = baseDate.getFullYear();
  const month = baseDate.getMonth();
  const firstDay = new Date(year, month, 1);
  const startWeekDay = firstDay.getDay();
  const daysInMonth = new Date(year, month + 1, 0).getDate();
  const prevMonthDays = new Date(year, month, 0).getDate();
  const cells = [];

  for (let i = startWeekDay - 1; i >= 0; i -= 1) {
    cells.push({ date: new Date(year, month - 1, prevMonthDays - i), currentMonth: false });
  }
  for (let day = 1; day <= daysInMonth; day += 1) {
    cells.push({ date: new Date(year, month, day), currentMonth: true });
  }
  while (cells.length < 42) {
    const nextDay = cells.length - (startWeekDay + daysInMonth) + 1;
    cells.push({ date: new Date(year, month + 1, nextDay), currentMonth: false });
  }
  return cells;
}

function readSaved() {
  try {
    return JSON.parse(localStorage.getItem(STORAGE_KEY) || '{}');
  } catch {
    return {};
  }
}

function clamp(n, min, max) {
  return Math.max(min, Math.min(max, n));
}

function formatCurrency(value) {
  return Number(value || 0).toLocaleString('pt-BR', {
    style: 'currency',
    currency: 'BRL',
  });
}

function smoothPath(values, width, height, padding, maxValue = 100) {
  if (!values.length) return '';
  const innerWidth = width - padding * 2;
  const innerHeight = height - padding * 2;
  const pts = values.map((v, i) => ({
    x: padding + (values.length === 1 ? innerWidth / 2 : (i / (values.length - 1)) * innerWidth),
    y: padding + innerHeight - (clamp(v, 0, maxValue) / maxValue) * innerHeight,
  }));
  if (pts.length < 2) return `M ${pts[0].x} ${pts[0].y}`;
  let d = `M ${pts[0].x} ${pts[0].y}`;
  for (let i = 0; i < pts.length - 1; i += 1) {
    const p0 = pts[i - 1] || pts[i];
    const p1 = pts[i];
    const p2 = pts[i + 1];
    const p3 = pts[i + 2] || p2;
    const tension = 0.92;
    const cp1x = p1.x + ((p2.x - p0.x) / 6) * tension;
    const cp1y = p1.y + ((p2.y - p0.y) / 6) * tension;
    const cp2x = p2.x - ((p3.x - p1.x) / 6) * tension;
    const cp2y = p2.y - ((p3.y - p1.y) / 6) * tension;
    d += ` C ${cp1x} ${cp1y}, ${cp2x} ${cp2y}, ${p2.x} ${p2.y}`;
  }
  return d;
}

function ScrollArea({ children, className = '' }) {
  return (
    <div className={`overflow-auto [scrollbar-width:thin] [scrollbar-color:rgba(140,140,140,0.22)_transparent] [&::-webkit-scrollbar]:h-1.5 [&::-webkit-scrollbar]:w-1.5 [&::-webkit-scrollbar-track]:bg-transparent [&::-webkit-scrollbar-thumb]:rounded-full [&::-webkit-scrollbar-thumb]:bg-white/12 hover:[&::-webkit-scrollbar-thumb]:bg-white/20 ${className}`}>
      {children}
    </div>
  );
}

function Card({ title, subtitle, children, right, theme }) {
  return (
    <section
      className="rounded-[24px] p-4"
      style={{
        border: `1px solid ${theme.border}`,
        background: theme.panel,
        boxShadow: `0 0 0 1px rgba(255,255,255,0.02), 0 20px 40px rgba(0,0,0,0.20)`,
      }}
    >
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div>
          <div className="text-[11px] uppercase tracking-[0.25em]" style={{ color: theme.accent }}>{title}</div>
          {subtitle ? <div className="mt-1 text-sm" style={{ color: theme.textDim }}>{subtitle}</div> : null}
        </div>
        {right}
      </div>
      <div className="mt-4">{children}</div>
    </section>
  );
}

function MetricCard({ label, value, accent, theme }) {
  return (
    <div className="rounded-2xl p-4" style={{ border: `1px solid ${theme.border}`, background: theme.panel2 }}>
      <div className="text-sm" style={{ color: theme.textDim }}>{label}</div>
      <div className="mt-2 text-3xl font-semibold" style={{ color: accent || theme.text }}>{value}</div>
    </div>
  );
}

function ProgressBar({ value, theme, colorA, colorB }) {
  return (
    <div className="mt-2 h-2.5 w-full overflow-hidden rounded-full" style={{ background: 'rgba(127,127,127,0.15)' }}>
      <div className="h-full rounded-full" style={{ width: `${clamp(value, 0, 100)}%`, background: `linear-gradient(90deg, ${colorA || theme.accent}, ${colorB || theme.accent2})` }} />
    </div>
  );
}

function MultiLineChart({ labels, mood, sleep, score, theme }) {
  const width = 700;
  const height = 230;
  const padding = 20;
  const sleepArea = `${smoothPath(sleep, width, 210, padding)} L 680 190 L 20 190 Z`;

  return (
    <svg viewBox={`0 0 ${width} ${height}`} className="h-64 w-full">
      <defs>
        <linearGradient id="moodLine" x1="0" x2="1" y1="0" y2="0">
          <stop offset="0%" stopColor="#4ade80" />
          <stop offset="100%" stopColor="#34d399" />
        </linearGradient>
        <linearGradient id="sleepLine" x1="0" x2="1" y1="0" y2="0">
          <stop offset="0%" stopColor="#60a5fa" />
          <stop offset="100%" stopColor="#3b82f6" />
        </linearGradient>
        <linearGradient id="scoreLine" x1="0" x2="1" y1="0" y2="0">
          <stop offset="0%" stopColor="#fbbf24" />
          <stop offset="100%" stopColor="#f59e0b" />
        </linearGradient>
        <linearGradient id="sleepFill" x1="0" x2="0" y1="0" y2="1">
          <stop offset="0%" stopColor="rgba(96,165,250,0.30)" />
          <stop offset="100%" stopColor="rgba(96,165,250,0)" />
        </linearGradient>
      </defs>
      {[40, 80, 120, 160, 200].map((y) => (
        <line key={y} x1="20" y1={y} x2="680" y2={y} stroke={theme.border} strokeWidth="1" />
      ))}
      {labels.map((label, i) => (
        <text
          key={`${label}-${i}`}
          x={20 + (labels.length === 1 ? 0 : (i / Math.max(1, labels.length - 1)) * 660)}
          y="220"
          textAnchor="middle"
          fontSize="11"
          fill={theme.textDim}
        >
          {label}
        </text>
      ))}
      <path d={sleepArea} fill="url(#sleepFill)" opacity="0.8" />
      <path d={smoothPath(mood, width, 210, padding)} fill="none" stroke="url(#moodLine)" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" />
      <path d={smoothPath(sleep, width, 210, padding)} fill="none" stroke="url(#sleepLine)" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" />
      <path d={smoothPath(score, width, 210, padding)} fill="none" stroke="url(#scoreLine)" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

function EditableWidget({ title, subtitle, theme, children, onRemove, isEditing, size, onSizeChange }) {
  return (
    <section
      className="relative overflow-auto rounded-[24px] p-4 [scrollbar-width:thin] [scrollbar-color:rgba(140,140,140,0.22)_transparent] [&::-webkit-scrollbar]:h-1.5 [&::-webkit-scrollbar]:w-1.5 [&::-webkit-scrollbar-track]:bg-transparent [&::-webkit-scrollbar-thumb]:rounded-full [&::-webkit-scrollbar-thumb]:bg-white/12 hover:[&::-webkit-scrollbar-thumb]:bg-white/20"
      style={{
        width: size?.width,
        height: size?.height,
        minWidth: 320,
        minHeight: 180,
        resize: isEditing ? 'both' : 'none',
        border: `1px solid ${theme.border}`,
        background: theme.panel,
        boxShadow: `0 0 0 1px rgba(255,255,255,0.02), 0 20px 40px rgba(0,0,0,0.20)`,
      }}
      onMouseUp={(e) => {
        if (!isEditing) return;
        const rect = e.currentTarget.getBoundingClientRect();
        onSizeChange?.({ width: Math.round(rect.width), height: Math.round(rect.height) });
      }}
    >
      <div className="mb-4 flex items-start justify-between gap-3">
        <div>
          <div className="text-[11px] uppercase tracking-[0.25em]" style={{ color: theme.accent }}>{title}</div>
          {subtitle ? <div className="mt-1 text-sm" style={{ color: theme.textDim }}>{subtitle}</div> : null}
        </div>
        {isEditing ? (
          <button onClick={onRemove} className="rounded-lg px-2 py-1 text-xs" style={{ border: `1px solid ${theme.border}`, color: theme.textSoft }}>
            Remover
          </button>
        ) : null}
      </div>
      {children}
    </section>
  );
}

export default function PlannerSemanalInterativo() {
  const saved = readSaved();
  const now = new Date();

  const [activeSection, setActiveSection] = useState(saved.activeSection || 'overview');
  const [settingsOpen, setSettingsOpen] = useState(false);
  const [trackingModalDay, setTrackingModalDay] = useState(null);
  const [monthBase, setMonthBase] = useState(saved.monthBase ? new Date(saved.monthBase) : now);
  const [selectedCalendarDate, setSelectedCalendarDate] = useState(saved.selectedCalendarDate || toISODate(now));
  const [overviewEditorOpen, setOverviewEditorOpen] = useState(false);
  const [overviewEditMode, setOverviewEditMode] = useState(false);

  const [habitModalOpen, setHabitModalOpen] = useState(false);
  const [rewardModalOpen, setRewardModalOpen] = useState(false);
  const [editingHabitId, setEditingHabitId] = useState(null);
  const [editingRewardId, setEditingRewardId] = useState(null);

  const [weatherInfo, setWeatherInfo] = useState(saved.weatherInfo || { temp: null, loading: false, city: 'Sua cidade', lat: null, lon: null });
  const [uiSettings, setUiSettings] = useState(
    saved.uiSettings || {
      userName: 'Usuário',
      cityName: 'Sua cidade',
      themeKey: 'darkRed',
      pointsByArea: { Físico: 60, Mental: 50, Financeiro: 55, Disciplina: 45, Estratégia: 70 },
      penaltyNoDone: 20,
      pointsAddTask: 10,
      pomodoroMinutes: 25,
      shortBreakMinutes: 5,
      longBreakMinutes: 15,
    }
  );

  const theme = THEME_PRESETS[uiSettings.themeKey]?.vars || THEME_PRESETS.darkRed.vars;

  const [overviewWidgets, setOverviewWidgets] = useState(saved.overviewWidgets || DEFAULT_OVERVIEW_WIDGETS);
  const [widgetSizes, setWidgetSizes] = useState(saved.widgetSizes || DEFAULT_WIDGET_SIZES);

  const [points, setPoints] = useState(saved.points || 500);
  const [pointsLog, setPointsLog] = useState(saved.pointsLog || []);
  const [challenge, setChallenge] = useState(saved.challenge || { name: 'Life Control', totalDays: 30, currentDay: 30, remaining: 0, progress: 43 });
  const [notes, setNotes] = useState(saved.notes || []);
  const [noteForm, setNoteForm] = useState(saved.noteForm || { title: '', content: '' });

  const [tasks, setTasks] = useState(
    saved.tasks || [
      { id: 1, title: 'beber 4l de água', area: 'Físico', cadence: 'Diária', dueDate: toISODate(now) },
      { id: 2, title: 'ler 10 páginas', area: 'Mental', cadence: 'Diária', dueDate: toISODate(now) },
      { id: 3, title: 'trabalhar 3h focado', area: 'Disciplina', cadence: 'Diária', dueDate: toISODate(now) },
      { id: 4, title: 'dormir antes das 00h', area: 'Disciplina', cadence: 'Diária', dueDate: toISODate(now) },
    ]
  );

  const [habitEntries, setHabitEntries] = useState(saved.habitEntries || {});
  const [dailyTracking, setDailyTracking] = useState(saved.dailyTracking || {});
  const [trackingForm, setTrackingForm] = useState({ mood: 5, sleep: 8, dayScore: 5 });
  const [taskForm, setTaskForm] = useState(saved.taskForm || { title: '', area: 'Disciplina', cadence: 'Diária', dueDate: toISODate(now) });

  const [balance, setBalance] = useState(saved.balance || 0);
  const [transactions, setTransactions] = useState(saved.transactions || []);
  const [transactionLabel, setTransactionLabel] = useState('');
  const [valueInput, setValueInput] = useState('');
  const [transactionType, setTransactionType] = useState(saved.transactionType || 'entrada');
  const [transactionCategory, setTransactionCategory] = useState(saved.transactionCategory || 'Geral');
  const [transactionDate, setTransactionDate] = useState(saved.transactionDate || toISODate(now));
  const [monthlyBudget, setMonthlyBudget] = useState(saved.monthlyBudget || 3000);
  const [savingsGoal, setSavingsGoal] = useState(saved.savingsGoal || 10000);

  const [rewards, setRewards] = useState(saved.rewards || [{ id: 1, title: 'Assistir série', cost: 1000 }, { id: 2, title: 'Jogar', cost: 1200 }]);
  const [rewardForm, setRewardForm] = useState(saved.rewardForm || { title: '', cost: '1000' });
  const [rewardHistory, setRewardHistory] = useState(saved.rewardHistory || []);

  const [pomodoroMode, setPomodoroMode] = useState(saved.pomodoroMode || 'foco');
  const [pomodoroSecondsLeft, setPomodoroSecondsLeft] = useState(saved.pomodoroSecondsLeft || 25 * 60);
  const [pomodoroRunning, setPomodoroRunning] = useState(false);
  const [pomodoroTask, setPomodoroTask] = useState(saved.pomodoroTask || '');
  const [pomodoroCount, setPomodoroCount] = useState(saved.pomodoroCount || 0);
  const [pomodoroHistory, setPomodoroHistory] = useState(saved.pomodoroHistory || []);

  useEffect(() => {
    localStorage.setItem(
      STORAGE_KEY,
      JSON.stringify({
        activeSection,
        weatherInfo,
        monthBase: monthBase.toISOString(),
        selectedCalendarDate,
        uiSettings,
        overviewWidgets,
        widgetSizes,
        points,
        pointsLog,
        challenge,
        notes,
        noteForm,
        tasks,
        habitEntries,
        dailyTracking,
        taskForm,
        balance,
        transactions,
        rewards,
        rewardForm,
        rewardHistory,
        transactionType,
        transactionCategory,
        transactionDate,
        monthlyBudget,
        savingsGoal,
        pomodoroMode,
        pomodoroSecondsLeft,
        pomodoroTask,
        pomodoroCount,
        pomodoroHistory,
      })
    );
  }, [
    activeSection,
    weatherInfo,
    monthBase,
    selectedCalendarDate,
    uiSettings,
    overviewWidgets,
    widgetSizes,
    points,
    pointsLog,
    challenge,
    notes,
    noteForm,
    tasks,
    habitEntries,
    dailyTracking,
    taskForm,
    balance,
    transactions,
    rewards,
    rewardForm,
    rewardHistory,
    transactionType,
    transactionCategory,
    transactionDate,
    monthlyBudget,
    savingsGoal,
    pomodoroMode,
    pomodoroSecondsLeft,
    pomodoroTask,
    pomodoroCount,
    pomodoroHistory,
  ]);

  useEffect(() => {
    if (!pomodoroRunning) return undefined;
    const timer = setInterval(() => {
      setPomodoroSecondsLeft((prev) => {
        if (prev <= 1) {
          clearInterval(timer);
          setPomodoroRunning(false);
          if (pomodoroMode === 'foco') {
            setPomodoroCount((c) => c + 1);
            setPomodoroHistory((prevHistory) => [
              { id: Date.now(), mode: 'foco', task: pomodoroTask || 'Sessão de foco', minutes: uiSettings.pomodoroMinutes, completedAt: new Date().toISOString() },
              ...prevHistory,
            ]);
            awardPoints(40, `Pomodoro concluído: ${pomodoroTask || 'Foco'}`, 'Pomodoro');
          }
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
    return () => clearInterval(timer);
  }, [pomodoroRunning, pomodoroMode, pomodoroTask, uiSettings.pomodoroMinutes]);

  useEffect(() => {
    if (weatherInfo?.lat && weatherInfo?.lon) return;
    if (uiSettings.cityName) fetchWeatherByCity(uiSettings.cityName);
  }, []);

  const fetchWeatherByCoords = async (lat, lon, cityLabel) => {
    try {
      setWeatherInfo((prev) => ({ ...prev, loading: true }));
      const res = await fetch(`https://api.open-meteo.com/v1/forecast?latitude=${lat}&longitude=${lon}&current=temperature_2m&timezone=auto`);
      const data = await res.json();
      setWeatherInfo({ temp: data?.current?.temperature_2m ?? null, loading: false, city: cityLabel || uiSettings.cityName, lat, lon });
    } catch {
      setWeatherInfo((prev) => ({ ...prev, loading: false }));
    }
  };

  const fetchWeatherByCity = async (cityName) => {
    if (!cityName?.trim()) return;
    try {
      setWeatherInfo((prev) => ({ ...prev, loading: true }));
      const geo = await fetch(`https://geocoding-api.open-meteo.com/v1/search?name=${encodeURIComponent(cityName)}&count=1&language=pt&format=json`);
      const geoData = await geo.json();
      const first = geoData?.results?.[0];
      if (!first) {
        setWeatherInfo((prev) => ({ ...prev, loading: false, city: cityName }));
        return;
      }
      await fetchWeatherByCoords(first.latitude, first.longitude, first.name);
    } catch {
      setWeatherInfo((prev) => ({ ...prev, loading: false, city: cityName }));
    }
  };

  const useCurrentLocation = () => {
    if (!navigator.geolocation) return;
    navigator.geolocation.getCurrentPosition(
      async (pos) => {
        const { latitude, longitude } = pos.coords;
        await fetchWeatherByCoords(latitude, longitude, 'Sua localização');
      },
      () => {}
    );
  };

  const days = useMemo(() => monthDates(monthBase), [monthBase]);
  const dayNumbers = days.map((d) => d.getDate());
  const calendarGrid = useMemo(() => getCalendarGrid(monthBase), [monthBase]);

  const awardPoints = (amount, reason, area = 'Sistema') => {
    if (!amount) return;
    setPoints((prev) => Math.max(0, prev + amount));
    setPointsLog((prev) => [{ id: Date.now() + Math.random(), amount, reason, area }, ...prev].slice(0, 120));
  };

  const applies = (task, dateKey) => {
    const selected = new Date(`${dateKey}T12:00:00`);
    const base = new Date(`${task.dueDate}T12:00:00`);
    if (selected < base) return false;
    if (task.cadence === 'Diária') return true;
    if (task.cadence === 'Semanal') return selected.getDay() === base.getDay();
    if (task.cadence === 'Mensal') return selected.getDate() === base.getDate();
    return task.dueDate === dateKey;
  };

  const toggleHabit = (task, dateKey) => {
    const key = `${task.id}__${dateKey}`;
    const current = habitEntries[key] || 'pendente';
    const next = current === 'pendente' ? 'concluida' : current === 'concluida' ? 'nao_feita' : 'pendente';
    setHabitEntries((prev) => ({ ...prev, [key]: next }));
    if (next === 'concluida') awardPoints(uiSettings.pointsByArea[task.area] || 0, `Concluiu ${task.title}`, task.area);
    if (next === 'nao_feita') awardPoints(-(uiSettings.penaltyNoDone || 0), `Não fez ${task.title}`, task.area);
  };

  const habitProgressCards = useMemo(
    () =>
      tasks.map((task) => {
        const applicableDays = days.filter((d) => applies(task, toISODate(d))).length;
        const doneDays = days.filter((d) => (habitEntries[`${task.id}__${toISODate(d)}`] || 'pendente') === 'concluida').length;
        return { ...task, pct: applicableDays ? Math.round((doneDays / applicableDays) * 100) : 0 };
      }),
    [tasks, days, habitEntries]
  );

  const progressGeneral = useMemo(() => {
    const values = habitProgressCards.map((h) => h.pct);
    return values.length ? Math.round(values.reduce((a, b) => a + b, 0) / values.length) : 0;
  }, [habitProgressCards]);

  const chartValues = useMemo(
    () =>
      days.map((d) => {
        const key = toISODate(d);
        const applicable = tasks.filter((t) => applies(t, key));
        if (!applicable.length) return 0;
        const done = applicable.filter((t) => (habitEntries[`${t.id}__${key}`] || 'pendente') === 'concluida').length;
        return Math.round((done / applicable.length) * 100);
      }),
    [days, tasks, habitEntries]
  );

  const trackingEntries = useMemo(() => Object.entries(dailyTracking).sort((a, b) => a[0].localeCompare(b[0])).slice(-14), [dailyTracking]);

  const trackingAverage = useMemo(() => {
    if (!trackingEntries.length) return { mood: 0, sleep: 0, dayScore: 0, count: 0 };
    const sum = trackingEntries.reduce(
      (acc, [, v]) => ({ mood: acc.mood + Number(v.mood || 0), sleep: acc.sleep + Number(v.sleep || 0), dayScore: acc.dayScore + Number(v.dayScore || 0) }),
      { mood: 0, sleep: 0, dayScore: 0 }
    );
    return {
      mood: Number((sum.mood / trackingEntries.length).toFixed(1)),
      sleep: Number((sum.sleep / trackingEntries.length).toFixed(1)),
      dayScore: Number((sum.dayScore / trackingEntries.length).toFixed(1)),
      count: trackingEntries.length,
    };
  }, [trackingEntries]);

  const trackingSeries = useMemo(
    () => ({
      labels: trackingEntries.map(([date]) => Number(date.split('-')[2])),
      mood: trackingEntries.map(([, v]) => (Number(v.mood || 0) / 10) * 100),
      sleep: trackingEntries.map(([, v]) => (Number(v.sleep || 0) / 12) * 100),
      score: trackingEntries.map(([, v]) => (Number(v.dayScore || 0) / 10) * 100),
    }),
    [trackingEntries]
  );

  const financeStats = useMemo(() => {
    const currentMonth = `${monthBase.getFullYear()}-${String(monthBase.getMonth() + 1).padStart(2, '0')}`;
    const monthTx = transactions.filter((t) => (t.date || '').startsWith(currentMonth));
    const income = monthTx.filter((t) => t.value > 0).reduce((s, t) => s + t.value, 0);
    const expenses = Math.abs(monthTx.filter((t) => t.value < 0).reduce((s, t) => s + t.value, 0));
    const categories = {};
    monthTx.filter((t) => t.value < 0).forEach((t) => {
      categories[t.category || 'Geral'] = (categories[t.category || 'Geral'] || 0) + Math.abs(t.value);
    });
    const categoryEntries = Object.entries(categories).sort((a, b) => b[1] - a[1]);
    return { income, expenses, budgetUsed: monthlyBudget ? Math.round((expenses / monthlyBudget) * 100) : 0, categoryEntries };
  }, [transactions, monthBase, monthlyBudget]);

  const openTrackingModal = (dateKey) => {
    const current = dailyTracking[dateKey] || { mood: 5, sleep: 8, dayScore: 5 };
    setTrackingForm(current);
    setTrackingModalDay(dateKey);
  };

  const saveTrackingDay = () => {
    if (!trackingModalDay) return;
    setDailyTracking((prev) => ({ ...prev, [trackingModalDay]: { ...trackingForm } }));
    setTrackingModalDay(null);
  };

  const openAddHabitModal = () => {
    setEditingHabitId(null);
    setTaskForm({ title: '', area: 'Disciplina', cadence: 'Diária', dueDate: toISODate(now) });
    setHabitModalOpen(true);
  };

  const openEditHabitModal = (id) => {
    const habit = tasks.find((t) => t.id === id);
    if (!habit) return;
    setEditingHabitId(id);
    setTaskForm({ title: habit.title, area: habit.area, cadence: habit.cadence, dueDate: habit.dueDate });
    setHabitModalOpen(true);
  };

  const saveHabit = () => {
    if (!taskForm.title.trim()) return;
    if (editingHabitId) {
      setTasks((prev) => prev.map((t) => (t.id === editingHabitId ? { ...t, title: taskForm.title.trim(), area: taskForm.area, cadence: taskForm.cadence, dueDate: taskForm.dueDate } : t)));
    } else {
      setTasks((prev) => [...prev, { id: Date.now(), title: taskForm.title.trim(), area: taskForm.area, cadence: taskForm.cadence, dueDate: taskForm.dueDate }]);
      awardPoints(uiSettings.pointsAddTask || 0, 'Adicionou hábito', taskForm.area);
    }
    setHabitModalOpen(false);
    setEditingHabitId(null);
  };

  const removeHabit = (id) => {
    setTasks((prev) => prev.filter((t) => t.id !== id));
    setHabitEntries((prev) => {
      const next = { ...prev };
      Object.keys(next).forEach((k) => {
        if (k.startsWith(`${id}__`)) delete next[k];
      });
      return next;
    });
  };

  const calendarDayTasks = useMemo(() => {
    const all = tasks.filter((task) => applies(task, selectedCalendarDate));
    const pending = all.filter((task) => (habitEntries[`${task.id}__${selectedCalendarDate}`] || 'pendente') !== 'concluida');
    const done = all.filter((task) => (habitEntries[`${task.id}__${selectedCalendarDate}`] || 'pendente') === 'concluida');
    return { all, pending, done };
  }, [tasks, selectedCalendarDate, habitEntries]);

  const getDayBadgeInfo = (dateKey) => {
    const all = tasks.filter((task) => applies(task, dateKey));
    const done = all.filter((task) => (habitEntries[`${task.id}__${dateKey}`] || 'pendente') === 'concluida').length;
    if (!all.length) return { label: '0', green: false };
    if (done === all.length) return { label: String(all.length), green: true };
    return { label: String(all.length - done), green: false };
  };

  const addOverviewWidget = (key) => {
    if (overviewWidgets.includes(key)) return;
    setOverviewWidgets((prev) => [...prev, key]);
  };

  const removeOverviewWidget = (key) => {
    setOverviewWidgets((prev) => prev.filter((item) => item !== key));
  };

  const moveOverviewWidget = (key, direction) => {
    setOverviewWidgets((prev) => {
      const index = prev.indexOf(key);
      const nextIndex = direction === 'up' ? index - 1 : index + 1;
      if (index < 0 || nextIndex < 0 || nextIndex >= prev.length) return prev;
      const copy = [...prev];
      [copy[index], copy[nextIndex]] = [copy[nextIndex], copy[index]];
      return copy;
    });
  };

  const handleWidgetSizeChange = (key, nextSize) => {
    setWidgetSizes((prev) => ({
      ...prev,
      [key]: {
        width: Math.max(320, nextSize.width),
        height: Math.max(180, nextSize.height),
      },
    }));
  };

  const saveOverviewEditMode = () => {
    setOverviewEditMode(false);
    setOverviewEditorOpen(false);
  };

  const addTransaction = (typeOverride) => {
    const value = Number(valueInput);
    if (!value) return;
    const type = typeOverride || transactionType;
    const signed = type === 'entrada' ? value : -value;
    setTransactions((prev) => [{ id: Date.now(), label: transactionLabel || type, value: signed, type, category: transactionCategory, date: transactionDate }, ...prev]);
    setBalance((prev) => prev + signed);
    setTransactionLabel('');
    setValueInput('');
  };

  const removeTransaction = (id) => {
    setTransactions((prev) => {
      const found = prev.find((t) => t.id === id);
      if (found) setBalance((b) => b - found.value);
      return prev.filter((t) => t.id !== id);
    });
  };

  const openAddRewardModal = () => {
    setEditingRewardId(null);
    setRewardForm({ title: '', cost: '1000' });
    setRewardModalOpen(true);
  };

  const openEditRewardModal = (id) => {
    const reward = rewards.find((r) => r.id === id);
    if (!reward) return;
    setEditingRewardId(id);
    setRewardForm({ title: reward.title, cost: String(reward.cost) });
    setRewardModalOpen(true);
  };

  const saveReward = () => {
    const cost = Number(rewardForm.cost);
    if (!rewardForm.title.trim() || !cost) return;
    if (editingRewardId) {
      setRewards((prev) => prev.map((r) => (r.id === editingRewardId ? { ...r, title: rewardForm.title.trim(), cost } : r)));
    } else {
      setRewards((prev) => [...prev, { id: Date.now(), title: rewardForm.title.trim(), cost }]);
    }
    setRewardModalOpen(false);
    setEditingRewardId(null);
  };

  const removeReward = (id) => setRewards((prev) => prev.filter((r) => r.id !== id));

  const redeemReward = (reward) => {
    if (points < reward.cost) return;
    const redeemedAt = new Date().toISOString();
    setRewardHistory((prev) => [{ id: Date.now(), title: reward.title, cost: reward.cost, redeemedAt }, ...prev]);
    awardPoints(-reward.cost, `Resgatou: ${reward.title}`, 'Recompensas');
  };

  const addNote = () => {
    if (!noteForm.title.trim() && !noteForm.content.trim()) return;
    setNotes((prev) => [{ id: Date.now(), title: noteForm.title.trim() || 'Sem título', content: noteForm.content.trim(), createdAt: new Date().toISOString() }, ...prev]);
    setNoteForm({ title: '', content: '' });
  };

  const removeNote = (id) => setNotes((prev) => prev.filter((note) => note.id !== id));

  const completeChallenge = () => {
    setChallenge((prev) => ({ ...prev, currentDay: prev.totalDays, remaining: 0, progress: 100 }));
    awardPoints(500, `Concluiu desafio: ${challenge.name}`, 'Desafio');
  };

  const resetChallenge = () => setChallenge((prev) => ({ ...prev, currentDay: 0, remaining: prev.totalDays, progress: 0 }));

  const startPomodoroMode = (mode) => {
    setPomodoroMode(mode);
    setPomodoroRunning(false);
    const minutes = mode === 'foco' ? uiSettings.pomodoroMinutes : mode === 'pausa-curta' ? uiSettings.shortBreakMinutes : uiSettings.longBreakMinutes;
    setPomodoroSecondsLeft(minutes * 60);
  };

  const togglePomodoro = () => setPomodoroRunning((prev) => !prev);
  const resetPomodoro = () => startPomodoroMode(pomodoroMode);

  const completedItems = pointsLog.filter((item) => item.amount > 0).slice(0, 20);
  const weatherText = weatherInfo.loading ? 'carregando clima...' : weatherInfo.temp == null ? `clima de ${weatherInfo.city || uiSettings.cityName}` : `${Math.round(weatherInfo.temp)}°C em ${weatherInfo.city || uiSettings.cityName}`;
  const pomodoroMinutesLeft = String(Math.floor(pomodoroSecondsLeft / 60)).padStart(2, '0');
  const pomodoroSeconds = String(pomodoroSecondsLeft % 60).padStart(2, '0');

  const overviewChallenge = () => (
    <div className="space-y-4">
      <div className="rounded-[22px] p-4" style={{ border: `1px solid ${theme.border}`, background: `linear-gradient(180deg, ${theme.accentSoft}, transparent)` }}>
        <div className="grid items-center gap-4 md:grid-cols-[1fr_auto_auto]">
          <div>
            <div className="text-sm" style={{ color: theme.textSoft }}>Progresso Geral</div>
            <ProgressBar value={challenge.progress} theme={theme} />
            <div className="mt-2 text-sm" style={{ color: theme.textDim }}>Bom trabalho! O desafio está em andamento.</div>
          </div>
          <div className="rounded-xl px-4 py-3 text-center" style={{ background: theme.accent }}><div className="text-[10px] uppercase tracking-[0.2em] text-white/70">Dias atuais</div><div className="mt-1 text-2xl font-semibold text-white">{challenge.currentDay}</div></div>
          <div className="rounded-xl px-4 py-3 text-center" style={{ background: theme.accent }}><div className="text-[10px] uppercase tracking-[0.2em] text-white/70">Dias restantes</div><div className="mt-1 text-2xl font-semibold text-white">{challenge.remaining}</div></div>
        </div>
        <div className="mt-4 grid gap-3 md:grid-cols-2">
          <button onClick={completeChallenge} className="rounded-xl px-4 py-3 font-semibold text-white" style={{ background: theme.accent }}>Concluir Desafio</button>
          <button onClick={resetChallenge} className="rounded-xl px-4 py-3" style={{ border: `1px solid ${theme.border}`, color: theme.textSoft }}>Resetar Desafio</button>
        </div>
      </div>
    </div>
  );

  const overviewHabits = () => (
    <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
      {habitProgressCards.slice(0, 6).map((habit) => (
        <button key={habit.id} onClick={() => setActiveSection('habits')} className="rounded-2xl p-4 text-left" style={{ border: `1px solid ${theme.border}`, background: theme.panel2 }}>
          <div className="flex items-center justify-between gap-3"><div className="truncate text-base" style={{ color: theme.text }}>{habit.title}</div><div className="text-sm" style={{ color: theme.textDim }}>{habit.pct}%</div></div>
          <ProgressBar value={habit.pct} theme={theme} />
        </button>
      ))}
    </div>
  );

  const overviewMood = () => (
    <div className="space-y-4">
      <div className="grid gap-3 md:grid-cols-3">
        {days.slice(0, 9).map((date) => {
          const key = toISODate(date);
          const entry = dailyTracking[key];
          return (
            <button
              key={key}
              onClick={() => openTrackingModal(key)}
              className="rounded-2xl p-4 text-left"
              style={{ border: `1px solid ${theme.border}`, background: theme.panel2 }}
            >
              <div className="text-sm" style={{ color: theme.textDim }}>Dia {date.getDate()}</div>
              <div className="mt-2 text-sm" style={{ color: theme.text }}>
                {entry ? `Humor ${entry.mood} • Sono ${entry.sleep}h • Nota ${entry.dayScore}` : 'Clique para editar'}
              </div>
            </button>
          );
        })}
      </div>
      <div className="rounded-[22px] p-4" style={{ border: `1px solid ${theme.border}`, background: theme.panel2 }}>
        <MultiLineChart {...trackingSeries} theme={theme} />
      </div>
      <div className="grid gap-4 md:grid-cols-4">
        <MetricCard label="Humor médio" value={`${trackingAverage.mood || 0}/10`} theme={theme} />
        <MetricCard label="Sono médio" value={`${trackingAverage.sleep || 0}h`} theme={theme} />
        <MetricCard label="Nota média" value={`${trackingAverage.dayScore || 0}/10`} theme={theme} />
        <MetricCard label="Dias registrados" value={trackingAverage.count} theme={theme} />
      </div>
    </div>
  );

  const overviewFinance = () => (
    <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
      <MetricCard label="Saldo atual" value={formatCurrency(balance)} accent={theme.success} theme={theme} />
      <MetricCard label="Entradas" value={formatCurrency(financeStats.income)} accent={theme.success} theme={theme} />
      <MetricCard label="Saídas" value={formatCurrency(financeStats.expenses)} accent={theme.danger} theme={theme} />
      <MetricCard label="Orçamento usado" value={`${financeStats.budgetUsed}%`} theme={theme} />
    </div>
  );

  const overviewCalendar = () => {
    const badge = getDayBadgeInfo(selectedCalendarDate);
    return (
      <div className="space-y-4">
        <div className="rounded-2xl p-4" style={{ border: `1px solid ${theme.border}`, background: theme.panel2 }}>
          <div className="text-sm" style={{ color: theme.textSoft }}>{new Date(`${selectedCalendarDate}T12:00:00`).toLocaleDateString('pt-BR', { day: 'numeric', month: 'long', year: 'numeric' })}</div>
          <div className="mt-3 flex items-center gap-3">
            <div className="rounded-xl px-4 py-3" style={{ background: badge.green ? 'rgba(34,197,94,0.16)' : theme.accentSoft, color: badge.green ? theme.success : theme.accent }}>{badge.label}</div>
            <div style={{ color: theme.textDim }}>{badge.green ? 'todas concluídas' : 'tarefas restantes'}</div>
          </div>
        </div>
      </div>
    );
  };

  const overviewPomodoro = () => (
    <div className="space-y-4">
      <div className="text-5xl font-semibold" style={{ color: theme.text }}>{pomodoroMinutesLeft}:{pomodoroSeconds}</div>
      <div className="grid gap-3 md:grid-cols-2">
        <button onClick={togglePomodoro} className="rounded-xl px-4 py-3 font-semibold text-white" style={{ background: theme.accent }}>{pomodoroRunning ? 'Pausar' : 'Iniciar'}</button>
        <button onClick={resetPomodoro} className="rounded-xl px-4 py-3" style={{ border: `1px solid ${theme.border}`, color: theme.textSoft }}>Resetar</button>
      </div>
      <div className="text-sm" style={{ color: theme.textDim }}>{pomodoroCount} pomodoros concluídos</div>
    </div>
  );

  const overviewRewards = () => (
    <div className="space-y-3">
      {rewards.slice(0, 3).map((reward) => (
        <div key={reward.id} className="rounded-2xl p-4" style={{ border: `1px solid ${theme.border}`, background: theme.panel2 }}>
          <div className="flex items-center justify-between gap-3">
            <div>
              <div style={{ color: theme.text }}>{reward.title}</div>
              <div className="mt-1 text-sm" style={{ color: theme.textDim }}>{reward.cost} pts</div>
            </div>
            <div style={{ color: points >= reward.cost ? theme.success : theme.danger }}>{points >= reward.cost ? 'liberada' : 'bloqueada'}</div>
          </div>
        </div>
      ))}
    </div>
  );

  const overviewStats = () => (
    <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
      <MetricCard label="Progresso" value={`${progressGeneral}%`} theme={theme} />
      <MetricCard label="Pontos" value={points} theme={theme} />
      <MetricCard label="Pomodoros" value={pomodoroCount} theme={theme} />
      <MetricCard label="Hábitos" value={tasks.length} theme={theme} />
    </div>
  );

  const widgetRenderer = {
    challenge: overviewChallenge,
    habits: overviewHabits,
    mood: overviewMood,
    finance: overviewFinance,
    calendar: overviewCalendar,
    pomodoro: overviewPomodoro,
    rewards: overviewRewards,
    stats: overviewStats,
  };

  const renderOverview = () => (
    <div className="space-y-6">
      <div className="flex justify-end gap-3">
        {!overviewEditMode ? (
          <button onClick={() => { setOverviewEditorOpen(true); setOverviewEditMode(true); }} className="rounded-xl px-4 py-2 text-sm font-semibold text-white" style={{ background: theme.accent }}>
            Editar início
          </button>
        ) : (
          <>
            <button onClick={() => setOverviewEditorOpen(true)} className="rounded-xl px-4 py-2 text-sm font-semibold text-white" style={{ background: theme.accent }}>
              Adicionar widgets
            </button>
            <button onClick={saveOverviewEditMode} className="rounded-xl px-4 py-2 text-sm font-semibold" style={{ border: `1px solid ${theme.border}`, color: theme.textSoft }}>
              Salvar e sair
            </button>
          </>
        )}
      </div>
      <div className="flex flex-wrap gap-5">
        {overviewWidgets.map((widgetKey) => (
          <EditableWidget
            key={widgetKey}
            title={WIDGET_LIBRARY[widgetKey]?.label || widgetKey}
            subtitle={null}
            theme={theme}
            onRemove={() => removeOverviewWidget(widgetKey)}
            isEditing={overviewEditMode}
            size={widgetSizes[widgetKey] || DEFAULT_WIDGET_SIZES[widgetKey]}
            onSizeChange={(nextSize) => handleWidgetSizeChange(widgetKey, nextSize)}
          >
            {widgetRenderer[widgetKey] ? widgetRenderer[widgetKey]() : null}
          </EditableWidget>
        ))}
      </div>
    </div>
  );

  const renderHabits = () => (
    <div className="space-y-6">
      <Card title="Progresso geral dos hábitos" subtitle={null} theme={theme}>
        <div className="rounded-[22px] p-4" style={{ border: `1px solid ${theme.border}`, background: theme.panel2 }}>
          <svg viewBox="0 0 700 190" className="h-44 w-full">
            <defs>
              <linearGradient id="topLine" x1="0" x2="1" y1="0" y2="0"><stop offset="0%" stopColor={theme.accent} /><stop offset="100%" stopColor={theme.accent2} /></linearGradient>
              <linearGradient id="topFill" x1="0" x2="0" y1="0" y2="1"><stop offset="0%" stopColor={theme.accentSoft} /><stop offset="100%" stopColor="rgba(0,0,0,0)" /></linearGradient>
            </defs>
            {[28, 58, 88, 118, 148].map((y) => <line key={y} x1="18" y1={y} x2="682" y2={y} stroke={theme.border} strokeWidth="1" />)}
            {dayNumbers.map((label, i) => <text key={label} x={18 + (dayNumbers.length === 1 ? 0 : (i / Math.max(1, dayNumbers.length - 1)) * 664)} y="180" textAnchor="middle" fontSize="10" fill={theme.textDim}>{label}</text>)}
            <path d={`${smoothPath(chartValues, 700, 190, 18, 100)} L 682 168 L 18 168 Z`} fill="url(#topFill)" />
            <path d={smoothPath(chartValues, 700, 190, 18, 100)} fill="none" stroke="url(#topLine)" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </div>
      </Card>

      <Card title="Grade de hábitos" subtitle={null} theme={theme} right={<button onClick={openAddHabitModal} className="rounded-xl px-3 py-2 text-sm font-semibold text-white" style={{ background: theme.accent }}>+ Adicionar Hábito</button>}>
        <div className="grid gap-5 xl:grid-cols-[0.38fr_0.62fr]">
          <div className="space-y-3">
            {habitProgressCards.map((habit) => (
              <div key={habit.id} className="rounded-2xl p-4" style={{ border: `1px solid ${theme.border}`, background: theme.panel2 }}>
                <div className="flex items-center justify-between gap-3">
                  <div className="text-base" style={{ color: theme.text }}>- {habit.title}</div>
                  <div className="flex items-center gap-2">
                    <button onClick={() => openEditHabitModal(habit.id)} className="rounded px-2 py-1 text-xs" style={{ border: `1px solid ${theme.border}`, color: theme.textSoft }}>Editar</button>
                    <button onClick={() => removeHabit(habit.id)} className="rounded px-2 py-1 text-xs" style={{ border: `1px solid ${theme.danger}`, color: theme.danger }}>Remover</button>
                    <div className="text-sm" style={{ color: theme.textDim }}>{habit.pct}%</div>
                  </div>
                </div>
                <ProgressBar value={habit.pct} theme={theme} />
              </div>
            ))}
          </div>

          <ScrollArea className="rounded-[22px] p-4" style={{ border: `1px solid ${theme.border}`, background: theme.panel2 }}>
            <div className="min-w-[760px]">
              <div className="grid" style={{ gridTemplateColumns: `170px repeat(${dayNumbers.length}, minmax(24px, 1fr))` }}>
                <div className="pb-3 text-sm font-semibold" style={{ color: theme.textSoft }}>Hábito</div>
                {dayNumbers.map((day) => <div key={day} className="pb-3 text-center text-sm" style={{ color: theme.textDim }}>{day}</div>)}
                {tasks.map((task) => (
                  <React.Fragment key={task.id}>
                    <div className="flex items-center border-t py-3 pr-4 text-sm" style={{ color: theme.text, borderColor: theme.border }}>{task.title}</div>
                    {days.map((date) => {
                      const key = toISODate(date);
                      const applicable = applies(task, key);
                      const entry = habitEntries[`${task.id}__${key}`] || 'pendente';
                      const style = !applicable
                        ? { opacity: 0.2, borderColor: theme.border, background: 'transparent', color: theme.textDim }
                        : entry === 'concluida'
                        ? { borderColor: theme.accent, background: theme.accent, color: '#fff' }
                        : entry === 'nao_feita'
                        ? { borderColor: theme.danger, background: 'transparent', color: theme.danger }
                        : { borderColor: theme.accent, background: 'transparent', color: theme.accent };
                      return (
                        <div key={`${task.id}-${key}`} className="flex justify-center border-t py-3" style={{ borderColor: theme.border }}>
                          <button onClick={() => applicable && toggleHabit(task, key)} className="flex h-5 w-5 items-center justify-center rounded-md border text-[10px] transition" style={style}>
                            {entry === 'concluida' ? '✓' : ''}
                          </button>
                        </div>
                      );
                    })}
                  </React.Fragment>
                ))}
              </div>
            </div>
          </ScrollArea>
        </div>
      </Card>
    </div>
  );

  const renderMood = () => (
    <div className="space-y-6">
      <Card title="Rastreamento de humor" subtitle={null} theme={theme}>
        <div className="grid gap-3 md:grid-cols-3">
          {days.map((date) => {
            const key = toISODate(date);
            const entry = dailyTracking[key];
            return (
              <button key={key} onClick={() => openTrackingModal(key)} className="rounded-2xl p-4 text-left" style={{ border: `1px solid ${theme.border}`, background: theme.panel2 }}>
                <div className="text-sm" style={{ color: theme.textDim }}>Dia {date.getDate()}</div>
                <div className="mt-2 text-sm" style={{ color: theme.text }}>{entry ? `Humor ${entry.mood} • Sono ${entry.sleep}h • Nota ${entry.dayScore}` : 'Clique para editar'}</div>
              </button>
            );
          })}
        </div>
      </Card>

      <Card title="Humor" subtitle={null} theme={theme}>
        <div className="rounded-[22px] p-4" style={{ border: `1px solid ${theme.border}`, background: theme.panel2 }}>
          <MultiLineChart {...trackingSeries} theme={theme} />
        </div>
        <div className="mt-4 grid gap-4 md:grid-cols-4">
          <MetricCard label="Humor médio" value={`${trackingAverage.mood || 0}/10`} theme={theme} />
          <MetricCard label="Sono médio" value={`${trackingAverage.sleep || 0}h`} theme={theme} />
          <MetricCard label="Nota média" value={`${trackingAverage.dayScore || 0}/10`} theme={theme} />
          <MetricCard label="Dias registrados" value={trackingAverage.count} theme={theme} />
        </div>
      </Card>
    </div>
  );

  const renderCalendar = () => (
    <div className="grid gap-6 xl:grid-cols-[0.62fr_0.38fr]">
      <Card title="Calendário" subtitle={monthBase.toLocaleDateString('pt-BR', { month: 'long', year: 'numeric' })} theme={theme} right={<div className="flex gap-2"><button onClick={() => setMonthBase(new Date(monthBase.getFullYear(), monthBase.getMonth() - 1, 1))} className="rounded-xl px-3 py-2 text-sm" style={{ border: `1px solid ${theme.border}`, color: theme.textSoft }}>←</button><button onClick={() => setMonthBase(new Date(monthBase.getFullYear(), monthBase.getMonth() + 1, 1))} className="rounded-xl px-3 py-2 text-sm" style={{ border: `1px solid ${theme.border}`, color: theme.textSoft }}>→</button></div>}>
        <div className="grid grid-cols-7 gap-3 text-center text-xs uppercase tracking-[0.2em]" style={{ color: theme.textDim }}>
          {['Dom', 'Seg', 'Ter', 'Qua', 'Qui', 'Sex', 'Sáb'].map((w) => <div key={w}>{w}</div>)}
        </div>
        <div className="mt-3 grid grid-cols-7 gap-3">
          {calendarGrid.map(({ date, currentMonth }) => {
            const dateKey = toISODate(date);
            const badge = getDayBadgeInfo(dateKey);
            const isSelected = selectedCalendarDate === dateKey;
            return (
              <button key={dateKey} onClick={() => setSelectedCalendarDate(dateKey)} className="min-h-[92px] rounded-2xl border p-3 text-left transition" style={{ borderColor: isSelected ? theme.accent : theme.border, background: isSelected ? theme.accentSoft : theme.panel2, color: currentMonth ? theme.text : theme.textDim }}>
                <div className="flex items-start justify-between gap-2">
                  <div className="text-sm font-semibold">{date.getDate()}</div>
                  <div className="rounded-lg px-2 py-1 text-xs font-semibold" style={{ background: badge.green ? 'rgba(34,197,94,0.16)' : 'rgba(127,127,127,0.12)', color: badge.green ? theme.success : theme.textSoft }}>{badge.label}</div>
                </div>
              </button>
            );
          })}
        </div>
      </Card>

      <Card title="Tarefas do dia" subtitle={new Date(`${selectedCalendarDate}T12:00:00`).toLocaleDateString('pt-BR', { day: 'numeric', month: 'long', year: 'numeric' })} theme={theme}>
        <div className="mb-4 grid grid-cols-3 gap-3">
          <MetricCard label="Restantes" value={calendarDayTasks.pending.length} accent={calendarDayTasks.pending.length === 0 ? theme.success : theme.text} theme={theme} />
          <MetricCard label="Feitas" value={calendarDayTasks.done.length} accent={theme.success} theme={theme} />
          <MetricCard label="Total" value={calendarDayTasks.all.length} theme={theme} />
        </div>
        <div className="space-y-3">
          {calendarDayTasks.all.length === 0 ? <div className="rounded-2xl border border-dashed p-4" style={{ borderColor: theme.border, color: theme.textDim }}>Nenhuma tarefa nesse dia.</div> : null}
          {calendarDayTasks.all.map((task) => {
            const entry = habitEntries[`${task.id}__${selectedCalendarDate}`] || 'pendente';
            const done = entry === 'concluida';
            return (
              <div key={task.id} className="rounded-2xl p-4" style={{ border: `1px solid ${theme.border}`, background: theme.panel2 }}>
                <div className="flex items-center justify-between gap-3">
                  <div>
                    <div className="text-base" style={{ color: theme.text }}>{task.title}</div>
                    <div className="mt-1 text-sm" style={{ color: theme.textDim }}>{task.area} • {task.cadence}</div>
                  </div>
                  <button onClick={() => toggleHabit(task, selectedCalendarDate)} className="rounded-xl px-3 py-2 text-sm font-semibold" style={{ background: done ? theme.success : theme.accent, color: '#fff' }}>{done ? 'Concluída' : 'Marcar'}</button>
                </div>
              </div>
            );
          })}
        </div>
      </Card>
    </div>
  );

  const renderPomodoro = () => (
    <div className="space-y-6">
      <Card title="Pomodoro" subtitle={null} theme={theme}>
        <div className="grid gap-6 xl:grid-cols-[0.46fr_0.54fr]">
          <div className="rounded-[24px] p-6" style={{ border: `1px solid ${theme.border}`, background: theme.panel2 }}>
            <div className="flex flex-wrap gap-2">
              <button onClick={() => startPomodoroMode('foco')} className="rounded-xl px-4 py-2 text-sm" style={{ background: pomodoroMode === 'foco' ? theme.accent : 'transparent', border: pomodoroMode === 'foco' ? 'none' : `1px solid ${theme.border}`, color: pomodoroMode === 'foco' ? '#fff' : theme.textSoft }}>Foco</button>
              <button onClick={() => startPomodoroMode('pausa-curta')} className="rounded-xl px-4 py-2 text-sm" style={{ background: pomodoroMode === 'pausa-curta' ? theme.accent : 'transparent', border: pomodoroMode === 'pausa-curta' ? 'none' : `1px solid ${theme.border}`, color: pomodoroMode === 'pausa-curta' ? '#fff' : theme.textSoft }}>Pausa curta</button>
              <button onClick={() => startPomodoroMode('pausa-longa')} className="rounded-xl px-4 py-2 text-sm" style={{ background: pomodoroMode === 'pausa-longa' ? theme.accent : 'transparent', border: pomodoroMode === 'pausa-longa' ? 'none' : `1px solid ${theme.border}`, color: pomodoroMode === 'pausa-longa' ? '#fff' : theme.textSoft }}>Pausa longa</button>
            </div>
            <div className="mt-6 text-center text-[72px] font-semibold tracking-tight" style={{ color: theme.text }}>{pomodoroMinutesLeft}:{pomodoroSeconds}</div>
            <input value={pomodoroTask} onChange={(e) => setPomodoroTask(e.target.value)} placeholder="Tarefa do pomodoro" className="mt-4 w-full rounded-xl px-3 py-3 outline-none" style={{ border: `1px solid ${theme.border}`, background: theme.panel, color: theme.text }} />
            <div className="mt-4 grid grid-cols-2 gap-3">
              <button onClick={togglePomodoro} className="rounded-xl px-4 py-3 font-semibold text-white" style={{ background: theme.accent }}>{pomodoroRunning ? 'Pausar' : 'Iniciar'}</button>
              <button onClick={resetPomodoro} className="rounded-xl px-4 py-3" style={{ border: `1px solid ${theme.border}`, color: theme.textSoft }}>Resetar</button>
            </div>
          </div>
          <div className="grid gap-4 md:grid-cols-3">
            <MetricCard label="Pomodoros feitos" value={pomodoroCount} accent={theme.accent} theme={theme} />
            <MetricCard label="Modo atual" value={pomodoroMode === 'foco' ? 'Foco' : pomodoroMode === 'pausa-curta' ? 'Curta' : 'Longa'} theme={theme} />
            <MetricCard label="Tarefa" value={pomodoroTask || '-'} theme={theme} />
          </div>
        </div>
      </Card>

      <Card title="Histórico de pomodoros" subtitle={null} theme={theme}>
        <div className="space-y-3">
          {pomodoroHistory.length === 0 ? <div className="rounded-2xl border border-dashed p-4" style={{ borderColor: theme.border, color: theme.textDim }}>Nenhum pomodoro concluído ainda.</div> : null}
          {pomodoroHistory.map((item) => (
            <div key={item.id} className="rounded-2xl p-4" style={{ border: `1px solid ${theme.border}`, background: theme.panel2 }}>
              <div className="flex items-center justify-between gap-3">
                <div>
                  <div className="text-base" style={{ color: theme.text }}>{item.task}</div>
                  <div className="mt-1 text-sm" style={{ color: theme.textDim }}>{item.minutes} min • {new Date(item.completedAt).toLocaleString('pt-BR')}</div>
                </div>
                <div style={{ color: theme.accent }}>Foco</div>
              </div>
            </div>
          ))}
        </div>
      </Card>
    </div>
  );

  const renderFinance = () => (
    <div className="space-y-6">
      <Card title="Financeiro" subtitle={null} theme={theme} right={<div className="rounded-xl px-3 py-2 text-sm" style={{ background: `${theme.success}22`, color: theme.success }}>{formatCurrency(balance)}</div>}>
        <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
          <MetricCard label="Saldo atual" value={formatCurrency(balance)} accent={theme.success} theme={theme} />
          <MetricCard label="Entradas do mês" value={formatCurrency(financeStats.income)} accent={theme.success} theme={theme} />
          <MetricCard label="Saídas do mês" value={formatCurrency(financeStats.expenses)} accent={theme.danger} theme={theme} />
          <MetricCard label="Orçamento usado" value={`${financeStats.budgetUsed}%`} theme={theme} />
        </div>
      </Card>

      <Card title="Adicionar transação" subtitle={null} theme={theme}>
        <div className="grid gap-3">
          <input value={transactionLabel} onChange={(e) => setTransactionLabel(e.target.value)} placeholder="Descrição" className="w-full rounded-xl px-3 py-3 outline-none" style={{ border: `1px solid ${theme.border}`, background: theme.panel2, color: theme.text }} />
          <div className="grid gap-3 md:grid-cols-2">
            <select value={transactionType} onChange={(e) => setTransactionType(e.target.value)} className="rounded-xl px-3 py-3 outline-none" style={{ border: `1px solid ${theme.border}`, background: theme.panel2, color: theme.text }}>
              <option value="entrada">Entrada</option>
              <option value="saida">Saída</option>
            </select>
            <select value={transactionCategory} onChange={(e) => setTransactionCategory(e.target.value)} className="rounded-xl px-3 py-3 outline-none" style={{ border: `1px solid ${theme.border}`, background: theme.panel2, color: theme.text }}>
              <option>Geral</option>
              <option>Alimentação</option>
              <option>Transporte</option>
              <option>Lazer</option>
              <option>Investimento</option>
            </select>
          </div>
          <div className="grid gap-3 md:grid-cols-2">
            <input value={valueInput} onChange={(e) => setValueInput(e.target.value)} placeholder="Valor" className="rounded-xl px-3 py-3 outline-none" style={{ border: `1px solid ${theme.border}`, background: theme.panel2, color: theme.text }} />
            <input type="date" value={transactionDate} onChange={(e) => setTransactionDate(e.target.value)} className="rounded-xl px-3 py-3 outline-none" style={{ border: `1px solid ${theme.border}`, background: theme.panel2, color: theme.text }} />
          </div>
          <div className="grid gap-3 md:grid-cols-2">
            <button onClick={() => addTransaction('entrada')} className="rounded-xl px-4 py-3 font-semibold" style={{ background: theme.success, color: '#fff' }}>Adicionar entrada</button>
            <button onClick={() => addTransaction('saida')} className="rounded-xl px-4 py-3 font-semibold" style={{ background: theme.danger, color: '#fff' }}>Adicionar saída</button>
          </div>
        </div>
      </Card>

      <Card title="Histórico de transações" subtitle={null} theme={theme}>
        <div className="space-y-3">
          {transactions.map((tx) => (
            <div key={tx.id} className="flex flex-wrap items-center justify-between gap-4 rounded-2xl p-4" style={{ border: `1px solid ${theme.border}`, background: theme.panel2 }}>
              <div><div className="text-base" style={{ color: theme.text }}>{tx.label}</div><div className="mt-1 text-sm" style={{ color: theme.textDim }}>{tx.category || 'Geral'} • {tx.date || '--'}</div></div>
              <div className="flex items-center gap-3"><div className="text-base font-semibold" style={{ color: tx.value >= 0 ? theme.success : theme.danger }}>{formatCurrency(tx.value)}</div><button onClick={() => removeTransaction(tx.id)} className="rounded-lg px-3 py-2 text-sm" style={{ border: `1px solid ${theme.border}`, color: theme.textSoft }}>Excluir</button></div>
            </div>
          ))}
        </div>
      </Card>
    </div>
  );

  const renderRewards = () => (
    <div className="space-y-6">
      <Card title="Recompensas" subtitle={null} theme={theme} right={<button onClick={openAddRewardModal} className="rounded-xl px-3 py-2 text-sm font-semibold text-white" style={{ background: theme.accent }}>+ Adicionar recompensa</button>}>
        <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
          {rewards.map((reward) => {
            const canRedeem = points >= reward.cost;
            return (
              <div key={reward.id} className="rounded-2xl p-4" style={{ border: `1px solid ${theme.border}`, background: theme.panel2 }}>
                <div className="text-base font-semibold" style={{ color: theme.text }}>{reward.title}</div>
                <div className="mt-1 text-sm" style={{ color: theme.textDim }}>Necessário: {reward.cost} pts</div>
                <div className="mt-2 text-sm" style={{ color: canRedeem ? theme.success : theme.danger }}>{canRedeem ? 'Você já pode resgatar' : `Faltam ${Math.max(0, reward.cost - points)} pts`}</div>
                <div className="mt-4 flex flex-wrap gap-2">
                  <button onClick={() => redeemReward(reward)} disabled={!canRedeem} className="rounded-lg px-3 py-2 text-sm font-semibold" style={{ background: canRedeem ? theme.success : `${theme.textDim}33`, color: canRedeem ? '#fff' : theme.textDim }}>Resgatar</button>
                  <button onClick={() => openEditRewardModal(reward.id)} className="rounded-lg px-3 py-2 text-sm" style={{ border: `1px solid ${theme.border}`, color: theme.textSoft }}>Editar</button>
                  <button onClick={() => removeReward(reward.id)} className="rounded-lg px-3 py-2 text-sm" style={{ border: `1px solid ${theme.danger}`, color: theme.danger }}>Remover</button>
                </div>
              </div>
            );
          })}
        </div>
      </Card>

      <Card title="Histórico de resgates" subtitle={null} theme={theme}>
        <div className="space-y-3">
          {rewardHistory.length === 0 ? <div className="rounded-2xl p-4" style={{ border: `1px dashed ${theme.border}`, color: theme.textDim }}>Nenhum resgate realizado ainda.</div> : null}
          {rewardHistory.map((item) => (
            <div key={item.id} className="rounded-2xl p-4" style={{ border: `1px solid ${theme.border}`, background: theme.panel2 }}>
              <div className="flex items-center justify-between gap-3">
                <div>
                  <div className="text-base font-semibold" style={{ color: theme.text }}>{item.title}</div>
                  <div className="mt-1 text-sm" style={{ color: theme.textDim }}>{new Date(item.redeemedAt).toLocaleString('pt-BR')}</div>
                </div>
                <div style={{ color: theme.accent }}>{item.cost} pts</div>
              </div>
            </div>
          ))}
        </div>
      </Card>
    </div>
  );

  const renderNotes = () => (
    <div className="space-y-6">
      <Card title="Notas" subtitle={null} theme={theme}>
        <div className="grid gap-3">
          <input value={noteForm.title} onChange={(e) => setNoteForm((prev) => ({ ...prev, title: e.target.value }))} placeholder="Título da nota" className="w-full rounded-xl px-3 py-3 outline-none" style={{ border: `1px solid ${theme.border}`, background: theme.panel2, color: theme.text }} />
          <textarea value={noteForm.content} onChange={(e) => setNoteForm((prev) => ({ ...prev, content: e.target.value }))} placeholder="Escreva sua nota" rows={5} className="w-full rounded-xl px-3 py-3 outline-none" style={{ border: `1px solid ${theme.border}`, background: theme.panel2, color: theme.text }} />
          <button onClick={addNote} className="rounded-xl px-4 py-3 font-semibold text-white" style={{ background: theme.accent }}>Adicionar nota</button>
        </div>
      </Card>

      <Card title="Suas notas" subtitle={null} theme={theme}>
        <div className="space-y-3">
          {notes.map((note) => (
            <div key={note.id} className="rounded-2xl p-4" style={{ border: `1px solid ${theme.border}`, background: theme.panel2 }}>
              <div className="flex items-start justify-between gap-3">
                <div><div className="text-base font-semibold" style={{ color: theme.text }}>{note.title}</div><div className="mt-2 whitespace-pre-wrap text-sm" style={{ color: theme.textSoft }}>{note.content}</div></div>
                <button onClick={() => removeNote(note.id)} className="rounded-lg px-3 py-2 text-sm" style={{ border: `1px solid ${theme.border}`, color: theme.textSoft }}>Excluir</button>
              </div>
            </div>
          ))}
        </div>
      </Card>
    </div>
  );

  const renderDone = () => (
    <Card title="Concluídos" subtitle={null} theme={theme}>
      <div className="space-y-3">
        {completedItems.map((item) => (
          <div key={item.id} className="flex items-center justify-between rounded-2xl p-4" style={{ border: `1px solid ${theme.border}`, background: theme.panel2 }}>
            <div><div style={{ color: theme.text }}>{item.reason}</div><div className="mt-1 text-sm" style={{ color: theme.textDim }}>{item.area}</div></div>
            <div style={{ color: theme.success }}>+{item.amount} pts</div>
          </div>
        ))}
      </div>
    </Card>
  );

  const renderStats = () => (
    <div className="space-y-6">
      <Card title="Resumo geral" subtitle={null} theme={theme}>
        <div className="grid gap-4 md:grid-cols-4">
          <MetricCard label="Progresso geral" value={`${progressGeneral}%`} theme={theme} />
          <MetricCard label="Pontos" value={points} theme={theme} />
          <MetricCard label="Saldo" value={formatCurrency(balance)} accent={theme.success} theme={theme} />
          <MetricCard label="Hábitos" value={tasks.length} theme={theme} />
        </div>
      </Card>
    </div>
  );

  return (
    <div style={{ minHeight: '100vh', background: theme.bg, color: theme.text }} className="font-mono">
      <div className="flex min-h-screen" style={{ background: theme.shell }}>
        <aside className="hidden w-56 flex-col justify-between p-4 md:flex" style={{ borderRight: `1px solid ${theme.border}`, background: theme.panel2 }}>
          <div>
            <div className="mb-6 px-2">
              <div className="text-xs tracking-[0.32em]" style={{ color: theme.accent }}>LIFE CONTROL</div>
              <div className="mt-2 text-xl font-semibold" style={{ color: theme.text }}>Painel</div>
            </div>
            <div className="space-y-2">
              {sidebarItems.map((item) => {
                const active = activeSection === item.key || (item.key === 'settings' && settingsOpen);
                return (
                  <button key={item.key} onClick={() => (item.key === 'settings' ? setSettingsOpen(true) : setActiveSection(item.key))} className="flex w-full items-center gap-3 rounded-2xl px-4 py-3 text-left transition" style={{ border: `1px solid ${active ? theme.accent : theme.border}`, background: active ? theme.accentSoft : theme.panel, color: active ? theme.text : theme.textSoft }}>
                    <span className="flex h-9 w-9 items-center justify-center rounded-xl" style={{ border: `1px solid ${theme.border}`, background: theme.bg }}>{item.icon}</span>
                    <span className="text-sm">{item.label}</span>
                  </button>
                );
              })}
            </div>
          </div>
          <div className="rounded-2xl p-4" style={{ border: `1px solid ${theme.border}`, background: theme.panel }}>
            <div className="text-xs uppercase tracking-[0.24em]" style={{ color: theme.accent }}>Pontos</div>
            <div className="mt-2 text-2xl font-semibold" style={{ color: theme.text }}>{points}</div>
            <div className="mt-1 text-sm" style={{ color: theme.textDim }}>Use na aba de recompensas.</div>
          </div>
        </aside>

        <main className="flex-1 p-4 md:p-6">
          <div className="mx-auto max-w-7xl space-y-6">
            <header className="rounded-[26px] px-5 py-4" style={{ border: `1px solid ${theme.border}`, background: theme.panel }}>
              <div className="flex flex-wrap items-center justify-between gap-4">
                <div>
                  <div className="text-xs uppercase tracking-[0.3em]" style={{ color: theme.accent }}>{activeSection === 'overview' ? 'Início' : sidebarItems.find((s) => s.key === activeSection)?.label || 'Painel'}</div>
                  <div className="mt-1 text-2xl font-semibold" style={{ color: theme.text }}>{uiSettings.userName}</div>
                </div>
                <div className="flex flex-wrap gap-3">
                  <div className="rounded-2xl px-3 py-2 text-sm" style={{ border: `1px solid ${theme.chipBorder}`, background: theme.chipBg }}>{points} pts</div>
                  <div className="rounded-2xl px-3 py-2 text-sm" style={{ border: `1px solid ${theme.chipBorder}`, background: theme.chipBg }}>{formatCurrency(balance)}</div>
                  <div className="rounded-2xl px-3 py-2 text-sm" style={{ border: `1px solid ${theme.chipBorder}`, background: theme.chipBg }}>{weatherText}</div>
                </div>
              </div>
            </header>

            {activeSection === 'overview' ? renderOverview() : null}
            {activeSection === 'habits' ? renderHabits() : null}
            {activeSection === 'mood' ? renderMood() : null}
            {activeSection === 'calendar' ? renderCalendar() : null}
            {activeSection === 'pomodoro' ? renderPomodoro() : null}
            {activeSection === 'finance' ? renderFinance() : null}
            {activeSection === 'rewards' ? renderRewards() : null}
            {activeSection === 'notes' ? renderNotes() : null}
            {activeSection === 'done' ? renderDone() : null}
            {activeSection === 'stats' ? renderStats() : null}
          </div>
        </main>
      </div>

      {overviewEditorOpen ? (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 p-4 backdrop-blur-sm">
          <div className="w-full max-w-4xl rounded-[28px] p-5" style={{ border: `1px solid ${theme.border}`, background: theme.panel }}>
            <div className="flex items-center justify-between">
              <div>
                <div className="text-xs uppercase tracking-[0.3em]" style={{ color: theme.accent }}>Início personalizável</div>
                <div className="mt-1 text-2xl font-semibold" style={{ color: theme.text }}>Widgets do início</div>
              </div>
              <button onClick={() => setOverviewEditorOpen(false)} className="rounded-xl px-3 py-2" style={{ border: `1px solid ${theme.border}`, color: theme.textSoft }}>Fechar</button>
            </div>
            <div className="mt-5 grid gap-4 md:grid-cols-2">
              <div className="rounded-2xl p-4" style={{ border: `1px solid ${theme.border}`, background: theme.panel2 }}>
                <div className="mb-3 text-sm" style={{ color: theme.textSoft }}>Ativos</div>
                <div className="space-y-3">
                  {overviewWidgets.map((key) => (
                    <div key={key} className="flex items-center justify-between rounded-xl p-3" style={{ border: `1px solid ${theme.border}`, background: theme.panel }}>
                      <div>{WIDGET_LIBRARY[key]?.label}</div>
                      <div className="flex gap-2">
                        <button onClick={() => moveOverviewWidget(key, 'up')} className="rounded px-2 py-1 text-xs" style={{ border: `1px solid ${theme.border}` }}>↑</button>
                        <button onClick={() => moveOverviewWidget(key, 'down')} className="rounded px-2 py-1 text-xs" style={{ border: `1px solid ${theme.border}` }}>↓</button>
                        <button onClick={() => removeOverviewWidget(key)} className="rounded px-2 py-1 text-xs" style={{ border: `1px solid ${theme.danger}`, color: theme.danger }}>Remover</button>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
              <div className="rounded-2xl p-4" style={{ border: `1px solid ${theme.border}`, background: theme.panel2 }}>
                <div className="mb-3 text-sm" style={{ color: theme.textSoft }}>Disponíveis</div>
                <div className="grid gap-3">
                  {Object.keys(WIDGET_LIBRARY).filter((key) => !overviewWidgets.includes(key)).map((key) => (
                    <button key={key} onClick={() => addOverviewWidget(key)} className="rounded-xl p-3 text-left" style={{ border: `1px solid ${theme.border}`, background: theme.panel }}>
                      + {WIDGET_LIBRARY[key].label}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      ) : null}

      {settingsOpen ? (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 p-4 backdrop-blur-sm">
          <div className="w-full max-w-5xl rounded-[28px] p-5" style={{ border: `1px solid ${theme.border}`, background: theme.panel }}>
            <div className="flex items-center justify-between">
              <div><div className="text-xs uppercase tracking-[0.3em]" style={{ color: theme.accent }}>Ajustes</div><div className="mt-1 text-2xl font-semibold" style={{ color: theme.text }}>Configurações</div></div>
              <button onClick={() => setSettingsOpen(false)} className="rounded-xl px-3 py-2" style={{ border: `1px solid ${theme.border}`, color: theme.textSoft }}>Fechar</button>
            </div>

            <div className="mt-5 grid gap-4 md:grid-cols-2 xl:grid-cols-3">
              <label className="rounded-2xl p-4" style={{ border: `1px solid ${theme.border}`, background: theme.panel2 }}>
                <div className="text-sm" style={{ color: theme.textDim }}>Nome de usuário</div>
                <input value={uiSettings.userName} onChange={(e) => setUiSettings((prev) => ({ ...prev, userName: e.target.value }))} className="mt-2 w-full rounded-xl px-3 py-3 outline-none" style={{ border: `1px solid ${theme.border}`, background: theme.panel, color: theme.text }} />
              </label>

              <label className="rounded-2xl p-4" style={{ border: `1px solid ${theme.border}`, background: theme.panel2 }}>
                <div className="text-sm" style={{ color: theme.textDim }}>Cidade</div>
                <input value={uiSettings.cityName} onChange={(e) => setUiSettings((prev) => ({ ...prev, cityName: e.target.value }))} className="mt-2 w-full rounded-xl px-3 py-3 outline-none" style={{ border: `1px solid ${theme.border}`, background: theme.panel, color: theme.text }} />
                <div className="mt-3 flex gap-2">
                  <button onClick={() => fetchWeatherByCity(uiSettings.cityName)} className="rounded-xl px-3 py-2 text-sm font-semibold text-white" style={{ background: theme.accent }}>Atualizar clima</button>
                  <button onClick={useCurrentLocation} className="rounded-xl px-3 py-2 text-sm" style={{ border: `1px solid ${theme.border}`, color: theme.textSoft }}>Usar localização</button>
                </div>
              </label>

              <label className="rounded-2xl p-4" style={{ border: `1px solid ${theme.border}`, background: theme.panel2 }}>
                <div className="text-sm" style={{ color: theme.textDim }}>Tema</div>
                <select value={uiSettings.themeKey} onChange={(e) => setUiSettings((prev) => ({ ...prev, themeKey: e.target.value }))} className="mt-2 w-full rounded-xl px-3 py-3 outline-none" style={{ border: `1px solid ${theme.border}`, background: theme.panel, color: theme.text }}>
                  {Object.entries(THEME_PRESETS).map(([key, preset]) => (
                    <option key={key} value={key}>{preset.label}</option>
                  ))}
                </select>
              </label>

              <label className="rounded-2xl p-4" style={{ border: `1px solid ${theme.border}`, background: theme.panel2 }}>
                <div className="text-sm" style={{ color: theme.textDim }}>Nome do projeto</div>
                <input value={challenge.name} onChange={(e) => setChallenge((prev) => ({ ...prev, name: e.target.value }))} className="mt-2 w-full rounded-xl px-3 py-3 outline-none" style={{ border: `1px solid ${theme.border}`, background: theme.panel, color: theme.text }} />
              </label>

              <label className="rounded-2xl p-4" style={{ border: `1px solid ${theme.border}`, background: theme.panel2 }}>
                <div className="text-sm" style={{ color: theme.textDim }}>Pomodoro foco (min)</div>
                <input type="number" value={uiSettings.pomodoroMinutes} onChange={(e) => setUiSettings((prev) => ({ ...prev, pomodoroMinutes: Number(e.target.value || 25) }))} className="mt-2 w-full rounded-xl px-3 py-3 outline-none" style={{ border: `1px solid ${theme.border}`, background: theme.panel, color: theme.text }} />
              </label>

              <label className="rounded-2xl p-4" style={{ border: `1px solid ${theme.border}`, background: theme.panel2 }}>
                <div className="text-sm" style={{ color: theme.textDim }}>Pausa curta (min)</div>
                <input type="number" value={uiSettings.shortBreakMinutes} onChange={(e) => setUiSettings((prev) => ({ ...prev, shortBreakMinutes: Number(e.target.value || 5) }))} className="mt-2 w-full rounded-xl px-3 py-3 outline-none" style={{ border: `1px solid ${theme.border}`, background: theme.panel, color: theme.text }} />
              </label>

              <label className="rounded-2xl p-4" style={{ border: `1px solid ${theme.border}`, background: theme.panel2 }}>
                <div className="text-sm" style={{ color: theme.textDim }}>Pausa longa (min)</div>
                <input type="number" value={uiSettings.longBreakMinutes} onChange={(e) => setUiSettings((prev) => ({ ...prev, longBreakMinutes: Number(e.target.value || 15) }))} className="mt-2 w-full rounded-xl px-3 py-3 outline-none" style={{ border: `1px solid ${theme.border}`, background: theme.panel, color: theme.text }} />
              </label>

              {Object.entries(uiSettings.pointsByArea).map(([area, value]) => (
                <label key={area} className="rounded-2xl p-4" style={{ border: `1px solid ${theme.border}`, background: theme.panel2 }}>
                  <div className="text-sm" style={{ color: theme.textDim }}>{area}</div>
                  <input type="number" value={value} onChange={(e) => setUiSettings((prev) => ({ ...prev, pointsByArea: { ...prev.pointsByArea, [area]: Number(e.target.value || 0) } }))} className="mt-2 w-full rounded-xl px-3 py-3 outline-none" style={{ border: `1px solid ${theme.border}`, background: theme.panel, color: theme.text }} />
                </label>
              ))}
            </div>
          </div>
        </div>
      ) : null}

      {habitModalOpen ? (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 p-4 backdrop-blur-sm">
          <div className="w-full max-w-md rounded-[26px] p-5" style={{ border: `1px solid ${theme.border}`, background: theme.panel }}>
            <div className="flex items-center justify-between">
              <div><div className="text-xs uppercase tracking-[0.28em]" style={{ color: theme.accent }}>{editingHabitId ? 'Editar hábito' : 'Novo hábito'}</div><div className="mt-1 text-sm" style={{ color: theme.textDim }}>Preencha os dados do hábito.</div></div>
              <button onClick={() => { setHabitModalOpen(false); setEditingHabitId(null); }} className="rounded-xl px-2 py-1" style={{ border: `1px solid ${theme.border}`, color: theme.textSoft }}>×</button>
            </div>

            <div className="mt-5 space-y-4">
              <input value={taskForm.title} onChange={(e) => setTaskForm((prev) => ({ ...prev, title: e.target.value }))} placeholder="Nome do hábito" className="w-full rounded-xl px-3 py-3 outline-none" style={{ border: `1px solid ${theme.border}`, background: theme.panel2, color: theme.text }} />
              <div className="grid gap-3 md:grid-cols-2">
                <select value={taskForm.area} onChange={(e) => setTaskForm((prev) => ({ ...prev, area: e.target.value }))} className="rounded-xl px-3 py-3 outline-none" style={{ border: `1px solid ${theme.border}`, background: theme.panel2, color: theme.text }}>
                  <option>Físico</option>
                  <option>Mental</option>
                  <option>Financeiro</option>
                  <option>Disciplina</option>
                  <option>Estratégia</option>
                </select>
                <select value={taskForm.cadence} onChange={(e) => setTaskForm((prev) => ({ ...prev, cadence: e.target.value }))} className="rounded-xl px-3 py-3 outline-none" style={{ border: `1px solid ${theme.border}`, background: theme.panel2, color: theme.text }}>
                  <option>Diária</option>
                  <option>Semanal</option>
                  <option>Mensal</option>
                </select>
              </div>
              <input type="date" value={taskForm.dueDate} onChange={(e) => setTaskForm((prev) => ({ ...prev, dueDate: e.target.value }))} className="w-full rounded-xl px-3 py-3 outline-none" style={{ border: `1px solid ${theme.border}`, background: theme.panel2, color: theme.text }} />
            </div>

            <div className="mt-5 flex gap-3">
              <button onClick={() => { setHabitModalOpen(false); setEditingHabitId(null); }} className="flex-1 rounded-xl px-3 py-3" style={{ border: `1px solid ${theme.border}`, color: theme.textSoft }}>Cancelar</button>
              <button onClick={saveHabit} className="flex-1 rounded-xl px-3 py-3 font-semibold text-white" style={{ background: theme.accent }}>Salvar</button>
            </div>
          </div>
        </div>
      ) : null}

      {rewardModalOpen ? (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 p-4 backdrop-blur-sm">
          <div className="w-full max-w-md rounded-[26px] p-5" style={{ border: `1px solid ${theme.border}`, background: theme.panel }}>
            <div className="flex items-center justify-between">
              <div><div className="text-xs uppercase tracking-[0.28em]" style={{ color: theme.accent }}>{editingRewardId ? 'Editar recompensa' : 'Nova recompensa'}</div><div className="mt-1 text-sm" style={{ color: theme.textDim }}>Defina nome e custo em pontos.</div></div>
              <button onClick={() => { setRewardModalOpen(false); setEditingRewardId(null); }} className="rounded-xl px-2 py-1" style={{ border: `1px solid ${theme.border}`, color: theme.textSoft }}>×</button>
            </div>

            <div className="mt-5 space-y-4">
              <input value={rewardForm.title} onChange={(e) => setRewardForm((prev) => ({ ...prev, title: e.target.value }))} placeholder="Nome da recompensa" className="w-full rounded-xl px-3 py-3 outline-none" style={{ border: `1px solid ${theme.border}`, background: theme.panel2, color: theme.text }} />
              <input type="number" value={rewardForm.cost} onChange={(e) => setRewardForm((prev) => ({ ...prev, cost: e.target.value }))} placeholder="Custo em pontos" className="w-full rounded-xl px-3 py-3 outline-none" style={{ border: `1px solid ${theme.border}`, background: theme.panel2, color: theme.text }} />
            </div>

            <div className="mt-5 flex gap-3">
              <button onClick={() => { setRewardModalOpen(false); setEditingRewardId(null); }} className="flex-1 rounded-xl px-3 py-3" style={{ border: `1px solid ${theme.border}`, color: theme.textSoft }}>Cancelar</button>
              <button onClick={saveReward} className="flex-1 rounded-xl px-3 py-3 font-semibold text-white" style={{ background: theme.accent }}>Salvar</button>
            </div>
          </div>
        </div>
      ) : null}

      {trackingModalDay ? (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 p-4 backdrop-blur-sm">
          <div className="w-full max-w-md rounded-[26px] p-5" style={{ border: `1px solid ${theme.border}`, background: theme.panel }}>
            <div className="flex items-center justify-between">
              <div><div className="text-xs uppercase tracking-[0.28em]" style={{ color: theme.accent }}>Editar Dia {trackingModalDay.split('-')[2]}</div><div className="mt-1 text-sm" style={{ color: theme.textDim }}>Ajuste os valores de humor, sono e nota.</div></div>
              <button onClick={() => setTrackingModalDay(null)} className="rounded-xl px-2 py-1" style={{ border: `1px solid ${theme.border}`, color: theme.textSoft }}>×</button>
            </div>

            <div className="mt-5 space-y-4">
              <label className="block rounded-2xl p-4" style={{ border: `1px solid ${theme.border}`, background: theme.panel2 }}><div className="text-sm text-green-400">Humor {trackingForm.mood}</div><input type="range" min="0" max="10" step="1" value={trackingForm.mood} onChange={(e) => setTrackingForm((prev) => ({ ...prev, mood: Number(e.target.value) }))} className="mt-3 w-full accent-green-400" /></label>
              <label className="block rounded-2xl p-4" style={{ border: `1px solid ${theme.border}`, background: theme.panel2 }}><div className="text-sm text-blue-400">Sono (horas) {trackingForm.sleep}</div><input type="range" min="0" max="12" step="1" value={trackingForm.sleep} onChange={(e) => setTrackingForm((prev) => ({ ...prev, sleep: Number(e.target.value) }))} className="mt-3 w-full accent-blue-400" /></label>
              <label className="block rounded-2xl p-4" style={{ border: `1px solid ${theme.border}`, background: theme.panel2 }}><div className="text-sm text-amber-400">Nota do dia {trackingForm.dayScore}</div><input type="range" min="0" max="10" step="1" value={trackingForm.dayScore} onChange={(e) => setTrackingForm((prev) => ({ ...prev, dayScore: Number(e.target.value) }))} className="mt-3 w-full accent-amber-400" /></label>
            </div>

            <div className="mt-5 flex gap-3">
              <button onClick={() => setTrackingModalDay(null)} className="flex-1 rounded-xl px-3 py-3" style={{ border: `1px solid ${theme.border}`, color: theme.textSoft }}>Cancelar</button>
              <button onClick={saveTrackingDay} className="flex-1 rounded-xl px-3 py-3 font-semibold text-white" style={{ background: theme.accent }}>Salvar</button>
            </div>
          </div>
        </div>
      ) : null}
    </div>
  );
}
