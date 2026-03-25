import React, { useEffect, useMemo, useState } from 'react';

const STORAGE_KEY = 'gabriel_os_refined_v2';
const CITY_NAME = 'Divinópolis';
const CITY_LAT = -20.1389;
const CITY_LON = -44.8839;

const sidebarItems = [
  { key: 'overview', icon: '⌂', label: 'Início' },
  { key: 'habits', icon: '✓', label: 'Hábitos' },
  { key: 'finance', icon: '$', label: 'Financeiro' },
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
    <div
      className={`overflow-auto [scrollbar-width:thin] [scrollbar-color:rgba(239,68,68,0.55)_transparent] [&::-webkit-scrollbar]:h-2 [&::-webkit-scrollbar]:w-2 [&::-webkit-scrollbar-track]:bg-transparent [&::-webkit-scrollbar-thumb]:rounded-full [&::-webkit-scrollbar-thumb]:bg-red-500/45 ${className}`}
    >
      {children}
    </div>
  );
}

function Card({ title, subtitle, children, right }) {
  return (
    <section className="rounded-[24px] border border-white/10 bg-[#090909] p-4 shadow-[0_0_0_1px_rgba(255,255,255,0.02),0_20px_40px_rgba(0,0,0,0.35)]">
      <div className="flex items-start justify-between gap-3 flex-wrap">
        <div>
          <div className="text-[11px] uppercase tracking-[0.25em] text-red-400/70">{title}</div>
          {subtitle ? <div className="mt-1 text-sm text-white/45">{subtitle}</div> : null}
        </div>
        {right}
      </div>
      <div className="mt-4">{children}</div>
    </section>
  );
}

function MetricCard({ label, value, accent = 'text-white' }) {
  return (
    <div className="rounded-2xl border border-white/10 bg-[#050505] p-4">
      <div className="text-sm text-white/50">{label}</div>
      <div className={`mt-2 text-3xl font-semibold ${accent}`}>{value}</div>
    </div>
  );
}

function ProgressBar({ value }) {
  return (
    <div className="mt-2 h-2.5 w-full overflow-hidden rounded-full bg-white/10">
      <div
        className="h-full rounded-full bg-gradient-to-r from-amber-400 to-orange-500"
        style={{ width: `${clamp(value, 0, 100)}%` }}
      />
    </div>
  );
}

function DonutChart({ mood, sleep, score }) {
  const total = Math.max(mood + sleep + score, 1);
  const moodAngle = (mood / total) * 360;
  const sleepAngle = (sleep / total) * 360;
  const scoreAngle = 360 - moodAngle - sleepAngle;

  return (
    <div className="flex items-center justify-center">
      <div
        className="relative h-40 w-40 rounded-full"
        style={{
          background: `conic-gradient(#fbbf24 0deg ${moodAngle}deg, #4ade80 ${moodAngle}deg ${moodAngle + sleepAngle}deg, #60a5fa ${moodAngle + sleepAngle}deg ${moodAngle + sleepAngle + scoreAngle}deg)`,
        }}
      >
        <div className="absolute inset-[22%] rounded-full border border-white/10 bg-[#090909]" />
      </div>
    </div>
  );
}

function MultiLineChart({ labels, mood, sleep, score }) {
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
        <line key={y} x1="20" y1={y} x2="680" y2={y} stroke="rgba(255,255,255,0.08)" strokeWidth="1" />
      ))}

      {labels.map((label, i) => (
        <text
          key={`${label}-${i}`}
          x={20 + (labels.length === 1 ? 0 : (i / Math.max(1, labels.length - 1)) * 660)}
          y="220"
          textAnchor="middle"
          fontSize="11"
          fill="rgba(255,255,255,0.45)"
        >
          {label}
        </text>
      ))}

      <path d={sleepArea} fill="url(#sleepFill)" opacity="0.8" />
      <path d={smoothPath(mood, width, 210, padding)} fill="none" stroke="url(#moodLine)" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" />
      <path d={smoothPath(sleep, width, 210, padding)} fill="none" stroke="url(#sleepLine)" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" />
      <path d={smoothPath(score, width, 210, padding)} fill="none" stroke="url(#scoreLine)" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" />

      {mood.map((v, i) => {
        const x = 20 + (mood.length === 1 ? 0 : (i / Math.max(1, mood.length - 1)) * 660);
        const y = 20 + 170 - (clamp(v, 0, 100) / 100) * 170;
        return <circle key={`m-${i}`} cx={x} cy={y} r="3.5" fill="#4ade80" />;
      })}
      {sleep.map((v, i) => {
        const x = 20 + (sleep.length === 1 ? 0 : (i / Math.max(1, sleep.length - 1)) * 660);
        const y = 20 + 170 - (clamp(v, 0, 100) / 100) * 170;
        return <circle key={`s-${i}`} cx={x} cy={y} r="3.5" fill="#60a5fa" />;
      })}
      {score.map((v, i) => {
        const x = 20 + (score.length === 1 ? 0 : (i / Math.max(1, score.length - 1)) * 660);
        const y = 20 + 170 - (clamp(v, 0, 100) / 100) * 170;
        return <circle key={`d-${i}`} cx={x} cy={y} r="3.5" fill="#fbbf24" />;
      })}
    </svg>
  );
}

