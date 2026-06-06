import React, { useState, useEffect, useRef } from 'react';

/* ── ICONS ── */
const IC: Record<string, string> = {
  sun:    "M12 1v2M12 21v2M4.22 4.22l1.42 1.42M18.36 18.36l1.42 1.42M1 12h2M21 12h2M4.22 19.78l1.42-1.42M18.36 5.64l1.42-1.42M12 6a6 6 0 100 12 6 6 0 000-12z",
  cloud:  "M18 10h-1.26A8 8 0 109 20h9a5 5 0 000-10z",
  home:   "M3 12L12 3l9 9M5 10v9a1 1 0 001 1h4v-5h4v5h4a1 1 0 001-1v-9",
  zap:    "M13 2L3 14h9l-1 8 10-12h-9l1-8z",
  therm:  "M14 14.76V3.5a2.5 2.5 0 00-5 0v11.26a4.5 4.5 0 105 0z",
  music:  "M9 18V5l12-2v13M9 18a3 3 0 11-6 0 3 3 0 016 0zM21 16a3 3 0 11-6 0 3 3 0 016 0z",
  shield: "M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z",
  bulb:   "M9 18h6M10 22h4M12 2a7 7 0 00-7 7c0 2.38 1.19 4.47 3 5.74V17a1 1 0 001 1h6a1 1 0 001-1v-2.26A7 7 0 0012 2z",
  chk:    "M20 6L9 17l-5-5",
  plus:   "M12 5v14M5 12h14",
  cL:     "M15 18l-6-6 6-6",
  cR:     "M9 18l6-6-6-6",
  play:   "M5 3l14 9-14 9V3z",
  pause:  "M6 4h4v16H6zM14 4h4v16h-4z",
  skip:   "M5 4l10 8-10 8V4zM19 4v16",
  back:   "M19 20L9 12l10-8v16zM5 4v16",
  drop:   "M12 2.69l5.66 5.66a8 8 0 11-11.31 0z",
  wifi:   "M5 12.55a11 11 0 0114.08 0M1.42 9a16 16 0 0121.16 0M8.53 16.11a6 6 0 016.95 0M12 20h.01",
  car:    "M1 3h15l5 5v9H1zM7 17a2 2 0 100-4 2 2 0 000 4zM17 17a2 2 0 100-4 2 2 0 000 4z",
  x:      "M18 6L6 18M6 6l12 12",
  clock:  "M12 2a10 10 0 100 20A10 10 0 0012 2zM12 6v6l4 2",
};

interface IcProps {
  n: string;
  sz?: number;
  c?: string;
  sw?: number;
}
const Ic: React.FC<IcProps> = ({ n, sz = 16, c = 'currentColor', sw = 1.5 }) => (
  <svg width={sz} height={sz} viewBox="0 0 24 24" fill="none" stroke={c} strokeWidth={sw} strokeLinecap="round" strokeLinejoin="round">
    <path d={IC[n]} />
  </svg>
);

/* ── DATA ── */
const ROOMS = ['Living Room', 'Bedroom', 'Bathroom', 'Office'];
const ROOM_ICONS = ['home', 'bulb', 'drop', 'wifi'];
const SCENES = ['Juniper', 'Circe', 'Mango', 'Scylla'];
const WDAYS = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
const MONTHS = ['January','February','March','April','May','June','July','August','September','October','November','December'];
const FORECAST = [
  {d:'Today', ic:'sun',   h:74, l:61},
  {d:'Sat',   ic:'sun',   h:78, l:63},
  {d:'Sun',   ic:'cloud', h:71, l:58},
  {d:'Mon',   ic:'cloud', h:67, l:55},
  {d:'Tue',   ic:'sun',   h:75, l:62},
];
const EVENTS: Record<number, string[]> = {
  5:  ["Mom's birthday 🎂"],
  12: ["Dentist 2pm"],
  15: ["Team meeting","Lunch w/ Sam"],
  20: ["Gym"],
  27: ["Vacation ✈️"],
};

const pad2 = (n: number) => String(n).padStart(2, '0');

function calCells(y: number, m: number): (number | null)[] {
  const fd = new Date(y, m, 1).getDay();
  const cnt = new Date(y, m + 1, 0).getDate();
  const r: (number | null)[] = [];
  for (let i = 0; i < fd; i++) r.push(null);
  for (let i = 1; i <= cnt; i++) r.push(i);
  return r;
}

