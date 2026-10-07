import React, { useState } from 'react';
import { Card } from '../components/ui/Card';
import { Button } from '../components/ui/Button';
import { DefenseCard } from '../components/recommendations/RecommendationCard';
import { useLocalStorage } from '../hooks/useLocalStorage';

const WhatIfPage: React.FC = () => {
    const [selectedDefenses, setSelectedDefenses] = useLocalStorage<string[]>('selectedDefenses', []);
    const [comparisonResults, setComparisonResults] = useState<any>(null);

    const handleDefenseSelection = (defense: string) => {
        setSelectedDefenses(prev => {
            if (prev.includes(defense)) {
                return prev.filter(item => item !== defense);
            }
            return [...prev, defense];
        });
    };

    const handleCompareScenarios = () => {
        // Mock comparison logic
        const results = {
            before: {
                riskScore: 72,
                attackPaths: 7,
                criticalPaths: 2,
            },
            after: {
                riskScore: 31,
                attackPaths: 3,
                criticalPaths: 0,
            },
        };
        setComparisonResults(results);
    };

    return (
        <div className="p-4">
            <h1 className="text-2xl font-bold text-white">What-If Defense Analysis</h1>
            <p className="text-gray-400">Compare how defensive actions could change simulated attack paths.</p>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-4">
                {['Disable compromised account', 'Block suspicious IP', 'Revoke active sessions', 'Isolate endpoint', 'Restrict internal access', 'Require MFA', 'Block suspicious process'].map(action => (
                    <DefenseCard
                        key={action}
                        action={action}
                        onSelect={() => handleDefenseSelection(action)}
                        selected={selectedDefenses.includes(action)}
                    />
                ))}
            </div>
            <Button onClick={handleCompareScenarios} className="mt-4">COMPARE SCENARIOS</Button>
            {comparisonResults && (
                <div className="mt-6">
                    <h2 className="text-xl font-semibold text-white">Comparison Results</h2>
                    <div className="bg-gray-800 p-4 rounded-lg">
                        <h3 className="text-lg text-red-500">Before</h3>
                        <p>Risk Score: {comparisonResults.before.riskScore}</p>
                        <p>Attack Paths: {comparisonResults.before.attackPaths}</p>
                        <p>Critical Paths: {comparisonResults.before.criticalPaths}</p>
                        <h3 className="text-lg text-green-500">After</h3>
                        <p>Risk Score: {comparisonResults.after.riskScore}</p>
                        <p>Attack Paths: {comparisonResults.after.attackPaths}</p>
                        <p>Critical Paths: {comparisonResults.after.criticalPaths}</p>
                    </div>
                </div>
            )}
        </div>
    );
};

export default WhatIfPage;