export default function PlannerSemanalInterativo() {
  const saved = readSaved();
  const now = new Date();

  const [activeSection, setActiveSection] = useState(saved.activeSection || 'overview');
  const [settingsOpen, setSettingsOpen] = useState(false);
  const [trackingModalDay, setTrackingModalDay] = useState(null);
  const [clockNow, setClockNow] = useState(new Date());
  const [weatherInfo, setWeatherInfo] = useState(saved.weatherInfo || { temp: null, loading: true });
  const [monthBase, setMonthBase] = useState(saved.monthBase ? new Date(saved.monthBase) : now);
  const [selectedDate, setSelectedDate] = useState(saved.selectedDate ? new Date(saved.selectedDate) : now);

  const [uiSettings, setUiSettings] = useState(
    saved.uiSettings || {
      userName: 'Gabriel',
      pointsByArea: { Físico: 60, Mental: 50, Financeiro: 55, Disciplina: 45, Estratégia: 70 },
      penaltyNoDone: 20,
      pointsAddTask: 10,
      pointsAddGoal: 20,
      pointsGoalComplete: 250,
    }
  );

  const [points, setPoints] = useState(saved.points || 0);
  const [pointsLog, setPointsLog] = useState(saved.pointsLog || []);
  const [challenge, setChallenge] = useState(saved.challenge || { name: 'A Forja', totalDays: 30, currentDay: 30, remaining: 0, progress: 43 });
  const [notes, setNotes] = useState(saved.notes || []);
  const [noteForm, setNoteForm] = useState(saved.noteForm || { title: '', content: '' });
  const [tasks, setTasks] = useState(
    saved.tasks || [
      { id: 1, title: 'beber 4l de água', area: 'Físico', cadence: 'Diária', dueDate: toISODate(now) },
      { id: 2, title: 'ler 10 páginas', area: 'Mental', cadence: 'Diária', dueDate: toISODate(now) },
      { id: 3, title: 'trabalhar 3h focado', area: 'Disciplina', cadence: 'Diária', dueDate: toISODate(now) },
      { id: 4, title: 'dieta 100%', area: 'Físico', cadence: 'Diária', dueDate: toISODate(now) },
      { id: 5, title: 'dormi antes das 00h', area: 'Disciplina', cadence: 'Diária', dueDate: toISODate(now) },
    ]
  );
  const [habitEntries, setHabitEntries] = useState(saved.habitEntries || {});
  const [dailyTracking, setDailyTracking] = useState(saved.dailyTracking || {});
  const [trackingForm, setTrackingForm] = useState({ mood: 5, sleep: 8, dayScore: 5 });
  const [taskForm, setTaskForm] = useState(saved.taskForm || { title: '', area: 'Físico', cadence: 'Diária', dueDate: toISODate(now) });
  const [goals, setGoals] = useState(
    saved.goals || [
      { id: 1, text: 'Shape definido 86kg', targetDate: `${now.getFullYear()}-12-20`, scope: 'ano', status: 'pendente' },
      { id: 2, text: 'Aumentar renda mensal', targetDate: `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, '0')}-28`, scope: 'mes', status: 'pendente' },
    ]
  );
  const [goalForm, setGoalForm] = useState(saved.goalForm || { text: '', targetDate: `${now.getFullYear()}-12-31`, scope: 'mes' });
  const [balance, setBalance] = useState(saved.balance || 0);
  const [transactions, setTransactions] = useState(saved.transactions || []);
  const [transactionLabel, setTransactionLabel] = useState('');
  const [valueInput, setValueInput] = useState('');
  const [transactionType, setTransactionType] = useState(saved.transactionType || 'entrada');
  const [transactionCategory, setTransactionCategory] = useState(saved.transactionCategory || 'Geral');
  const [transactionDate, setTransactionDate] = useState(saved.transactionDate || toISODate(now));
  const [monthlyBudget, setMonthlyBudget] = useState(saved.monthlyBudget || 3000);
  const [savingsGoal, setSavingsGoal] = useState(saved.savingsGoal || 10000);
  const [rewards, setRewards] = useState(
    saved.rewards || [
      { id: 1, title: 'Assistir série', cost: 1000 },
      { id: 2, title: 'Jogar', cost: 1200 },
      { id: 3, title: 'Dar rolê no fim de semana', cost: 1800 },
    ]
  );
  const [rewardForm, setRewardForm] = useState(saved.rewardForm || { title: '', cost: '1000' });

  useEffect(() => {
    localStorage.setItem(
      STORAGE_KEY,
      JSON.stringify({
        activeSection,
        weatherInfo,
        monthBase: monthBase.toISOString(),
        selectedDate: selectedDate.toISOString(),
        uiSettings,
        points,
        pointsLog,
        challenge,
        tasks,
        habitEntries,
        dailyTracking,
        taskForm,
        goals,
        goalForm,
        balance,
        transactions,
        rewards,
        rewardForm,
        transactionType,
        transactionCategory,
        transactionDate,
        monthlyBudget,
        savingsGoal,
      })
    );
  }, [activeSection, weatherInfo, monthBase, selectedDate, uiSettings, points, pointsLog, challenge, tasks, habitEntries, dailyTracking, taskForm, goals, goalForm, balance, transactions, rewards, rewardForm]);

  useEffect(() => {
    const timer = setInterval(() => setClockNow(new Date()), 30000);
    return () => clearInterval(timer);
  }, []);

  useEffect(() => {
    let cancelled = false;
    const run = async () => {
      try {
        const res = await fetch(`https://api.open-meteo.com/v1/forecast?latitude=${CITY_LAT}&longitude=${CITY_LON}&current=temperature_2m&timezone=America%2FSao_Paulo`);
        const data = await res.json();
        if (!cancelled) setWeatherInfo({ temp: data?.current?.temperature_2m ?? null, loading: false });
      } catch {
        if (!cancelled) setWeatherInfo({ temp: null, loading: false });
      }
    };
    run();
    return () => {
      cancelled = true;
    };
  }, []);

  const days = useMemo(() => monthDates(monthBase), [monthBase]);
  const dayNumbers = days.map((d) => d.getDate());
  const selectedKey = toISODate(selectedDate);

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

  const linePath = smoothPath(chartValues, 700, 190, 18, 100);
  const areaPath = `${linePath} L 682 168 L 18 168 Z`;

  const trackingEntries = useMemo(() => Object.entries(dailyTracking).sort((a, b) => a[0].localeCompare(b[0])).slice(-14), [dailyTracking]);

  const trackingAverage = useMemo(() => {
    if (!trackingEntries.length) return { mood: 0, sleep: 0, dayScore: 0, count: 0 };
    const sum = trackingEntries.reduce(
      (acc, [, v]) => ({
        mood: acc.mood + Number(v.mood || 0),
        sleep: acc.sleep + Number(v.sleep || 0),
        dayScore: acc.dayScore + Number(v.dayScore || 0),
      }),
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

  const addTask = () => {
    if (!taskForm.title.trim()) return;
    setTasks((prev) => [...prev, { id: Date.now(), ...taskForm }]);
    setTaskForm((prev) => ({ ...prev, title: '' }));
    awardPoints(uiSettings.pointsAddTask || 0, 'Adicionou hábito', taskForm.area);
  };

  const addGoal = () => {
    if (!goalForm.text.trim()) return;
    setGoals((prev) => [...prev, { id: Date.now(), ...goalForm, status: 'pendente' }]);
    setGoalForm((prev) => ({ ...prev, text: '' }));
    awardPoints(uiSettings.pointsAddGoal || 0, 'Adicionou meta', goalForm.scope);
  };

  const toggleGoal = (id, nextStatus) => {
    setGoals((prev) =>
      prev.map((goal) => {
        if (goal.id !== id) return goal;
        if (goal.status !== 'concluida' && nextStatus === 'concluida') {
          awardPoints(uiSettings.pointsGoalComplete || 0, `Concluiu meta: ${goal.text}`, goal.scope);
        }
        return { ...goal, status: nextStatus };
      })
    );
  };

  const addTransaction = (typeOverride) => {
    const value = Number(valueInput);
    if (!value) return;
    const type = typeOverride || transactionType;
    const signed = type === 'entrada' ? value : -value;
    setTransactions((prev) => [
      {
        id: Date.now(),
        label: transactionLabel || type,
        value: signed,
        type,
        category: transactionCategory,
        date: transactionDate,
      },
      ...prev,
    ]);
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

  const addReward = () => {
    const cost = Number(rewardForm.cost);
    if (!rewardForm.title.trim() || !cost) return;
    setRewards((prev) => [...prev, { id: Date.now(), title: rewardForm.title.trim(), cost }]);
    setRewardForm({ title: '', cost: '1000' });
  };

  const redeemReward = (reward) => {
    if (points < reward.cost) return;
    awardPoints(-reward.cost, `Resgatou: ${reward.title}`, 'Recompensas');
  };

  const addNote = () => {
    if (!noteForm.title.trim() && !noteForm.content.trim()) return;
    setNotes((prev) => [{ id: Date.now(), title: noteForm.title.trim() || 'Sem título', content: noteForm.content.trim(), createdAt: new Date().toISOString() }, ...prev]);
    setNoteForm({ title: '', content: '' });
  };

  const removeNote = (id) => {
    setNotes((prev) => prev.filter((note) => note.id !== id));
  };

  const completeChallenge = () => {
    setChallenge((prev) => ({ ...prev, currentDay: prev.totalDays, remaining: 0, progress: 100 }));
    awardPoints(500, `Concluiu desafio: ${challenge.name}`, 'Desafio');
  };

  const resetChallenge = () => {
    setChallenge((prev) => ({ ...prev, currentDay: 0, remaining: prev.totalDays, progress: 0 }));
  };

  const updateChallengeField = (field, value) => {
    setChallenge((prev) => {
      const next = { ...prev, [field]: value };
      const total = Number(next.totalDays) || 1;
      const current = clamp(Number(next.currentDay) || 0, 0, total);
      next.currentDay = current;
      next.remaining = Math.max(0, total - current);
      next.progress = Math.round((current / total) * 100);
      return next;
    });
  };

  const completedItems = pointsLog.filter((item) => item.amount > 0).slice(0, 20);
  const weatherText = weatherInfo.loading ? 'carregando clima...' : weatherInfo.temp == null ? 'clima indisponível' : `${Math.round(weatherInfo.temp)}°C em ${CITY_NAME}`;
  const headerGreeting = `Olá ${uiSettings.userName}, hoje é ${clockNow.toLocaleDateString('pt-BR', { weekday: 'long', day: 'numeric', month: 'long' })}, são ${clockNow.toLocaleTimeString('pt-BR', { hour: '2-digit', minute: '2-digit' })} e em ${CITY_NAME} está fazendo ${weatherInfo.temp == null ? '--' : Math.round(weatherInfo.temp)}°C.`;

  const renderOverview = () => (
    <div className="space-y-6">
      <Card title={challenge.name} subtitle={`Desafio de ${challenge.totalDays} dias`}>
        <div className="rounded-[22px] border border-red-500/18 bg-[linear-gradient(180deg,rgba(120,20,30,0.42),rgba(30,10,10,0.25))] p-4">
          <div className="grid gap-4 md:grid-cols-[1fr_auto_auto] items-center">
            <div>
              <div className="text-sm text-white/80">Progresso Geral</div>
              <div className="mt-3 h-3 overflow-hidden rounded-full bg-white/10">
                <div className="h-full rounded-full bg-gradient-to-r from-red-500 to-orange-500" style={{ width: `${challenge.progress}%` }} />
              </div>
              <div className="mt-2 text-sm text-white/60">Bom trabalho! O desafio está em andamento.</div>
            </div>
            <div className="grid gap-2 text-center">
              <div className="rounded-xl bg-red-500 px-4 py-3">
                <div className="text-[10px] uppercase tracking-[0.2em] text-white/70">Dias atuais</div>
                <div className="mt-1 text-2xl font-semibold">{challenge.currentDay}</div>
              </div>
            </div>
            <div className="grid gap-2 text-center">
              <div className="rounded-xl bg-red-500 px-4 py-3">
                <div className="text-[10px] uppercase tracking-[0.2em] text-white/70">Dias restantes</div>
                <div className="mt-1 text-2xl font-semibold">{challenge.remaining}</div>
              </div>
            </div>
          </div>
          <div className="mt-4 grid gap-3 md:grid-cols-2">
            <button onClick={completeChallenge} className="rounded-xl bg-red-500 px-4 py-3 font-semibold">Concluir Desafio</button>
            <button onClick={resetChallenge} className="rounded-xl border border-white/10 bg-black/20 px-4 py-3">Resetar Desafio</button>
          </div>
        </div>
      </Card>

      <Card title="Hábitos" subtitle="Resumo dos hábitos na tela inicial">
        <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
          {habitProgressCards.slice(0, 6).map((habit) => (
            <button key={habit.id} onClick={() => setActiveSection('habits')} className="rounded-2xl border border-white/10 bg-[#050505] p-4 text-left hover:border-red-500/25">
              <div className="flex items-center justify-between gap-3">
                <div className="truncate text-base">{habit.title}</div>
                <div className="text-sm text-white/60">{habit.pct}%</div>
              </div>
              <ProgressBar value={habit.pct} />
            </button>
          ))}
        </div>
      </Card>

      <Card title="Rastreamento de humor" subtitle="Também visível na aba início">
        <div className="rounded-[22px] border border-white/8 bg-[#050505] p-4">
          <MultiLineChart {...trackingSeries} />
        </div>
        <div className="mt-4 grid gap-4 md:grid-cols-4">
          <MetricCard label="Humor médio" value={`${trackingAverage.mood || 0}/10`} />
          <MetricCard label="Sono médio" value={`${trackingAverage.sleep || 0}h`} />
          <MetricCard label="Nota média" value={`${trackingAverage.dayScore || 0}/10`} />
          <MetricCard label="Dias registrados" value={trackingAverage.count} />
        </div>
      </Card>
    </div>
  );

  const renderHabits = () => (
    <div className="space-y-6">
      <Card title="Progresso geral dos hábitos" subtitle="Curva quase idêntica ao estilo da referência">
        <div className="rounded-[22px] border border-white/8 bg-[#050505] p-4">
          <svg viewBox="0 0 700 190" className="h-44 w-full">
            <defs>
              <linearGradient id="topLine" x1="0" x2="1" y1="0" y2="0">
                <stop offset="0%" stopColor="#ff5f87" />
                <stop offset="100%" stopColor="#ff4d6d" />
              </linearGradient>
              <linearGradient id="topFill" x1="0" x2="0" y1="0" y2="1">
                <stop offset="0%" stopColor="rgba(255,80,120,0.35)" />
                <stop offset="100%" stopColor="rgba(255,80,120,0)" />
              </linearGradient>
            </defs>
            {[28, 58, 88, 118, 148].map((y) => (
              <line key={y} x1="18" y1={y} x2="682" y2={y} stroke="rgba(255,255,255,0.08)" strokeWidth="1" />
            ))}
            {dayNumbers.map((label, i) => (
              <text key={label} x={18 + (dayNumbers.length === 1 ? 0 : (i / Math.max(1, dayNumbers.length - 1)) * 664)} y="180" textAnchor="middle" fontSize="10" fill="rgba(255,255,255,0.45)">{label}</text>
            ))}
            <path d={areaPath} fill="url(#topFill)" />
            <path d={linePath} fill="none" stroke="url(#topLine)" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </div>
      </Card>

      <Card title="Grade de hábitos" subtitle="Tudo clicável, quase no mesmo layout da referência" right={<button onClick={addTask} className="rounded-xl bg-red-500 px-3 py-2 text-sm font-semibold">+ Adicionar Hábito</button>}>
        <div className="grid gap-5 xl:grid-cols-[0.38fr_0.62fr]">
          <div className="space-y-3">
            {habitProgressCards.map((habit) => (
              <div key={habit.id} className="rounded-2xl border border-white/10 bg-[#050505] p-4">
                <div className="flex items-center justify-between gap-3">
                  <div className="text-base">- {habit.title}</div>
                  <div className="text-sm text-white/60">{habit.pct}%</div>
                </div>
                <ProgressBar value={habit.pct} />
              </div>
            ))}
          </div>

          <ScrollArea className="rounded-[22px] border border-white/8 bg-[#050505] p-4">
            <div className="min-w-[760px]">
              <div className="grid" style={{ gridTemplateColumns: `170px repeat(${dayNumbers.length}, minmax(24px, 1fr))` }}>
                <div className="pb-3 text-sm font-semibold text-white/80">Hábito</div>
                {dayNumbers.map((day) => (
                  <div key={day} className="pb-3 text-center text-sm text-white/75">{day}</div>
                ))}
                {tasks.map((task) => (
                  <React.Fragment key={task.id}>
                    <div className="flex items-center border-t border-white/8 py-3 pr-4 text-sm text-white/90">&nbsp;</div>
                    {days.map((date) => {
                      const key = toISODate(date);
                      const applicable = applies(task, key);
                      const entry = habitEntries[`${task.id}__${key}`] || 'pendente';
                      const style = !applicable
                        ? 'opacity-20 border-white/10 bg-transparent'
                        : entry === 'concluida'
                        ? 'bg-red-500 border-red-300 text-white shadow-[0_0_14px_rgba(255,80,120,0.35)]'
                        : entry === 'nao_feita'
                        ? 'bg-transparent border-red-400 text-red-300'
                        : 'bg-transparent border-red-400/60 text-red-300';
                      return (
                        <div key={`${task.id}-${key}`} className="flex justify-center border-t border-white/8 py-3">
                          <button onClick={() => applicable && toggleHabit(task, key)} className={`flex h-5 w-5 items-center justify-center rounded-md border text-[10px] transition ${style}`}>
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

      <div className="grid gap-6 lg:grid-cols-[0.34fr_0.66fr]">
        <Card title="Média do rastreamento">
          <DonutChart mood={trackingAverage.mood || 1} sleep={trackingAverage.sleep || 1} score={trackingAverage.dayScore || 1} />
          <div className="mt-4 flex justify-center gap-4 text-sm text-white/65">
            <span className="text-amber-300">Dia</span>
            <span className="text-green-400">Humor</span>
            <span className="text-blue-400">Sono</span>
          </div>
        </Card>

        <Card title="Rastreamento Diário (clique para editar)">
          <div className="rounded-[22px] border border-white/8 bg-[#050505] p-4">
            <MultiLineChart {...trackingSeries} />
          </div>
          <div className="mt-4 grid gap-3 md:grid-cols-3">
            {days.slice(0, 9).map((date) => {
              const key = toISODate(date);
              const entry = dailyTracking[key];
              return (
                <button key={key} onClick={() => openTrackingModal(key)} className="rounded-2xl border border-white/10 bg-[#050505] p-4 text-left hover:border-red-500/25">
                  <div className="text-sm text-white/55">Dia {date.getDate()}</div>
                  <div className="mt-2 text-sm">{entry ? `Humor ${entry.mood} • Sono ${entry.sleep}h • Nota ${entry.dayScore}` : 'Clique para editar'}</div>
                </button>
              );
            })}
          </div>
        </Card>
      </div>
    </div>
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
    const balanceHistory = monthDates(monthBase).map((d) => {
      const key = toISODate(d);
      return transactions.filter((t) => (t.date || '') <= key).reduce((s, t) => s + t.value, 0);
    });
    return {
      income,
      expenses,
      invested: Math.max(0, balance),
      budgetUsed: monthlyBudget ? Math.round((expenses / monthlyBudget) * 100) : 0,
      savingsProgress: savingsGoal ? Math.round((Math.max(0, balance) / savingsGoal) * 100) : 0,
      categoryEntries,
      balanceHistory,
      monthTx,
    };
  }, [transactions, monthBase, monthlyBudget, savingsGoal, balance]);

  const renderFinance = () => (
    <div className="space-y-6">
      <Card title="Central Financeira" subtitle="Controle completo de saldo, entradas, saídas e metas financeiras." right={<div className="rounded-xl bg-emerald-500/15 px-3 py-2 text-sm text-emerald-300">{formatCurrency(balance)}</div>}>
        <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
          <MetricCard label="Saldo atual" value={formatCurrency(balance)} accent="text-emerald-400" />
          <MetricCard label="Entradas do mês" value={formatCurrency(financeStats.income)} accent="text-green-400" />
          <MetricCard label="Saídas do mês" value={formatCurrency(financeStats.expenses)} accent="text-red-400" />
          <MetricCard label="Orçamento usado" value={`${financeStats.budgetUsed}%`} accent={financeStats.budgetUsed > 100 ? 'text-red-400' : 'text-amber-300'} />
        </div>
      </Card>

      <div className="grid gap-6 xl:grid-cols-[0.42fr_0.58fr]">
        <Card title="Adicionar transação" subtitle="Tudo editável e organizado por tipo, categoria e data.">
          <div className="grid gap-3">
            <input value={transactionLabel} onChange={(e) => setTransactionLabel(e.target.value)} placeholder="Descrição da transação" className="w-full rounded-xl border border-white/10 bg-white/[0.03] px-3 py-3 outline-none" />
            <div className="grid gap-3 md:grid-cols-2">
              <select value={transactionType} onChange={(e) => setTransactionType(e.target.value)} className="rounded-xl border border-white/10 bg-white/[0.03] px-3 py-3 outline-none">
                <option value="entrada">Entrada</option>
                <option value="saida">Saída</option>
              </select>
              <select value={transactionCategory} onChange={(e) => setTransactionCategory(e.target.value)} className="rounded-xl border border-white/10 bg-white/[0.03] px-3 py-3 outline-none">
                <option>Geral</option>
                <option>Alimentação</option>
                <option>Transporte</option>
                <option>Lazer</option>
                <option>Investimento</option>
                <option>Trabalho</option>
                <option>Saúde</option>
                <option>Estudos</option>
              </select>
            </div>
            <div className="grid gap-3 md:grid-cols-2">
              <input value={valueInput} onChange={(e) => setValueInput(e.target.value)} placeholder="Valor" className="rounded-xl border border-white/10 bg-white/[0.03] px-3 py-3 outline-none" />
              <input type="date" value={transactionDate} onChange={(e) => setTransactionDate(e.target.value)} className="rounded-xl border border-white/10 bg-white/[0.03] px-3 py-3 outline-none" />
            </div>
            <div className="grid gap-3 md:grid-cols-2">
              <button onClick={() => addTransaction('entrada')} className="rounded-xl bg-green-500 px-4 py-3 font-semibold text-black">Adicionar entrada</button>
              <button onClick={() => addTransaction('saida')} className="rounded-xl bg-red-500 px-4 py-3 font-semibold">Adicionar saída</button>
            </div>
          </div>
        </Card>

        <Card title="Planejamento financeiro" subtitle="Meta de economia e orçamento mensal.">
          <div className="grid gap-4 md:grid-cols-2">
            <label className="rounded-2xl border border-white/10 bg-[#050505] p-4">
              <div className="text-sm text-white/55">Orçamento do mês</div>
              <input type="number" value={monthlyBudget} onChange={(e) => setMonthlyBudget(Number(e.target.value || 0))} className="mt-2 w-full rounded-xl border border-white/10 bg-white/[0.03] px-3 py-3 outline-none" />
              <ProgressBar value={financeStats.budgetUsed} />
            </label>
            <label className="rounded-2xl border border-white/10 bg-[#050505] p-4">
              <div className="text-sm text-white/55">Meta de reserva</div>
              <input type="number" value={savingsGoal} onChange={(e) => setSavingsGoal(Number(e.target.value || 0))} className="mt-2 w-full rounded-xl border border-white/10 bg-white/[0.03] px-3 py-3 outline-none" />
              <ProgressBar value={financeStats.savingsProgress} />
            </label>
          </div>
          <div className="mt-4 grid gap-4 md:grid-cols-2">
            <MetricCard label="Meta alcançada" value={`${financeStats.savingsProgress}%`} accent="text-sky-400" />
            <MetricCard label="Reserva atual" value={formatCurrency(Math.max(0, balance))} accent="text-emerald-400" />
          </div>
        </Card>
      </div>

      <div className="grid gap-6 xl:grid-cols-[0.62fr_0.38fr]">
        <Card title="Fluxo do saldo" subtitle="Linha suave acompanhando a evolução do saldo no mês.">
          <div className="rounded-[22px] border border-white/8 bg-[#050505] p-4">
            <svg viewBox="0 0 700 210" className="h-52 w-full">
              <defs>
                <linearGradient id="financeLine" x1="0" x2="1" y1="0" y2="0">
                  <stop offset="0%" stopColor="#60a5fa" />
                  <stop offset="100%" stopColor="#34d399" />
                </linearGradient>
                <linearGradient id="financeFill" x1="0" x2="0" y1="0" y2="1">
                  <stop offset="0%" stopColor="rgba(96,165,250,0.25)" />
                  <stop offset="100%" stopColor="rgba(96,165,250,0)" />
                </linearGradient>
              </defs>
              {[36, 72, 108, 144, 180].map((y) => <line key={y} x1="18" y1={y} x2="682" y2={y} stroke="rgba(255,255,255,0.08)" strokeWidth="1" />)}
              {dayNumbers.map((label, i) => <text key={label} x={18 + (dayNumbers.length === 1 ? 0 : (i / Math.max(1, dayNumbers.length - 1)) * 664)} y="198" textAnchor="middle" fontSize="10" fill="rgba(255,255,255,0.45)">{label}</text>)}
              <path d={`${smoothPath(financeStats.balanceHistory.map((v) => Math.max(0, v)), 700, 190, 18, Math.max(...financeStats.balanceHistory, 1))} L 682 178 L 18 178 Z`} fill="url(#financeFill)" />
              <path d={smoothPath(financeStats.balanceHistory.map((v) => Math.max(0, v)), 700, 190, 18, Math.max(...financeStats.balanceHistory, 1))} fill="none" stroke="url(#financeLine)" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </div>
        </Card>

        <Card title="Maiores gastos" subtitle="Categorias que mais estão puxando sua grana.">
          <div className="space-y-3">
            {financeStats.categoryEntries.length === 0 ? <div className="rounded-2xl border border-dashed border-white/10 p-4 text-white/45">Nenhuma saída categorizada ainda.</div> : null}
            {financeStats.categoryEntries.map(([category, total]) => {
              const pct = financeStats.expenses ? Math.round((total / financeStats.expenses) * 100) : 0;
              return (
                <div key={category} className="rounded-2xl border border-white/8 bg-[#050505] p-4">
                  <div className="flex items-center justify-between gap-3">
                    <div>{category}</div>
                    <div className="text-red-400">{formatCurrency(total)}</div>
                  </div>
                  <ProgressBar value={pct} />
                </div>
              );
            })}
          </div>
        </Card>
      </div>

      <Card title="Histórico de transações" subtitle="Lista completa com remoção individual.">
        <div className="space-y-3">
          {transactions.length === 0 ? <div className="rounded-2xl border border-dashed border-white/10 p-4 text-white/45">Nenhuma transação cadastrada ainda.</div> : null}
          {transactions.map((tx) => (
            <div key={tx.id} className="flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-white/8 bg-[#050505] p-4">
              <div>
                <div className="text-base">{tx.label}</div>
                <div className="mt-1 text-sm text-white/45">{tx.category || 'Geral'} • {tx.date || '--'}</div>
              </div>
              <div className="flex items-center gap-3">
                <div className={`text-base font-semibold ${tx.value >= 0 ? 'text-green-400' : 'text-red-400'}`}>{formatCurrency(tx.value)}</div>
                <button onClick={() => removeTransaction(tx.id)} className="rounded-lg border border-white/10 px-3 py-2 text-sm">Excluir</button>
              </div>
            </div>
          ))}
        </div>
      </Card>
    </div>
  );

  const renderNotes = () => (
    <div className="space-y-6">
      <Card title="Notas" subtitle="Adicione e remova notas rápidas.">
        <div className="grid gap-3">
          <input value={noteForm.title} onChange={(e) => setNoteForm((prev) => ({ ...prev, title: e.target.value }))} placeholder="Título da nota" className="w-full rounded-xl border border-white/10 bg-white/[0.03] px-3 py-3 outline-none" />
          <textarea value={noteForm.content} onChange={(e) => setNoteForm((prev) => ({ ...prev, content: e.target.value }))} placeholder="Escreva sua nota" rows={5} className="w-full rounded-xl border border-white/10 bg-white/[0.03] px-3 py-3 outline-none" />
          <button onClick={addNote} className="rounded-xl bg-red-500 px-4 py-3 font-semibold">Adicionar nota</button>
        </div>
      </Card>
      <Card title="Suas notas">
        <div className="space-y-3">
          {notes.length === 0 ? <div className="rounded-2xl border border-dashed border-white/10 p-4 text-white/45">Nenhuma nota adicionada ainda.</div> : null}
          {notes.map((note) => (
            <div key={note.id} className="rounded-2xl border border-white/8 bg-[#050505] p-4">
              <div className="flex items-start justify-between gap-3">
                <div>
                  <div className="text-base font-semibold">{note.title}</div>
                  <div className="mt-2 whitespace-pre-wrap text-sm text-white/70">{note.content}</div>
                </div>
                <button onClick={() => removeNote(note.id)} className="rounded-lg border border-white/10 px-3 py-2 text-sm">Excluir</button>
              </div>
            </div>
          ))}
        </div>
      </Card>
    </div>
  );

  const renderDone = () => (
    <Card title="Concluídos">
      <div className="space-y-3">
        {completedItems.length === 0 ? <div className="rounded-2xl border border-dashed border-white/10 p-4 text-white/45">Nada concluído ainda.</div> : null}
        {completedItems.map((item) => (
          <div key={item.id} className="flex items-center justify-between rounded-2xl border border-white/8 bg-[#050505] p-4">
            <div>
              <div>{item.reason}</div>
              <div className="mt-1 text-sm text-white/45">{item.area}</div>
            </div>
            <div className="text-green-400">+{item.amount} pts</div>
          </div>
        ))}
      </div>
    </Card>
  );

  const renderStats = () => (
    <div className="space-y-6">
      <Card title="Resumo geral">
        <div className="grid gap-4 md:grid-cols-4">
          <MetricCard label="Progresso geral" value={`${progressGeneral}%`} />
          <MetricCard label="Pontos" value={points} />
          <MetricCard label="Saldo" value={formatCurrency(balance)} accent="text-green-400" />
          <MetricCard label="Hábitos" value={tasks.length} />
        </div>
      </Card>
      <Card title="Médias de rastreamento">
        <div className="grid gap-4 md:grid-cols-4">
          <MetricCard label="Humor médio" value={`${trackingAverage.mood}/10`} />
          <MetricCard label="Sono médio" value={`${trackingAverage.sleep}h`} />
          <MetricCard label="Nota média" value={`${trackingAverage.dayScore}/10`} />
          <MetricCard label="Dias registrados" value={trackingAverage.count} />
        </div>
      </Card>
      <Card title="Configuração do desafio" subtitle="Edite o nome e a duração do desafio.">
        <div className="grid gap-4 md:grid-cols-3">
          <label className="rounded-2xl border border-white/10 bg-[#050505] p-4">
            <div className="text-sm text-white/55">Nome do desafio</div>
            <input value={challenge.name} onChange={(e) => updateChallengeField('name', e.target.value)} className="mt-2 w-full rounded-xl border border-white/10 bg-white/[0.03] px-3 py-3 outline-none" />
          </label>
          <label className="rounded-2xl border border-white/10 bg-[#050505] p-4">
            <div className="text-sm text-white/55">Total de dias</div>
            <input type="number" min="1" value={challenge.totalDays} onChange={(e) => updateChallengeField('totalDays', Number(e.target.value || 1))} className="mt-2 w-full rounded-xl border border-white/10 bg-white/[0.03] px-3 py-3 outline-none" />
          </label>
          <label className="rounded-2xl border border-white/10 bg-[#050505] p-4">
            <div className="text-sm text-white/55">Dia atual</div>
            <input type="number" min="0" value={challenge.currentDay} onChange={(e) => updateChallengeField('currentDay', Number(e.target.value || 0))} className="mt-2 w-full rounded-xl border border-white/10 bg-white/[0.03] px-3 py-3 outline-none" />
          </label>
        </div>
      </Card>
    </div>
  );

  return (
    <div className="min-h-screen bg-[#020202] font-mono text-white">
      <div className="flex min-h-screen bg-[radial-gradient(circle_at_top,rgba(255,0,70,0.08),transparent_28%),linear-gradient(to_bottom,#030303,#080808)]">
        <aside className="hidden w-56 flex-col justify-between border-r border-white/6 bg-[#050505] p-4 md:flex">
          <div>
            <div className="mb-6 px-2">
              <div className="text-xs tracking-[0.32em] text-red-400/70">A FORJA</div>
              <div className="mt-2 text-xl font-semibold">Painel</div>
            </div>
            <div className="space-y-2">
              {sidebarItems.map((item) => {
                const active = activeSection === item.key || (item.key === 'settings' && settingsOpen);
                return (
                  <button
                    key={item.key}
                    onClick={() => (item.key === 'settings' ? setSettingsOpen(true) : setActiveSection(item.key))}
                    className={`flex w-full items-center gap-3 rounded-2xl border px-4 py-3 text-left transition ${active ? 'border-red-500/60 bg-red-500/14 text-white' : 'border-white/8 bg-white/[0.02] text-white/70 hover:border-red-500/20'}`}
                  >
                    <span className="flex h-9 w-9 items-center justify-center rounded-xl border border-white/8 bg-black/40">{item.icon}</span>
                    <span className="text-sm">{item.label}</span>
                  </button>
                );
              })}
            </div>
          </div>
          <div className="rounded-2xl border border-white/8 bg-white/[0.02] p-4">
            <div className="text-xs uppercase tracking-[0.24em] text-red-400/70">Pontos</div>
            <div className="mt-2 text-2xl font-semibold">{points}</div>
            <div className="mt-1 text-sm text-white/45">Use na aba de recompensas.</div>
          </div>
        </aside>

        <main className="flex-1 p-4 md:p-6">
          <div className="mx-auto max-w-7xl space-y-6">
            <header className="rounded-[26px] border border-white/8 bg-[#080808] px-5 py-4">
              <div className="flex flex-wrap items-center justify-between gap-4">
                <div>
                  <div className="text-xs uppercase tracking-[0.3em] text-red-400/70">
                    {activeSection === 'overview' ? 'Início' : sidebarItems.find((s) => s.key === activeSection)?.label || 'Painel'}
                  </div>
                  <div className="mt-1 text-2xl font-semibold">{uiSettings.userName}</div>
                  <div className="mt-1 text-sm text-white/45">{headerGreeting}</div>
                </div>
                <div className="flex flex-wrap gap-3">
                  <div className="rounded-2xl border border-white/8 bg-white/[0.03] px-3 py-2 text-sm">{points} pts</div>
                  <div className="rounded-2xl border border-white/8 bg-white/[0.03] px-3 py-2 text-sm">{formatCurrency(balance)}</div>
                  <div className="rounded-2xl border border-white/8 bg-white/[0.03] px-3 py-2 text-sm">{weatherText}</div>
                </div>
              </div>
            </header>

            {activeSection === 'overview' ? renderOverview() : null}
            {activeSection === 'habits' ? renderHabits() : null}
            {activeSection === 'finance' ? renderFinance() : null}
            {activeSection === 'notes' ? renderNotes() : null}
            {activeSection === 'done' ? renderDone() : null}
            {activeSection === 'stats' ? renderStats() : null}
          </div>
        </main>
      </div>

      {settingsOpen ? (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 p-4 backdrop-blur-sm">
          <div className="w-full max-w-3xl rounded-[28px] border border-white/10 bg-[#0a0a0a] p-5">
            <div className="flex items-center justify-between">
              <div>
                <div className="text-xs uppercase tracking-[0.3em] text-red-400/70">Ajustes</div>
                <div className="mt-1 text-2xl font-semibold">Configurações</div>
              </div>
              <button onClick={() => setSettingsOpen(false)} className="rounded-xl border border-white/10 px-3 py-2">Fechar</button>
            </div>

            <div className="mt-5 grid gap-4 md:grid-cols-2 xl:grid-cols-3">
              <label className="rounded-2xl border border-white/10 bg-[#050505] p-4">
                <div className="text-sm text-white/55">Nome exibido</div>
                <input value={uiSettings.userName} onChange={(e) => setUiSettings((prev) => ({ ...prev, userName: e.target.value }))} className="mt-2 w-full rounded-xl border border-white/10 bg-white/[0.03] px-3 py-3 outline-none" />
              </label>

              {Object.entries(uiSettings.pointsByArea).map(([area, value]) => (
                <label key={area} className="rounded-2xl border border-white/10 bg-[#050505] p-4">
                  <div className="text-sm text-white/55">{area}</div>
                  <input
                    type="number"
                    value={value}
                    onChange={(e) => setUiSettings((prev) => ({ ...prev, pointsByArea: { ...prev.pointsByArea, [area]: Number(e.target.value || 0) } }))}
                    className="mt-2 w-full rounded-xl border border-white/10 bg-white/[0.03] px-3 py-3 outline-none"
                  />
                </label>
              ))}

              <label className="rounded-2xl border border-white/10 bg-[#050505] p-4">
                <div className="text-sm text-white/55">Penalidade por não fazer</div>
                <input type="number" value={uiSettings.penaltyNoDone} onChange={(e) => setUiSettings((prev) => ({ ...prev, penaltyNoDone: Number(e.target.value || 0) }))} className="mt-2 w-full rounded-xl border border-white/10 bg-white/[0.03] px-3 py-3 outline-none" />
              </label>

              <label className="rounded-2xl border border-white/10 bg-[#050505] p-4">
                <div className="text-sm text-white/55">Pontos por adicionar hábito</div>
                <input type="number" value={uiSettings.pointsAddTask} onChange={(e) => setUiSettings((prev) => ({ ...prev, pointsAddTask: Number(e.target.value || 0) }))} className="mt-2 w-full rounded-xl border border-white/10 bg-white/[0.03] px-3 py-3 outline-none" />
              </label>

              <label className="rounded-2xl border border-white/10 bg-[#050505] p-4">
                <div className="text-sm text-white/55">Pontos por adicionar meta</div>
                <input type="number" value={uiSettings.pointsAddGoal} onChange={(e) => setUiSettings((prev) => ({ ...prev, pointsAddGoal: Number(e.target.value || 0) }))} className="mt-2 w-full rounded-xl border border-white/10 bg-white/[0.03] px-3 py-3 outline-none" />
              </label>

              <label className="rounded-2xl border border-white/10 bg-[#050505] p-4">
                <div className="text-sm text-white/55">Pontos por concluir meta</div>
                <input type="number" value={uiSettings.pointsGoalComplete} onChange={(e) => setUiSettings((prev) => ({ ...prev, pointsGoalComplete: Number(e.target.value || 0) }))} className="mt-2 w-full rounded-xl border border-white/10 bg-white/[0.03] px-3 py-3 outline-none" />
              </label>
            </div>
          </div>
        </div>
      ) : null}

      {trackingModalDay ? (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 p-4 backdrop-blur-sm">
          <div className="w-full max-w-md rounded-[26px] border border-white/10 bg-[#0a0a0a] p-5">
            <div className="flex items-center justify-between">
              <div>
                <div className="text-xs uppercase tracking-[0.28em] text-red-400/70">Editar Dia {trackingModalDay.split('-')[2]}</div>
                <div className="mt-1 text-sm text-white/55">Ajuste os valores de humor, sono e nota.</div>
              </div>
              <button onClick={() => setTrackingModalDay(null)} className="rounded-xl border border-white/10 px-2 py-1">×</button>
            </div>

            <div className="mt-5 space-y-4">
              <label className="block rounded-2xl border border-white/10 bg-[#050505] p-4">
                <div className="text-sm text-green-400">Humor {trackingForm.mood}</div>
                <input type="range" min="0" max="10" step="1" value={trackingForm.mood} onChange={(e) => setTrackingForm((prev) => ({ ...prev, mood: Number(e.target.value) }))} className="mt-3 w-full accent-green-400" />
              </label>
              <label className="block rounded-2xl border border-white/10 bg-[#050505] p-4">
                <div className="text-sm text-blue-400">Sono (horas) {trackingForm.sleep}</div>
                <input type="range" min="0" max="12" step="1" value={trackingForm.sleep} onChange={(e) => setTrackingForm((prev) => ({ ...prev, sleep: Number(e.target.value) }))} className="mt-3 w-full accent-blue-400" />
              </label>
              <label className="block rounded-2xl border border-white/10 bg-[#050505] p-4">
                <div className="text-sm text-amber-400">Nota do dia {trackingForm.dayScore}</div>
                <input type="range" min="0" max="10" step="1" value={trackingForm.dayScore} onChange={(e) => setTrackingForm((prev) => ({ ...prev, dayScore: Number(e.target.value) }))} className="mt-3 w-full accent-amber-400" />
              </label>
            </div>

            <div className="mt-5 flex gap-3">
              <button onClick={() => setTrackingModalDay(null)} className="flex-1 rounded-xl border border-white/10 px-3 py-3">Cancelar</button>
              <button onClick={saveTrackingDay} className="flex-1 rounded-xl bg-red-500 px-3 py-3 font-semibold">Salvar</button>
            </div>
          </div>
        </div>
      ) : null}
    </div>
  );
}
