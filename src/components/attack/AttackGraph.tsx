import React from 'react';
import { ArrowRight, CircleDot, Database, Globe2, Laptop, Server, UserRound } from 'lucide-react';
import { useAppContext } from '../../context/AppContext';

const AttackGraph: React.FC = () => {
    const { selectedInvestigation, investigations } = useAppContext();
    const investigation = selectedInvestigation ?? investigations[0];
    const firstAsset = Array.isArray(investigation?.affectedAssets) ? investigation.affectedAssets[0] : 'FIN-WS-04';
    const stages = [
        { label: 'External source', value: '185.220.101.4', type: 'source', Icon: Globe2, status: 'Observed' },
        { label: 'Compromised identity', value: investigation?.primaryAccount ?? 'Unknown account', type: 'identity', Icon: UserRound, status: 'Confirmed' },
        { label: 'Affected endpoint', value: firstAsset, type: 'endpoint', Icon: Laptop, status: 'At risk' },
        { label: 'Internal service', value: 'APP-SERVER-02', type: 'server', Icon: Server, status: 'Exposed' },
        { label: 'Sensitive target', value: 'DB-SERVER-01', type: 'database', Icon: Database, status: 'Predicted' },
    ];

    return (
        <div className="attack-graph-canvas">
            <div className="graph-summary"><span><span className="live-dot" /> ATTACK PATH · {investigation?.id ?? 'ACTIVE CASE'}</span><strong><CircleDot size={14} /> {investigation?.riskScore ?? 0} risk score</strong></div>
            <div className="attack-path" aria-label="Predicted attack path">
                {stages.map(({ label, value, type, Icon, status }, index) => <React.Fragment key={type}>
                    <article className={`attack-node node-${type}`}><div className="attack-node-icon"><Icon size={20} /></div><span className="attack-node-label">{label}</span><strong>{value}</strong><span className="attack-node-status">{status}</span></article>
                    {index < stages.length - 1 && <div className="attack-connector" aria-hidden="true"><span /><ArrowRight size={16} /></div>}
                </React.Fragment>)}
            </div>
            <div className="graph-legend"><span><i className="legend-observed" /> Observed</span><span><i className="legend-confirmed" /> Confirmed</span><span><i className="legend-predicted" /> Predicted path</span></div>
        </div>
    );
};

export default AttackGraph;