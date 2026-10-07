import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import {
    Activity,
    ArrowDownRight,
    ArrowUpRight,
    ChevronRight,
    CircleDot,
    Clock3,
    Ellipsis,
    Plus,
    ShieldAlert,
    Siren,
} from 'lucide-react';
import {
    Area,
    AreaChart,
    CartesianGrid,
    ResponsiveContainer,
    Tooltip,
    XAxis,
    YAxis,
} from 'recharts';
import '../styles/dashboard.css';

const riskSeries = {
    '24H': [
        { time: '00:00', score: 38 }, { time: '03:00', score: 32 }, { time: '06:00', score: 46 },
        { time: '09:00', score: 41 }, { time: '12:00', score: 62 }, { time: '15:00', score: 54 },
        { time: '18:00', score: 47 }, { time: '21:00', score: 39 },
    ],
    '7D': [
        { time: 'Mon', score: 54 }, { time: 'Tue', score: 48 }, { time: 'Wed', score: 67 },
        { time: 'Thu', score: 61 }, { time: 'Fri', score: 72 }, { time: 'Sat', score: 45 },
        { time: 'Sun', score: 38 },
    ],
    '30D': [
        { time: 'Sep 08', score: 72 }, { time: 'Sep 12', score: 59 }, { time: 'Sep 16', score: 64 },
        { time: 'Sep 20', score: 52 }, { time: 'Sep 24', score: 57 }, { time: 'Sep 28', score: 44 },
        { time: 'Oct 02', score: 38 },
    ],
};

const cases = [
    { id: 'INC-2026-1042', title: 'Credential access on FIN-WS-04', severity: 'Critical', owner: 'Maya Chen', time: '4 min ago', color: 'critical' },
    { id: 'INC-2026-1038', title: 'Unusual OAuth consent grant', severity: 'High', owner: 'Jordan Lee', time: '18 min ago', color: 'high' },
    { id: 'INC-2026-1031', title: 'Lateral movement indicators', severity: 'High', owner: 'Unassigned', time: '42 min ago', color: 'high' },
    { id: 'INC-2026-1025', title: 'Outbound traffic anomaly', severity: 'Medium', owner: 'Ari Patel', time: '1 hr ago', color: 'medium' },
];

const events = [
    { time: '10:42:18', title: 'Credential dump blocked', detail: 'EDR · FIN-WS-04', tone: 'red' },
    { time: '10:38:51', title: 'New investigation opened', detail: 'Identity · IR-2841', tone: 'orange' },
    { time: '10:31:04', title: 'Suspicious sign-in challenged', detail: 'Entra ID · 185.220.101.4', tone: 'blue' },
];

const severityRows = [
    { name: 'Critical', count: 4, share: 18, tone: 'critical' },
    { name: 'High', count: 9, share: 40, tone: 'high' },
    { name: 'Medium', count: 6, share: 27, tone: 'medium' },
    { name: 'Low', count: 3, share: 15, tone: 'low' },
];

