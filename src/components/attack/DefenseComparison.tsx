import React from 'react';

const DefenseComparison: React.FC = () => {
    const beforeData = {
        riskScore: 72,
        attackPaths: 7,
        criticalPaths: 2,
    };

    const afterData = {
        riskScore: 31,
        attackPaths: 3,
        criticalPaths: 0,
    };

    return (
        <div className="p-4 bg-gray-800 rounded-lg shadow-md">
            <h2 className="text-xl font-semibold text-white">Defense Comparison</h2>
            <div className="mt-4 grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="bg-gray-700 p-4 rounded-lg">
                    <h3 className="text-lg font-medium text-red-500">Before Defense Actions</h3>
                    <p className="text-white">Risk Score: {beforeData.riskScore}</p>
                    <p className="text-white">Attack Paths: {beforeData.attackPaths}</p>
                    <p className="text-white">Critical Paths: {beforeData.criticalPaths}</p>
                </div>
                <div className="bg-gray-700 p-4 rounded-lg">
                    <h3 className="text-lg font-medium text-green-500">After Defense Actions</h3>
                    <p className="text-white">Risk Score: {afterData.riskScore}</p>
                    <p className="text-white">Attack Paths: {afterData.attackPaths}</p>
                    <p className="text-white">Critical Paths: {afterData.criticalPaths}</p>
                </div>
            </div>
            <div className="mt-6">
                <h4 className="text-lg font-medium text-white">Comparison Summary</h4>
                <p className="text-white">The implemented defense actions significantly reduced the risk score and the number of attack paths.</p>
            </div>
        </div>
    );
};

export default DefenseComparison;