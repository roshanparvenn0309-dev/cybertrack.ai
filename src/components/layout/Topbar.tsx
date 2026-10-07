import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Bell, Search } from 'lucide-react';
import AccountMenu from './AccountMenu';

const Topbar: React.FC = () => {
    const [search, setSearch] = useState('');
    const navigate = useNavigate();
    const today = new Intl.DateTimeFormat('en', { weekday: 'short', month: 'short', day: 'numeric' }).format(new Date());

    const submitSearch = (event: React.FormEvent<HTMLFormElement>) => {
        event.preventDefault();
        navigate(search.trim() ? `/investigations?search=${encodeURIComponent(search.trim())}` : '/investigations');
    };

    return (
        <header className="topbar">
            <div className="topbar-context"><strong>Security operations</strong><span> / </span> Northstar Financial</div>
            <div className="topbar-tools">
                <form className="global-search" onSubmit={submitSearch} role="search">
                    <Search size={15} />
                    <input value={search} onChange={(event) => setSearch(event.target.value)} placeholder="Search cases, assets, users..." aria-label="Search investigations" />
                </form>
                <span className="topbar-divider" />
                <Link className="topbar-icon" to="/audit" aria-label="Open audit and alerts"><Bell size={16} /><span className="notification-mark" /></Link>
                <AccountMenu compact />
                <span className="topbar-date">{today}</span>
            </div>
        </header>
    );
};

export default Topbar;