import React, { useState } from 'react';
import { SimulationPanel } from '../components/attack/SimulationPanel';
import { PathVisualization } from '../components/attack/PathVisualization';
import { RiskThresholdInput } from '../components/ui/RiskThresholdInput';
import { Button } from '../components/ui/Button';

const SimulatorPage: React.FC = () => {
    const [simulationResults, setSimulationResults] = useState<any[]>([]);
    const [riskThreshold, setRiskThreshold] = useState<number>(70);
    const [simulationDepth, setSimulationDepth] = useState<number>(3);
    const [isSimulationRunning, setIsSimulationRunning] = useState<boolean>(false);

    const runSimulation = () => {
        setIsSimulationRunning(true);
        // Simulate fetching data and setting results
        setTimeout(() => {
            const mockResults = [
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
                    impact: 'Data exposure risk',
                },
                {
                    path: 'Compromised Account → Privileged Account → Domain Controller',
                    probability: 13,
                    risk: 'CRITICAL',
                    impact: 'Severe data breach risk',
                },
            ];
            setSimulationResults(mockResults);
            setIsSimulationRunning(false);
        }, 2000);
    };

    return (
        <div className="p-4">
            <h1 className="text-2xl font-bold text-white">Future Attack Simulator</h1>
            <p className="text-gray-400">Explore plausible next-step attack paths based on current evidence.</p>
            <div className="mt-4">
                <RiskThresholdInput
                    value={riskThreshold}
                    onChange={setRiskThreshold}
                />
                <div className="mt-2">
                    <label className="text-gray-300">Simulation Depth:</label>
                    <input
                        type="number"
                        value={simulationDepth}
                        onChange={(e) => setSimulationDepth(Number(e.target.value))}
                        className="ml-2 p-1 rounded"
                    />
                </div>
                <Button onClick={runSimulation} disabled={isSimulationRunning}>
                    {isSimulationRunning ? 'Running Simulation...' : 'Run Simulation'}
                </Button>
            </div>
            {simulationResults.length > 0 && (
                <div className="mt-6">
                    <h2 className="text-xl font-semibold text-white">Simulation Results</h2>
                    {simulationResults.map((result, index) => (
                        <PathVisualization key={index} result={result} />
                    ))}
                </div>
            )}
        </div>
    );
};

export default SimulatorPage;