interface LblProps {
  children: React.ReactNode;
  style?: React.CSSProperties;
}
const Lbl: React.FC<LblProps> = ({ children, style }) => (
  <div style={{ fontSize: 10, fontWeight: 600, letterSpacing: 1, textTransform: 'uppercase', color: 'var(--t3)', ...style }}>
    {children}
  </div>
);

/* ── SIDEBAR: CLOCK ── */
interface SbClockProps { now: Date; }
const SbClock: React.FC<SbClockProps> = ({ now }) => {
  const h = now.getHours(), m = now.getMinutes(), ampm = h >= 12 ? 'PM' : 'AM', h12 = h % 12 || 12;
  return (
    <div style={{ padding: '16px 4px 10px' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
        <div>
          <div style={{ fontSize: 48, fontWeight: 300, letterSpacing: -3, lineHeight: 1 }}>
            {pad2(h12)}<span style={{ color: 'var(--b)' }}>:</span>{pad2(m)}
            <span style={{ fontSize: 14, fontWeight: 500, color: 'var(--t2)', marginLeft: 6 }}>{ampm}</span>
          </div>
          <div style={{ marginTop: 6, fontSize: 12, color: 'var(--t2)' }}>
            {WDAYS[now.getDay()]}, {MONTHS[now.getMonth()]} {now.getDate()}
          </div>
        </div>
        <div style={{ textAlign: 'right' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 5, color: 'var(--acc)', justifyContent: 'flex-end' }}>
            <Ic n="sun" sz={18} c="var(--acc)" />
            <span style={{ fontSize: 28, fontWeight: 500 }}>74°</span>
          </div>
          <div style={{ fontSize: 11, color: 'var(--t2)', marginTop: 3 }}>Partly Cloudy</div>
          <div style={{ fontSize: 10, color: 'var(--t3)', marginTop: 2 }}>H:78° · L:61°</div>
        </div>
      </div>
    </div>
  );
};

/* ── SIDEBAR: SCENES ── */
interface SbScenesProps { active: string; set: (s: string) => void; }
const SbScenes: React.FC<SbScenesProps> = ({ active, set }) => (
  <div>
    <Lbl style={{ marginBottom: 8 }}>Animal Hub</Lbl>
    <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 6 }}>
      {SCENES.map(s => (
        <button key={s} className={`scene-btn ${active === s ? 'act' : ''}`} onClick={() => set(s)}>{s}</button>
      ))}
    </div>
  </div>
);

/* ── SIDEBAR: NOTIFICATIONS ── */
interface Notif { ic: string; msg: string; time: string; c: string; }
const NOTIFS: Notif[] = [
  { ic: 'shield', msg: 'Front door unlocked',      time: '2m ago',  c: 'var(--acc)'    },
  { ic: 'therm',  msg: 'Temperature reached 72°',  time: '14m ago', c: 'var(--blue)'   },
  { ic: 'bulb',   msg: 'Office lights left on',    time: '1h ago',  c: 'var(--yellow)' },
  { ic: 'zap',    msg: 'High power usage detected', time: '2h ago', c: 'var(--red)'    },
];
const SbNotifications: React.FC = () => {
  const [dismissed, setDismissed] = useState<number[]>([]);
  const visible = NOTIFS.filter((_, i) => !dismissed.includes(i));
  return (
    <div>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 8 }}>
        <Lbl>Notifications</Lbl>
        {visible.length > 0 && (
          <span style={{ fontSize: 10, fontWeight: 600, background: 'var(--acc)', color: 'var(--bg)', borderRadius: 9, padding: '1px 6px' }}>
            {visible.length}
          </span>
        )}
      </div>
      <div style={{ display: 'flex', flexDirection: 'column', gap: 1 }}>
        {visible.length === 0 && (
          <div style={{ fontSize: 12, color: 'var(--t3)', padding: '4px 2px' }}>All clear ✓</div>
        )}
        {NOTIFS.map((n, i) => dismissed.includes(i) ? null : (
          <div key={i} className="todo-row" style={{ display: 'flex', alignItems: 'center', gap: 8, padding: '4px 2px' }}>
            <div style={{ width: 5, height: 5, borderRadius: '50%', background: n.c, flexShrink: 0 }} />
            <span style={{ flex: 1, fontSize: 12, whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis', color: 'var(--t1)' }}>{n.msg}</span>
            <span style={{ fontSize: 10, color: 'var(--t3)', flexShrink: 0 }}>{n.time}</span>
            <button className="todo-del" onClick={() => setDismissed(d => [...d, i])}>
              <Ic n="x" sz={10} c="var(--t3)" />
            </button>
          </div>
        ))}
      </div>
    </div>
  );
};

