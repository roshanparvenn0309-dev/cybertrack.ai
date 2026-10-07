import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { ChevronUp, LogOut, UserRound } from 'lucide-react';
import { useAuth } from '../../context/AuthContext';

interface AccountMenuProps {
    compact?: boolean;
}

const AccountMenu: React.FC<AccountMenuProps> = ({ compact = false }) => {
    const { user, signOut } = useAuth();
    const [isOpen, setIsOpen] = useState(false);
    const navigate = useNavigate();
    const name = user?.name ?? 'Security analyst';
    const initials = name
        .split(/\s+/)
        .filter(Boolean)
        .slice(0, 2)
        .map((part) => part[0])
        .join('')
        .toUpperCase();

    const handleSignOut = () => {
        signOut();
        navigate('/login', { replace: true });
    };

    return (
        <div className={`account-menu${compact ? ' account-menu-compact' : ''}`}>
            {isOpen && (
                <div className="profile-menu" role="menu" aria-label="Account options">
                    <span className="profile-menu-name">{name}</span>
                    {user?.email && <span className="profile-menu-email">{user.email}</span>}
                    <span className="profile-menu-role">{user?.role ?? 'Security analyst'}</span>
                    <button className="profile-signout" type="button" role="menuitem" onClick={handleSignOut}>
                        <LogOut size={15} /> Sign out
                    </button>
                </div>
            )}
            <button
                className={`analyst-profile${compact ? ' account-trigger-compact' : ''}`}
                type="button"
                aria-expanded={isOpen}
                aria-haspopup="menu"
                aria-label={`Account menu for ${name}`}
                onClick={() => setIsOpen((open) => !open)}
            >
                <span className="analyst-avatar">{initials || 'SA'}</span>
                <span className="analyst-info">
                    <span className="analyst-name">{name}</span>
                    <span className="analyst-role">{user?.role ?? 'Security analyst'}</span>
                </span>
                {compact ? <UserRound className="compact-user-icon" size={16} /> : <ChevronUp className="profile-chevron" size={15} />}
            </button>
        </div>
    );
};

export default AccountMenu;
