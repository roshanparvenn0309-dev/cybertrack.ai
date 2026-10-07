import React from 'react';
import { NavLink } from 'react-router-dom';
import { Archive, FileSearch, LayoutDashboard, Network, ShieldCheck } from 'lucide-react';

const mobileLinks = [
    { name: 'Overview', path: '/dashboard', Icon: LayoutDashboard },
    { name: 'Cases', path: '/investigations', Icon: FileSearch },
    { name: 'Evidence', path: '/evidence', Icon: Archive },
    { name: 'Attack map', path: '/attack-graph', Icon: Network },
    { name: 'Response', path: '/recommendations', Icon: ShieldCheck },
];

const MobileNav: React.FC = () => (
    <nav className="mobile-nav" aria-label="Primary navigation">
        {mobileLinks.map(({ name, path, Icon }) => <NavLink key={path} to={path} className={({ isActive }) => isActive ? 'active' : ''}><Icon /><span>{name}</span></NavLink>)}
    </nav>
);

export default MobileNav;