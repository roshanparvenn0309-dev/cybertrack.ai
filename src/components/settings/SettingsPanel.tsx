import React, { useState } from 'react';

interface Settings {
    analystName: string;
    email: string;
    emailAlerts: boolean;
    criticalAlerts: boolean;
    weeklyDigest: boolean;
    defaultRiskThreshold: number;
    simulationDepth: number;
}

const defaultSettings: Settings = {
    analystName: 'Vishali Patel',
    email: 'vishali.patel@northstar.example',
    emailAlerts: true,
    criticalAlerts: true,
    weeklyDigest: false,
    defaultRiskThreshold: 70,
    simulationDepth: 3,
};

const loadSettings = (): Settings => {
    try {
        return { ...defaultSettings, ...JSON.parse(localStorage.getItem('cybertrace-settings') ?? '{}') };
    } catch {
        return defaultSettings;
    }
};

const SettingsPanel: React.FC = () => {
    const [settings, setSettings] = useState<Settings>(loadSettings);
    const [saved, setSaved] = useState(false);

    const updateSetting = <K extends keyof Settings>(key: K, value: Settings[K]) => {
        setSettings((current) => ({ ...current, [key]: value }));
        setSaved(false);
    };

    const saveSettings = (event: React.FormEvent<HTMLFormElement>) => {
        event.preventDefault();
        localStorage.setItem('cybertrace-settings', JSON.stringify(settings));
        setSaved(true);
    };

    return (
        <form className="settings-grid" onSubmit={saveSettings}>
            <section className="surface settings-section"><div className="settings-section-heading"><span className="panel-eyebrow">ACCOUNT</span><h2>Analyst profile</h2><p>Profile details used in incident records and audit history.</p></div><div className="settings-fields"><label>Display name<input value={settings.analystName} onChange={(event) => updateSetting('analystName', event.target.value)} /></label><label>Work email<input type="email" value={settings.email} onChange={(event) => updateSetting('email', event.target.value)} /></label></div></section>
            <section className="surface settings-section"><div className="settings-section-heading"><span className="panel-eyebrow">ALERTING</span><h2>Notifications</h2><p>Choose which security updates reach your inbox.</p></div><div className="settings-switches">{([['emailAlerts', 'Investigation updates', 'When a case is assigned or its status changes.'], ['criticalAlerts', 'Critical threat alerts', 'Immediate notification for critical severity events.'], ['weeklyDigest', 'Weekly activity summary', 'A weekly overview of investigations and response metrics.']] as const).map(([key, title, description]) => <label className="settings-switch-row" key={key}><span><strong>{title}</strong><small>{description}</small></span><input type="checkbox" checked={settings[key]} onChange={(event) => updateSetting(key, event.target.checked)} /></label>)}</div></section>
            <section className="surface settings-section"><div className="settings-section-heading"><span className="panel-eyebrow">ANALYSIS</span><h2>Simulation defaults</h2><p>Starting values for future attack simulations.</p></div><div className="settings-fields settings-numeric"><label>Risk threshold<span className="settings-range-value">{settings.defaultRiskThreshold}%</span><input type="range" min="10" max="100" step="5" value={settings.defaultRiskThreshold} onChange={(event) => updateSetting('defaultRiskThreshold', Number(event.target.value))} /></label><label>Maximum path depth<input type="number" min="1" max="10" value={settings.simulationDepth} onChange={(event) => updateSetting('simulationDepth', Number(event.target.value))} /></label></div></section>
            <div className="settings-save-row"><span aria-live="polite">{saved ? 'Settings saved.' : 'Changes are saved when you select Save settings.'}</span><button type="submit" className="primary-action">Save settings</button></div>
        </form>
    );
};

export default SettingsPanel;