/* ── SIDEBAR: TODOS ── */
interface TodoItem { id: number; txt: string; d: boolean; }
interface SbTodosProps {
  todos: TodoItem[];
  set: React.Dispatch<React.SetStateAction<TodoItem[]>>;
}
const SbTodos: React.FC<SbTodosProps> = ({ todos, set }) => {
  const [inp, setInp] = useState('');
  const toggle = (id: number) => set(t => t.map(x => x.id === id ? { ...x, d: !x.d } : x));
  const remove = (id: number) => set(t => t.filter(x => x.id !== id));
  const add = (e: React.FormEvent) => {
    e.preventDefault();
    const txt = inp.trim();
    if (!txt) return;
    set(t => [...t, { id: Date.now(), txt, d: false }]);
    setInp('');
  };
  return (
    <div style={{ flex: 1, display: 'flex', flexDirection: 'column', overflow: 'hidden' }}>
      <Lbl style={{ marginBottom: 8 }}>Tasks</Lbl>
      <div className="sthin" style={{ flex: 1, overflowY: 'auto', display: 'flex', flexDirection: 'column', gap: 1 }}>
        {todos.map(t => (
          <div key={t.id} className="todo-row" style={{ display: 'flex', alignItems: 'center', gap: 8, padding: '5px 2px 5px 0', opacity: t.d ? 0.5 : 1, transition: 'opacity .2s' }}>
            <button className={`todo-chk ${t.d ? 'done' : ''}`} onClick={() => toggle(t.id)}>
              {t.d && <Ic n="chk" sz={9} c="var(--bg)" sw={2.5} />}
            </button>
            <span style={{ flex: 1, fontSize: 12.5, textDecoration: t.d ? 'line-through' : 'none', color: t.d ? 'var(--t2)' : 'var(--t1)' }}>{t.txt}</span>
            <button className="todo-del" onClick={() => remove(t.id)}>
              <Ic n="x" sz={11} c="var(--t3)" />
            </button>
          </div>
        ))}
      </div>
      <form onSubmit={add} style={{ display: 'flex', gap: 6, marginTop: 8, flexShrink: 0 }}>
        <input className="todo-inp" value={inp} onChange={e => setInp(e.target.value)} placeholder="Add a task…" />
        <button type="submit" className="add-btn"><Ic n="plus" sz={15} c="white" /></button>
      </form>
    </div>
  );
};

