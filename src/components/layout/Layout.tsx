import React from 'react';
import { Outlet } from 'react-router-dom';
import Sidebar from './Sidebar';
import Topbar from './Topbar';
import MobileNav from './MobileNav';

const Layout: React.FC = () => (
    <div className="app-shell">
        <Sidebar />
        <div className="shell-main">
            <Topbar />
            <main className="shell-content"><Outlet /></main>
            <MobileNav />
        </div>
    </div>
);

export default Layout;