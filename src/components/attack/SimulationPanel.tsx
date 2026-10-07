import React, { useState } from 'react';
import { Button } from '../ui/Button';
import { SimulationPath } from '../../types/simulation';

export const SimulationPanel: React.FC = () => {
    const [simulationResults, setSimulationResults] = useState<SimulationPath[]>([]);
    const [loading, setLoading] = useState(false);

    const runSimulation = () => {
        setLoading(true);
        // Simulate fetching data
        setTimeout(() => {
            const mockResults: SimulationPath[] = [
                {
                    path: 'Compromised Account → Internal Server → Application Server → Database',
                    probability: 64,
                    risk: 'HIGH',
                    impact: 'Potential sensitive-data exposure',
                },
                {
                    path: 'Compromised Account → File Server → Sensitive Files',
                    probability: 23,
                    risk: 'MEDIUM',
                    impact: 'Possible data leak',
                },
                {
                    path: 'Compromised Account → Privileged Account → Domain Controller',
                    probability: 13,
                    risk: 'CRITICAL',
                    impact: 'Severe data breach',
                },
            ];
            setSimulationResults(mockResults);
            setLoading(false);
        }, 2000);
    };

    return (
        <div className="p-4 bg-gray-800 rounded-lg shadow-md">
            <h2 className="text-xl text-white mb-4">Future Attack Simulation</h2>
            <p className="text-gray-400 mb-4">Explore plausible next-step attack paths based on current evidence.</p>
            <Button onClick={runSimulation} disabled={loading}>
                {loading ? 'Running Simulation...' : 'Run Simulation'}
            </Button>
            {simulationResults.length > 0 && (
                <div className="mt-4">
                    <h3 className="text-lg text-white">Simulation Results</h3>
                    <ul className="list-disc list-inside">
                        {simulationResults.map((result, index) => (
                            <li key={index} className="text-gray-300">
                                <strong>Path:</strong> {result.path} | <strong>Probability:</strong> {result.probability}% | <strong>Risk:</strong> {result.risk} | <strong>Impact:</strong> {result.impact}
                            </li>
                        ))}
                    </ul>
                </div>
            )}
        </div>
    );
};

export default SimulationPanel;