/* ── MAIN: ROOM BAR ── */
interface Person { name: string; init: string; home: boolean; status: string; }
const PEOPLE: Person[] = [
  { name: 'Nico',      init: 'N', home: true,  status: 'Home' },
  { name: 'Evergreen', init: 'E', home: false, status: 'Away' },
];
interface RoomBarProps { active: string; set: (r: string) => void; }
const RoomBar: React.FC<RoomBarProps> = ({ active, set }) => (
  <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 10 }}>
    <div style={{ display: 'flex', gap: 6 }}>
      {PEOPLE.map(p => (
        <div key={p.name} style={{ display: 'flex', alignItems: 'center', gap: 8, padding: '7px 11px', background: 'var(--card)', border: '1px solid var(--b)', borderRadius: 'var(--rs)' }}>
          <div style={{ width: 28, height: 28, borderRadius: '50%', background: p.home ? 'rgba(62,203,154,.15)' : 'rgba(255,255,255,.04)', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0, position: 'relative' }}>
            <span style={{ fontSize: 11, fontWeight: 700, color: p.home ? 'var(--acc)' : 'var(--t3)' }}>{p.init}</span>
            <div style={{ position: 'absolute', bottom: 0, right: 0, width: 7, height: 7, borderRadius: '50%', background: p.home ? 'var(--acc)' : 'var(--t3)', border: '1.5px solid var(--sb)' }} />
          </div>
          <div>
            <div style={{ fontSize: 12, fontWeight: 600, lineHeight: 1 }}>{p.name}</div>
            <div style={{ fontSize: 10, color: p.home ? 'var(--acc)' : 'var(--t3)', marginTop: 2 }}>{p.status}</div>
          </div>
        </div>
      ))}
    </div>
    <div style={{ display: 'flex', gap: 6, marginLeft: 'auto' }}>
      {ROOMS.map((r, i) => {
        const on = active === r;
        return (
          <button key={r} onClick={() => set(r)} style={{ all: 'unset', cursor: 'pointer', display: 'flex', alignItems: 'center', gap: 8, padding: '7px 11px', background: on ? 'var(--acc-d)' : 'var(--card)', border: `1px solid ${on ? 'var(--acc)' : 'var(--b)'}`, borderRadius: 'var(--rs)', transition: 'all .15s' } as React.CSSProperties}>
            <div style={{ width: 28, height: 28, borderRadius: 8, background: on ? 'rgba(62,203,154,.2)' : 'rgba(255,255,255,.04)', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
              <Ic n={ROOM_ICONS[i]} sz={13} c={on ? 'var(--acc)' : 'var(--t3)'} />
            </div>
            <div>
              <div style={{ fontSize: 12, fontWeight: 600, lineHeight: 1, color: on ? 'var(--acc)' : 'var(--t1)' }}>{r}</div>
              <div style={{ fontSize: 10, color: on ? 'var(--acc)' : 'var(--t3)', marginTop: 2, opacity: 0.8 }}>{on ? 'Active' : 'Room'}</div>
            </div>
          </button>
        );
      })}
    </div>
  </div>
);

/* ── MAIN: CALENDAR ── */
interface CalState { y: number; m: number; }
interface CalWidgetProps { cal: CalState; setCal: React.Dispatch<React.SetStateAction<CalState>>; }
const CalWidget: React.FC<CalWidgetProps> = ({ cal, setCal }) => {
  const today = new Date();
  const isToday = (d: number) => d === today.getDate() && cal.m === today.getMonth() && cal.y === today.getFullYear();
  const cells = calCells(cal.y, cal.m);
  const prev = () => setCal(c => c.m === 0 ? { y: c.y - 1, m: 11 } : { y: c.y, m: c.m - 1 });
  const next = () => setCal(c => c.m === 11 ? { y: c.y + 1, m: 0 } : { y: c.y, m: c.m + 1 });
  const todayEvt = cal.m === today.getMonth() && cal.y === today.getFullYear() ? EVENTS[today.getDate()] : null;
  return (
    <div className="card" style={{ height: '100%', display: 'flex', flexDirection: 'column', padding: '10px 12px' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 8 }}>
        <button className="ibtn" onClick={prev}><Ic n="cL" sz={15} /></button>
        <span style={{ fontWeight: 600, fontSize: 14 }}>{MONTHS[cal.m]} {cal.y}</span>
        <button className="ibtn" onClick={next}><Ic n="cR" sz={15} /></button>
      </div>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(7,1fr)', marginBottom: 2 }}>
        {WDAYS.map(d => (
          <div key={d} style={{ textAlign: 'center', fontSize: 9, fontWeight: 600, color: 'var(--t3)', paddingBottom: 4 }}>{d}</div>
        ))}
      </div>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(7,1fr)', alignContent: 'start', gap: '1px 0' }}>
        {cells.map((d, i) => (
          <div key={i} style={{ textAlign: 'center' }}>
            {d && (
              <>
                <div className={`cal-day ${isToday(d) ? 'today' : ''}`} style={{ width: 24, height: 24, fontSize: 11.5 }}>{d}</div>
                {EVENTS[d] && (
                  <div style={{ display: 'flex', justifyContent: 'center', gap: 2, marginTop: 1 }}>
                    {EVENTS[d].slice(0, 3).map((_, ei) => (
                      <div key={ei} style={{ width: 3, height: 3, borderRadius: '50%', background: isToday(d) ? 'rgba(255,255,255,.6)' : 'var(--acc)', opacity: 0.7 }} />
                    ))}
                  </div>
                )}
              </>
            )}
          </div>
        ))}
      </div>
      {todayEvt && (
        <div style={{ flex: 1, borderTop: '1px solid var(--b)', paddingTop: 10, marginTop: 8, display: 'flex', flexDirection: 'column' }}>
          <Lbl style={{ marginBottom: 8 }}>Today</Lbl>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 6, flex: 1 }}>
            {todayEvt.map((ev, i) => (
              <div key={i} style={{ display: 'flex', alignItems: 'center', gap: 10, padding: '8px 10px', background: 'rgba(62,203,154,.05)', border: '1px solid rgba(62,203,154,.1)', borderRadius: 8, fontSize: 13 }}>
                <div style={{ width: 6, height: 6, borderRadius: '50%', background: 'var(--acc)', flexShrink: 0 }} />
                {ev}
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};

/* ── WIDGET: CLIMATE ── */
interface WClimateProps { temp: number; setTemp: React.Dispatch<React.SetStateAction<number>>; }
const WClimate: React.FC<WClimateProps> = ({ temp, setTemp }) => (
  <div className="card" style={{ height: '100%', padding: '14px 16px', display: 'flex', flexDirection: 'column' }}>
    <Lbl style={{ marginBottom: 8 }}>Climate</Lbl>
    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', flex: 1 }}>
      <div>
        <div style={{ fontSize: 44, fontWeight: 300, letterSpacing: -2, lineHeight: 1 }}>
          {temp}<span style={{ fontSize: 20, color: 'var(--t2)' }}>°F</span>
        </div>
        <div style={{ marginTop: 8, display: 'flex', gap: 10 }}>
          <span style={{ display: 'flex', gap: 4, alignItems: 'center', fontSize: 12, color: 'var(--t2)' }}>
            <Ic n="drop" sz={12} c="var(--blue)" />58% RH
          </span>
          <span style={{ display: 'flex', gap: 4, alignItems: 'center', fontSize: 12, color: 'var(--acc)' }}>
            <Ic n="therm" sz={12} c="var(--acc)" />Heating
          </span>
        </div>
      </div>
      <div style={{ display: 'flex', flexDirection: 'column', gap: 4 }}>
        <button className="tmp-btn" onClick={() => setTemp(t => Math.min(85, t + 1))}>▲</button>
        <button className="tmp-btn" onClick={() => setTemp(t => Math.max(60, t - 1))}>▼</button>
      </div>
    </div>
    <div style={{ marginTop: 'auto', paddingTop: 10 }}>
      <div style={{ height: 3, background: 'var(--b)', borderRadius: 2, overflow: 'hidden' }}>
        <div style={{ width: `${((temp - 60) / 25) * 100}%`, height: '100%', background: 'linear-gradient(90deg,var(--blue),var(--acc))', borderRadius: 2, transition: 'width .3s' }} />
      </div>
      <div style={{ display: 'flex', justifyContent: 'space-between', marginTop: 4 }}>
        <span style={{ fontSize: 10, color: 'var(--t3)' }}>60°</span>
        <span style={{ fontSize: 10, color: 'var(--t3)' }}>85°</span>
      </div>
    </div>
  </div>
);

/* ── WIDGET: AI CHAT ── */
interface ChatMsg { r: boolean; t: string; }
const AI_REPLIES = [
  'Turning off the office lights now.',
  'Setting thermostat to 70°F.',
  'All doors are locked. Have a good night!',
  'Playing lo-fi on the living room speaker.',
  'Looks like rain tomorrow — windows closed.',
  'Reminder set for 7am.',
];
const WAIChat: React.FC = () => {
  const [msgs, setMsgs] = useState<ChatMsg[]>([
    { r: true, t: 'Hi! How can I help with your home?' },
  ]);
  const [inp, setInp] = useState('');
  const [idx, setIdx] = useState(0);
  const listRef = useRef<HTMLDivElement>(null);
  useEffect(() => {
    if (listRef.current) listRef.current.scrollTop = listRef.current.scrollHeight;
  }, [msgs]);
  const send = (e: React.FormEvent) => {
    e.preventDefault();
    const txt = inp.trim();
    if (!txt) return;
    setMsgs(m => [...m, { r: false, t: txt }]);
    setInp('');
    setTimeout(() => {
      setMsgs(m => [...m, { r: true, t: AI_REPLIES[idx % AI_REPLIES.length] }]);
      setIdx(i => i + 1);
    }, 600);
  };
  return (
    <div className="card" style={{ height: '100%', padding: '12px 14px', display: 'flex', flexDirection: 'column' }}>
      <div style={{ display: 'flex', alignItems: 'center', gap: 7, marginBottom: 8 }}>
        <Lbl>AI Assistant</Lbl>
        <div style={{ width: 6, height: 6, borderRadius: '50%', background: 'var(--acc)', marginLeft: 'auto', flexShrink: 0 }} />
      </div>
      <div ref={listRef} className="sthin" style={{ flex: 1, overflowY: 'auto', display: 'flex', flexDirection: 'column', gap: 6, minHeight: 0 }}>
        {msgs.map((m, i) => (
          <div key={i} style={{ display: 'flex', justifyContent: m.r ? 'flex-start' : 'flex-end' }}>
            <div style={{ maxWidth: '85%', padding: '6px 10px', borderRadius: m.r ? '4px 10px 10px 10px' : '10px 4px 10px 10px', background: m.r ? 'var(--b)' : 'var(--acc-d)', border: `1px solid ${m.r ? 'var(--b)' : 'rgba(62,203,154,.2)'}`, fontSize: 11.5, lineHeight: 1.4, color: m.r ? 'var(--t1)' : 'var(--acc)' }}>
              {m.t}
            </div>
          </div>
        ))}
      </div>
      <form onSubmit={send} style={{ display: 'flex', gap: 6, marginTop: 8, flexShrink: 0 }}>
        <input className="todo-inp" value={inp} onChange={e => setInp(e.target.value)} placeholder="Ask anything…" style={{ fontSize: 11.5 }} />
        <button type="submit" className="add-btn"><Ic n="skip" sz={13} c="white" /></button>
      </form>
    </div>
  );
};

/* ── WIDGET: MEDIA ── */
const WMedia: React.FC = () => {
  const [playing, setPlaying] = useState(false);
  const [prog, setProg] = useState(38);
  useEffect(() => {
    if (!playing) return;
    const t = setInterval(() => setProg(p => p >= 100 ? 0 : p + 0.4), 200);
    return () => clearInterval(t);
  }, [playing]);
  return (
    <div className="card" style={{ height: '100%', padding: '14px 16px', display: 'flex', flexDirection: 'column' }}>
      <Lbl style={{ marginBottom: 10 }}>Now Playing</Lbl>
      <div style={{ display: 'flex', gap: 12, alignItems: 'center', flex: 1 }}>
        <div style={{ width: 48, height: 48, borderRadius: 11, background: 'linear-gradient(135deg,#3ecb9a,#27967a)', flexShrink: 0, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
          <Ic n="music" sz={20} c="white" />
        </div>
        <div style={{ flex: 1, overflow: 'hidden' }}>
          <div style={{ fontSize: 14, fontWeight: 600, whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>Golden Hour</div>
          <div style={{ fontSize: 12, color: 'var(--t2)', marginTop: 2 }}>JVKE · Spotify</div>
          <div style={{ marginTop: 10, height: 3, background: 'var(--b)', borderRadius: 2, cursor: 'pointer' }}>
            <div style={{ width: `${prog}%`, height: '100%', background: 'var(--acc)', borderRadius: 2, transition: playing ? 'width .2s linear' : 'none' }} />
          </div>
        </div>
      </div>
      <div style={{ display: 'flex', justifyContent: 'center', gap: 12, alignItems: 'center', marginTop: 10 }}>
        <button className="ibtn" style={{ padding: 6 }}><Ic n="back" sz={14} c="var(--t2)" /></button>
        <button className="play-btn" onClick={() => setPlaying(!playing)}>
          <Ic n={playing ? 'pause' : 'play'} sz={15} c="var(--bg)" />
        </button>
        <button className="ibtn" style={{ padding: 6 }}><Ic n="skip" sz={14} c="var(--t2)" /></button>
      </div>
    </div>
  );
};

/* ── WIDGET: LIGHTS ── */
type LightsState = Record<string, boolean>;
const WLights: React.FC = () => {
  const [ls, setLs] = useState<LightsState>({
    'Living': true, 'Kitchen': true, 'Bedroom': false, 'Office': true, 'Bath': false, 'Garage': false,
  });
  const on = Object.values(ls).filter(Boolean).length;
  const toggle = (k: string) => setLs(l => ({ ...l, [k]: !l[k] }));
  return (
    <div className="card" style={{ height: '100%', padding: '14px 16px', display: 'flex', flexDirection: 'column' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 10 }}>
        <Lbl>Lights</Lbl>
        <span style={{ fontSize: 12, fontWeight: 600, color: 'var(--yellow)' }}>{on}/6 on</span>
      </div>
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 5, flex: 1, alignContent: 'start' }}>
        {Object.entries(ls).map(([k, v]) => (
          <button key={k} className={`lt-btn ${v ? 'on' : ''}`} onClick={() => toggle(k)}>
            <Ic n="bulb" sz={12} c={v ? 'var(--yellow)' : 'var(--t3)'} />
            {k}
          </button>
        ))}
      </div>
    </div>
  );
};

/* ── WIDGET: POWER ── */
const WPower: React.FC = () => {
  const bars = [
    { h: '6a', v: 0.8 }, { h: '9a', v: 1.4 }, { h: '12p', v: 1.9 },
    { h: '3p', v: 2.1 }, { h: '6p', v: 2.8 }, { h: 'Now', v: 2.4 },
  ];
  const mx = Math.max(...bars.map(b => b.v));
  return (
    <div className="card" style={{ height: '100%', padding: '12px 14px', display: 'flex', flexDirection: 'column' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 8 }}>
        <Lbl>Power Usage</Lbl>
        <div style={{ display: 'flex', alignItems: 'center', gap: 4 }}>
          <Ic n="zap" sz={12} c="var(--acc)" />
          <span style={{ fontSize: 12, fontWeight: 600, color: 'var(--acc)' }}>2.4 kW</span>
        </div>
      </div>
      <div style={{ flex: 1, display: 'flex', alignItems: 'flex-end', gap: 5 }}>
        {bars.map((b, i) => (
          <div key={i} style={{ flex: 1, display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 4 }}>
            <div style={{ width: '100%', height: `${(b.v / mx) * 52}px`, background: i === bars.length - 1 ? 'var(--acc)' : 'var(--b)', borderRadius: '4px 4px 0 0', transition: 'height .4s ease' }} />
            <span style={{ fontSize: 9, color: 'var(--t3)' }}>{b.h}</span>
          </div>
        ))}
      </div>
    </div>
  );
};

/* ── WIDGET: SECURITY ── */
const WSecurity: React.FC = () => {
  const [armed, setArmed] = useState(false);
  return (
    <div className="card" style={{ height: '100%', padding: '12px 14px', display: 'flex', flexDirection: 'column' }}>
      <Lbl style={{ marginBottom: 8 }}>Security</Lbl>
      <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 10 }}>
        <div
          style={{ width: 36, height: 36, borderRadius: 10, background: armed ? 'var(--acc-d)' : 'rgba(82,212,139,.1)', display: 'flex', alignItems: 'center', justifyContent: 'center', cursor: 'pointer', transition: 'all .2s', flexShrink: 0 }}
          onClick={() => setArmed(!armed)}
        >
          <Ic n="shield" sz={18} c={armed ? 'var(--acc)' : 'var(--green)'} />
        </div>
        <div>
          <div style={{ fontSize: 13, fontWeight: 600 }}>{armed ? 'Armed' : 'Disarmed'}</div>
          <div style={{ fontSize: 10, color: 'var(--t2)' }}>{armed ? 'Away mode' : 'All clear · 0 alerts'}</div>
        </div>
      </div>
      <div style={{ display: 'flex', gap: 5, flex: 1, alignItems: 'stretch' }}>
        {['Front', 'Back Yard', 'Garage'].map(c => (
          <div key={c} style={{ flex: 1, background: 'rgba(255,255,255,.02)', border: '1px solid var(--b)', borderRadius: 6, padding: '6px 7px', display: 'flex', alignItems: 'center', gap: 5 }}>
            <div style={{ width: 5, height: 5, borderRadius: '50%', background: 'var(--green)', flexShrink: 0 }} />
            <span style={{ fontSize: 10, color: 'var(--t2)', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>{c}</span>
          </div>
        ))}
      </div>
    </div>
  );
};

/* ── WIDGET: FORECAST ── */
const WForecast: React.FC = () => (
  <div className="card" style={{ height: '100%', padding: '12px 14px', display: 'flex', flexDirection: 'column' }}>
    <Lbl style={{ marginBottom: 8 }}>5-Day Forecast</Lbl>
    <div style={{ flex: 1, display: 'flex', gap: 4 }}>
      {FORECAST.map(f => (
        <div key={f.d} style={{ flex: 1, textAlign: 'center', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 5, justifyContent: 'center' }}>
          <div style={{ fontSize: 10, color: 'var(--t2)', fontWeight: 500 }}>{f.d}</div>
          <Ic n={f.ic} sz={15} c={f.ic === 'sun' ? 'var(--yellow)' : 'var(--blue)'} />
          <div style={{ fontSize: 13, fontWeight: 600 }}>{f.h}°</div>
          <div style={{ fontSize: 10, color: 'var(--t3)' }}>{f.l}°</div>
        </div>
      ))}
    </div>
  </div>
);

/* ── WIDGET: AUTOMATIONS ── */
interface AutoItem { name: string; time: string; ic: string; on: boolean; }
const WAutomations: React.FC = () => {
  const [items, setItems] = useState<AutoItem[]>([
    { name: 'Good Morning', time: '7:00 AM',  ic: 'sun',   on: true  },
    { name: 'Movie Mode',   time: 'Manual',   ic: 'music', on: false },
    { name: 'Night Mode',   time: '10:30 PM', ic: 'bulb',  on: true  },
  ]);
  const toggle = (i: number) => setItems(a => a.map((x, j) => j === i ? { ...x, on: !x.on } : x));
  return (
    <div className="card" style={{ height: '100%', padding: '12px 14px', display: 'flex', flexDirection: 'column' }}>
      <Lbl style={{ marginBottom: 8 }}>Automations</Lbl>
      <div style={{ flex: 1, display: 'flex', flexDirection: 'column', justifyContent: 'space-around' }}>
        {items.map((a, i) => (
          <div key={a.name} style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
            <div style={{ width: 28, height: 28, borderRadius: 8, background: a.on ? 'var(--acc-d)' : 'rgba(255,255,255,.025)', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
              <Ic n={a.ic} sz={13} c={a.on ? 'var(--acc)' : 'var(--t3)'} />
            </div>
            <div style={{ flex: 1 }}>
              <div style={{ fontSize: 12.5, fontWeight: 500 }}>{a.name}</div>
              <div style={{ fontSize: 10.5, color: 'var(--t2)' }}>{a.time}</div>
            </div>
            <button className={`toggle ${a.on ? 'on' : ''}`} onClick={() => toggle(i)} />
          </div>
        ))}
      </div>
    </div>
  );
};

/* ── APP ── */
function App() {
  const [now, setNow] = useState(new Date());
  const [room, setRoom] = useState('Living Room');
  const [scene, setScene] = useState('Day');
  const [temp, setTemp] = useState(72);
  const [cal, setCal] = useState<CalState>({ y: new Date().getFullYear(), m: new Date().getMonth() });
  const [todos, setTodos] = useState<TodoItem[]>([
    { id: 1, txt: 'Water the plants',      d: false },
    { id: 2, txt: 'Order groceries',       d: true  },
    { id: 3, txt: 'Schedule AC service',   d: false },
    { id: 4, txt: 'Pick up kids at 3pm',   d: false },
  ]);
  useEffect(() => {
    const t = setInterval(() => setNow(new Date()), 1000);
    return () => clearInterval(t);
  }, []);

  return (
    <div style={{ display: 'flex', width: '100%', height: '100%', overflow: 'hidden' }}>
      {/* SIDEBAR */}
      <div className="sthin" style={{ width: 266, minWidth: 266, background: 'var(--sb)', borderRight: '1px solid var(--b)', padding: '13px 13px', display: 'flex', flexDirection: 'column', gap: 14, overflow: 'hidden' }}>
        <SbClock now={now} />
        <SbScenes active={scene} set={setScene} />
        <SbNotifications />
        <SbTodos todos={todos} set={setTodos} />
      </div>

      {/* MAIN */}
      <div style={{ flex: 1, display: 'flex', flexDirection: 'column', padding: '13px', overflow: 'hidden' }}>
        <RoomBar active={room} set={setRoom} />
        <div style={{ flex: 1, display: 'grid', gridTemplateColumns: '2.2fr 1fr 1fr', gridTemplateRows: '1fr 1fr 116px', gap: 9, minHeight: 0 }}>
          {/* Calendar — spans 2 rows */}
          <div style={{ gridColumn: 1, gridRow: '1/3' }}>
            <CalWidget cal={cal} setCal={setCal} />
          </div>
          <div style={{ gridColumn: 2, gridRow: 1 }}><WMedia /></div>
          <div style={{ gridColumn: 3, gridRow: 1 }}><WLights /></div>
          <div style={{ gridColumn: 2, gridRow: 2 }}><WClimate temp={temp} setTemp={setTemp} /></div>
          <div style={{ gridColumn: 3, gridRow: 2 }}><WAIChat /></div>
          <div style={{ gridColumn: 1, gridRow: 3 }}><WPower /></div>
          <div style={{ gridColumn: 2, gridRow: 3 }}><WSecurity /></div>
          <div style={{ gridColumn: 3, gridRow: 3 }}><WAutomations /></div>
        </div>
      </div>
    </div>
  );
}

export default App;
