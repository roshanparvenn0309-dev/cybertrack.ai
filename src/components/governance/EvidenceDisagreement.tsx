import React from 'react';

interface Finding {
    title: string;
    confidence: number;
}

const EvidenceDisagreement: React.FC = () => {
    const findingA: Finding = {
        title: "Activity may represent legitimate administrator behavior.",
        confidence: 61,
    };

    const findingB: Finding = {
        title: "Login source and timing indicate possible account compromise.",
        confidence: 74,
    };

    const finalStatus = "INCONCLUSIVE";

    return (
        <div className="p-4 bg-gray-800 rounded-lg shadow-md">
            <h2 className="text-xl font-semibold text-white">Evidence Disagreement</h2>
            <div className="mt-4">
                <h3 className="text-lg text-white">Finding A:</h3>
                <p className="text-gray-300">{findingA.title}</p>
                <p className="text-gray-400">Confidence: {findingA.confidence}%</p>
            </div>
            <div className="mt-4">
                <h3 className="text-lg text-white">Finding B:</h3>
                <p className="text-gray-300">{findingB.title}</p>
                <p className="text-gray-400">Confidence: {findingB.confidence}%</p>
            </div>
            <div className="mt-4">
                <h3 className="text-lg text-white">Final Status:</h3>
                <p className="text-red-500">{finalStatus}</p>
            </div>
            <div className="mt-4">
                <h3 className="text-lg text-white">Supporting Evidence</h3>
                <p className="text-gray-300">Details about supporting evidence...</p>
            </div>
            <div className="mt-4">
                <h3 className="text-lg text-white">Contradicting Evidence</h3>
                <p className="text-gray-300">Details about contradicting evidence...</p>
            </div>
            <div className="mt-4">
                <h3 className="text-lg text-white">Required Additional Evidence</h3>
                <p className="text-gray-300">Details about required additional evidence...</p>
            </div>
        </div>
    );
};

export default EvidenceDisagreement;