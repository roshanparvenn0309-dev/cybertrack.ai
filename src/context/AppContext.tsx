import React, { createContext, useContext, useState, useEffect } from 'react';
import { Investigation, Evidence, Notification, SimulationResult, Recommendation, AuditEvent } from '../types';
import { investigations as investigationData } from '../data/investigations';
import evidenceData from '../data/evidence';
import { auditEvents as auditEventData } from '../data/auditEvents';
import { recommendationsData } from './mockData';

const investigations: Investigation[] = investigationData.map((investigation) => ({
  ...investigation,
  started: investigation.created,
  summary: `Investigation into suspicious activity involving ${investigation.primaryAccount}.`,
}));

const evidenceItems: Evidence[] = evidenceData.map((evidence) => ({
  ...evidence,
  severity: evidence.severity as Evidence['severity'],
  confidence: Number.parseInt(evidence.confidence, 10),
  status: evidence.status.toUpperCase() === 'UNDER REVIEW' ? 'UNDER REVIEW' : 'VERIFIED',
  supportingEvidence: [],
  contradictingEvidence: [],
  relatedEvents: [],
}));

const initialAuditEvents: AuditEvent[] = auditEventData.map((event) => ({
  ...event,
  result: event.result as AuditEvent['result'],
}));

interface AppContextType {
  investigations: Investigation[];
  evidenceItems: Evidence[];
  selectedInvestigation: Investigation | null;
  setSelectedInvestigation: (investigation: Investigation | null) => void;
  selectedEvidence: Evidence | null;
  setSelectedEvidence: (evidence: Evidence | null) => void;
  notifications: Notification[];
  addNotification: (notification: Notification) => void;
  markAsRead: (id: string) => void;
  simulationResults: SimulationResult | null;
  setSimulationResults: (results: SimulationResult | null) => void;
  recommendations: Recommendation[];
  setRecommendations: (recommendations: Recommendation[]) => void;
  auditEvents: AuditEvent[];
  setAuditEvents: (events: AuditEvent[]) => void;
}

export const AppContext = createContext<AppContextType | undefined>(undefined);

export const AppContextProvider = AppContext.Provider;

export const AppProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [selectedInvestigation, setSelectedInvestigation] = useState<Investigation | null>(investigations[0]);
  const [selectedEvidence, setSelectedEvidence] = useState<Evidence | null>(null);
  const [notifications, setNotifications] = useState<Notification[]>([]);
  const [simulationResults, setSimulationResults] = useState<SimulationResult | null>(null);
  const [recommendations, setRecommendations] = useState<Recommendation[]>(recommendationsData);
  const [auditEvents, setAuditEvents] = useState<AuditEvent[]>(initialAuditEvents);

  const addNotification = (notification: Notification) => {
    setNotifications((prev) => [...prev, notification]);
  };

  const markAsRead = (id: string) => {
    setNotifications((prev) => prev.filter((item) => item.id !== id && item.message !== id));
  };

  useEffect(() => {
    const storedNotifications = localStorage.getItem('notifications');
    if (storedNotifications) {
      setNotifications(JSON.parse(storedNotifications));
    }
  }, []);

  useEffect(() => {
    localStorage.setItem('notifications', JSON.stringify(notifications));
  }, [notifications]);

  return (
    <AppContext.Provider
      value={{
        investigations,
        evidenceItems,
        selectedInvestigation,
        setSelectedInvestigation,
        selectedEvidence,
        setSelectedEvidence,
        notifications,
        addNotification,
        markAsRead,
        simulationResults,
        setSimulationResults,
        recommendations,
        setRecommendations,
        auditEvents,
        setAuditEvents,
      }}
    >
      {children}
    </AppContext.Provider>
  );
};

export const useAppContext = () => {
  const context = useContext(AppContext);
  if (context === undefined) {
    throw new Error('useAppContext must be used within an AppProvider');
  }
  return context;
};