const DashboardPage: React.FC = () => {
    const [period, setPeriod] = useState<keyof typeof riskSeries>('7D');
    const [query, setQuery] = useState('');
    const filteredCases = cases.filter((item) => `${item.id} ${item.title} ${item.owner}`.toLowerCase().includes(query.toLowerCase()));

    return (
        <div className="dashboard-page">
            <section className="dashboard-heading">
                <div>
                    <p className="section-kicker"><span className="kicker-line" /> THREAT OPERATIONS / OVERVIEW</p>
                    <h1>Security at a glance<span className="heading-period">.</span></h1>
                    <p className="dashboard-subtitle">Your team has contained <strong>12 threats</strong> in the last 24 hours. Here’s what needs attention now.</p>
                </div>
                <Link className="primary-action" to="/investigations"><Plus size={17} strokeWidth={2.5} /> New investigation</Link>
            </section>

            <Link to="/investigations/INC-2026-1042" className="incident-banner">
                <span className="incident-icon"><Siren size={20} /></span>
                <span className="incident-copy"><span className="incident-label">ACTIVE INCIDENT <span>·</span> CRITICAL</span><strong>Credential dumping detected on a finance endpoint</strong></span>
                <span className="incident-meta"><span className="live-dot" /> 4 min ago</span>
                <span className="incident-link">Review incident <ChevronRight size={17} /></span>
            </Link>

            <section className="metric-grid" aria-label="Security metrics">
                <article className="metric-tile metric-highlight">
                    <div className="metric-topline"><span>Open investigations</span><span className="metric-icon"><ShieldAlert size={17} /></span></div>
                    <div className="metric-value">22 <span className="metric-delta delta-up"><ArrowUpRight size={14} /> 3</span></div>
                    <div className="metric-foot">vs. 19 yesterday</div>
                </article>
                <article className="metric-tile">
                    <div className="metric-topline"><span>Critical alerts</span><span className="metric-icon alert-icon"><Siren size={17} /></span></div>
                    <div className="metric-value">04 <span className="metric-delta delta-down"><ArrowDownRight size={14} /> 2</span></div>
                    <div className="metric-foot">2 require immediate review</div>
                </article>
                <article className="metric-tile">
                    <div className="metric-topline"><span>Assets at risk</span><span className="metric-icon"><CircleDot size={17} /></span></div>
                    <div className="metric-value">08 <span className="metric-suffix">of 246</span></div>
                    <div className="metric-foot">Across 3 business units</div>
                </article>
                <article className="metric-tile">
                    <div className="metric-topline"><span>Mean response time</span><span className="metric-icon"><Clock3 size={17} /></span></div>
                    <div className="metric-value">14<span className="metric-unit">m</span> 32<span className="metric-unit">s</span></div>
                    <div className="metric-foot metric-positive"><ArrowDownRight size={14} /> 18% faster this week</div>
                </article>
            </section>

            <section className="analytics-grid">
                <article className="surface risk-panel">
                    <div className="panel-heading">
                        <div><p className="panel-eyebrow">EXPOSURE MONITOR</p><h2>Risk score trend</h2></div>
                        <div className="period-switch" role="group" aria-label="Risk trend period">
                            {(Object.keys(riskSeries) as Array<keyof typeof riskSeries>).map((item) => (
                                <button key={item} className={period === item ? 'period-active' : ''} onClick={() => setPeriod(item)}>{item}</button>
                            ))}
                        </div>
                    </div>
                    <div className="risk-legend"><span className="legend-marker" /> Organization risk <span className="legend-current">Current <strong>38</strong><span className="legend-improve"><ArrowDownRight size={13} /> 12%</span></span></div>
                    <div className="risk-chart">
                        <ResponsiveContainer width="100%" height="100%">
                            <AreaChart data={riskSeries[period]} margin={{ top: 10, right: 8, left: -20, bottom: 0 }}>
                                <defs><linearGradient id="riskFill" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stopColor="#de694c" stopOpacity={0.2} /><stop offset="100%" stopColor="#de694c" stopOpacity={0} /></linearGradient></defs>
                                <CartesianGrid vertical={false} stroke="#e8ece7" strokeDasharray="3 5" />
                                <XAxis dataKey="time" axisLine={false} tickLine={false} tick={{ fill: '#929b96', fontSize: 11 }} dy={10} />
                                <YAxis axisLine={false} tickLine={false} tick={{ fill: '#929b96', fontSize: 11 }} domain={[0, 100]} ticks={[0, 25, 50, 75, 100]} />
                                <Tooltip contentStyle={{ border: '1px solid #e5e9e4', borderRadius: 8, fontSize: 12, boxShadow: '0 8px 24px #18251b14' }} />
                                <Area type="monotone" dataKey="score" stroke="#d96549" strokeWidth={2.5} fill="url(#riskFill)" activeDot={{ r: 5, fill: '#d96549', stroke: '#fff', strokeWidth: 2 }} />
                            </AreaChart>
                        </ResponsiveContainer>
                    </div>
                </article>

                <article className="exposure-panel">
                    <div className="exposure-header"><span className="panel-eyebrow">LIVE POSTURE</span><button className="icon-button" aria-label="More posture options"><Ellipsis size={19} /></button></div>
                    <div className="exposure-score-wrap"><div className="exposure-ring"><div><strong>38</strong><span>/ 100</span></div></div><div className="exposure-copy"><strong>Elevated</strong><span>Exposure score</span></div></div>
                    <div className="exposure-separator" />
                    <div className="severity-heading"><span>Alert severity</span><Link to="/investigations">View all</Link></div>
                    <div className="severity-list">{severityRows.map((row) => <div className="severity-row" key={row.name}><span className={`severity-dot ${row.tone}`} /><span className="severity-name">{row.name}</span><div className="severity-track"><span className={row.tone} style={{ width: `${row.share}%` }} /></div><strong>{row.count}</strong></div>)}</div>
                </article>
            </section>

            <section className="lower-grid">
                <article className="surface case-panel">
                    <div className="panel-heading case-heading">
                        <div><p className="panel-eyebrow">TRIAGE QUEUE <span className="queue-count">22</span></p><h2>Priority investigations</h2></div>
                        <label className="case-search"><Activity size={15} /><input value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Filter cases" aria-label="Filter investigations" /></label>
                    </div>
                    <div className="case-table-wrap"><table className="case-table"><thead><tr><th>CASE</th><th>INVESTIGATION</th><th>SEVERITY</th><th>OWNER</th><th>UPDATED</th><th /></tr></thead><tbody>
                        {filteredCases.map((item) => <tr key={item.id}><td><Link to={`/investigations/${item.id}`} className="case-id">{item.id}</Link></td><td className="case-title">{item.title}</td><td><span className={`severity-badge ${item.color}`}><span />{item.severity}</span></td><td className={item.owner === 'Unassigned' ? 'unassigned' : ''}>{item.owner}</td><td className="case-time">{item.time}</td><td><Link to={`/investigations/${item.id}`} className="row-arrow" aria-label={`Open ${item.id}`}><ChevronRight size={16} /></Link></td></tr>)}
                        {filteredCases.length === 0 && <tr><td className="empty-cases" colSpan={6}>No investigations match “{query}”.</td></tr>}
                    </tbody></table></div>
                    <Link className="panel-footer-link" to="/investigations">View all investigations <ArrowUpRight size={14} /></Link>
                </article>

                <article className="surface activity-panel">
                    <div className="panel-heading"><div><p className="panel-eyebrow">DETECTION STREAM</p><h2>Recent activity</h2></div><span className="stream-live"><span className="live-dot" /> LIVE</span></div>
                    <div className="event-list">{events.map((event) => <div className="event-row" key={event.time}><span className={`event-marker ${event.tone}`}><span /></span><div className="event-content"><strong>{event.title}</strong><span>{event.detail}</span></div><time>{event.time}</time></div>)}</div>
                    <Link className="panel-footer-link" to="/timeline">Open event timeline <ArrowUpRight size={14} /></Link>
                </article>
            </section>
            <footer className="dashboard-footnote"><span><span className="live-dot" /> All systems operational</span><span>Last refreshed just now</span></footer>
        </div>
    );
};

export default DashboardPage;