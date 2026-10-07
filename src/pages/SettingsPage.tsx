import React from 'react';
import SettingsPanel from '../components/settings/SettingsPanel';

const SettingsPage: React.FC = () => {
    return (
        <div className="flex flex-col h-full">
            <h1 className="text-white text-2xl font-semibold mb-4">Settings</h1>
            <SettingsPanel />
        </div>
    );
};

export default SettingsPage;