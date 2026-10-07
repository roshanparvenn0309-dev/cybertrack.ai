import React from 'react';
import { Navigate, Route, Routes, useLocation } from 'react-router-dom';
import Layout from '../components/layout/Layout';
import LoginPage from '../pages/LoginPage';
import { useAuth } from '../context/AuthContext';
import DashboardPage from '../pages/DashboardPage';
import InvestigationsPage from '../pages/InvestigationsPage';
import InvestigationDetailPage from '../pages/InvestigationDetailPage';
import EvidencePage from '../pages/EvidencePage';
import TimelinePage from '../pages/TimelinePage';
import AttackGraphPage from '../pages/AttackGraphPage';
import SimulatorPage from '../pages/SimulatorPage';
import WhatIfPage from '../pages/WhatIfPage';
import RecommendationsPage from '../pages/RecommendationsPage';
import ReportsPage from '../pages/ReportsPage';
import AuditLogPage from '../pages/AuditLogPage';
import GovernancePage from '../pages/GovernancePage';
import SettingsPage from '../pages/SettingsPage';

const RequireAuth: React.FC<{ children: React.ReactNode }> = ({ children }) => {
    const { user } = useAuth();
    const location = useLocation();

    return user ? <>{children}</> : <Navigate to="/login" replace state={{ from: location.pathname }} />;
};

const AppRoutes: React.FC = () => {
    const { user } = useAuth();

    return (
        <Routes>
            <Route path="/login" element={user ? <Navigate to="/dashboard" replace /> : <LoginPage />} />
            <Route element={<RequireAuth><Layout /></RequireAuth>}>
                <Route path="/" element={<Navigate to="/dashboard" replace />} />
                <Route path="/dashboard" element={<DashboardPage />} />
                <Route path="/investigations" element={<InvestigationsPage />} />
                <Route path="/investigations/:id" element={<InvestigationDetailPage />} />
                <Route path="/evidence" element={<EvidencePage />} />
                <Route path="/timeline" element={<TimelinePage />} />
                <Route path="/attack-graph" element={<AttackGraphPage />} />
                <Route path="/simulator" element={<SimulatorPage />} />
                <Route path="/what-if" element={<WhatIfPage />} />
                <Route path="/recommendations" element={<RecommendationsPage />} />
                <Route path="/reports" element={<ReportsPage />} />
                <Route path="/audit" element={<AuditLogPage />} />
                <Route path="/governance" element={<GovernancePage />} />
                <Route path="/settings" element={<SettingsPage />} />
            </Route>
            <Route path="*" element={<Navigate to="/dashboard" replace />} />
        </Routes>
    );
};

export default AppRoutes;