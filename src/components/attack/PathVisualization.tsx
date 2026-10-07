import React from 'react';
import { useSimulationResults } from '../../context/data';
import { Path } from '../../types/simulation';

export const PathVisualization: React.FC = () => {
    const { simulationResults } = useSimulationResults();

    return (
        <div className="p-4 bg-gray-800 rounded-lg shadow-lg">
            <h2 className="text-xl font-semibold text-white">Attack Path Visualization</h2>
            <div className="mt-4">
                {simulationResults.paths.map((path: Path, index: number) => (
                    <div key={index} className="mb-4 p-3 border border-gray-600 rounded">
                        <h3 className="text-lg text-blue-400">Path {index + 1}</h3>
                        <p className="text-white">Probability: {path.probability}%</p>
                        <p className="text-white">Risk: {path.risk}</p>
                        <p className="text-white">Impact: {path.impact}</p>
                        <p className="text-white">Reasoning: {path.reasoning}</p>
                        <p className="text-white">Related Evidence: {(path.relatedEvidence ?? []).join(', ')}</p>
                    </div>
                ))}
            </div>
        </div>
    );
};

export default PathVisualization;