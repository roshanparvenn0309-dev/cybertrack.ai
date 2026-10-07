import { mockData } from '../context/mockData';

export const fetchTimelineEvents = async () => mockData.timelineEvents;

export const getAttackGraphData = (selectedInvestigation: any) => ({
  nodes: [
    { id: 'entry', label: selectedInvestigation?.primaryAccount || 'Entry' },
    { id: 'pivot', label: selectedInvestigation?.affectedAssets?.toString?.() || 'Pivot' },
  ],
  edges: [
    { from: 'entry', to: 'pivot' },
  ],
});
