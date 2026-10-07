import React, { createContext, useContext, useState } from 'react';
import { Investigation, Evidence, TimelineEvent, Asset, AttackNode, SimulationPath, Recommendation, AuditEvent, Notification } from '../types';

interface AppData {
  investigations: Investigation[];
  evidence: Evidence[];
  timeline: TimelineEvent[];
  assets: Asset[];
  attackNodes: AttackNode[];
  simulations: SimulationPath[];
  recommendations: Recommendation[];
  auditEvents: AuditEvent[];
  notifications: Notification[];
  simulationResults?: { paths: SimulationPath[] };
}

const initialData: AppData = {
  investigations: [],
  evidence: [],
  timeline: [],
  assets: [],
  attackNodes: [],
  simulations: [],
  recommendations: [],
  auditEvents: [],
  notifications: [],
  simulationResults: { paths: [] },
};

const DataContext = createContext<AppData>(initialData);

export const DataProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [data, setData] = useState<AppData>(initialData);

  return React.createElement(
    DataContext.Provider,
    { value: { ...data, setData } },
    children,
  );
};

export const useData = () => useContext(DataContext);

export const useSimulationResults = () => {
  const data = useContext(DataContext);
  return { simulationResults: data.simulationResults ?? { paths: [] } };
};