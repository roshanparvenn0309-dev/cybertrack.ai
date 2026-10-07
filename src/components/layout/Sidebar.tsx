import React from 'react';
import { NavLink } from 'react-router-dom';
import {
    Activity,
    Archive,
    Bell,
    CheckCircle2,
    Clock3,
    FileSearch,
    FileText,
    LayoutDashboard,
    Network,
    PlayCircle,
    Settings2,
    Shield,
    ShieldCheck,
    SlidersHorizontal,
} from 'lucide-react';
import AccountMenu from './AccountMenu';

const primaryLinks = [
    { name: 'Overview', path: '/dashboard', Icon: LayoutDashboard },
    { name: 'Investigations', path: '/investigations', Icon: FileSearch },
    { name: 'Evidence library', path: '/evidence', Icon: Archive },
    { name: 'Attack timeline', path: '/timeline', Icon: Clock3 },
    { name: 'Attack graph', path: '/attack-graph', Icon: Network },
];

const responseLinks = [
    { name: 'Simulations', path: '/simulator', Icon: PlayCircle },
    { name: 'What-if defense', path: '/what-if', Icon: Shield },
    { name: 'Recommendations', path: '/recommendations', Icon: CheckCircle2 },
];

const oversightLinks = [
    { name: 'Governance', path: '/governance', Icon: Settings2 },
    { name: 'Audit log', path: '/audit', Icon: Bell },
    { name: 'Reports', path: '/reports', Icon: FileText },
    { name: 'Settings', path: '/settings', Icon: SlidersHorizontal },
];

const Sidebar: React.FC = () => (
    <aside className="shell-sidebar">
        <div className="brand-lockup">
            <span className="brand-mark"><ShieldCheck size={19} strokeWidth={2.2} /></span>
            <span className="brand-name">CYBERTRACE<span>THREAT INTELLIGENCE</span></span>
        </div>
        <div className="sidebar-workspace"><span className="workspace-label"><span className="workspace-square" /> Northstar Financial</span><SlidersHorizontal size={13} /></div>
        <p className="nav-caption">WORKSPACE</p>
        <nav className="side-nav" aria-label="Workspace">
            {primaryLinks.map(({ name, path, Icon }) => <NavLink key={path} to={path} className={({ isActive }) => `side-link${isActive ? ' active' : ''}`}><Icon /><span>{name}</span></NavLink>)}
        </nav>
        <p className="nav-caption nav-caption-spaced">RESPONSE</p>
        <nav className="side-nav" aria-label="Response tools">
            {responseLinks.map(({ name, path, Icon }) => <NavLink key={path} to={path} className={({ isActive }) => `side-link${isActive ? ' active' : ''}`}><Icon /><span>{name}</span></NavLink>)}
        </nav>
        <p className="nav-caption nav-caption-spaced">OVERSIGHT</p>
        <nav className="side-nav" aria-label="Oversight">
            {oversightLinks.map(({ name, path, Icon }) => <NavLink key={path} to={path} className={({ isActive }) => `side-link${isActive ? ' active' : ''}`}><Icon /><span>{name}</span></NavLink>)}
        </nav>
        <div className="sidebar-bottom">
            <div className="feed-status"><span className="feed-indicator" /><span>Threat feeds synced<small>Last sync · 2 min ago</small></span><Activity size={14} /></div>
            <AccountMenu />
        </div>
    </aside>
);

export default Sidebar;