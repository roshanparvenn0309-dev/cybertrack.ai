import React from 'react';

const ResilienceTestPanel: React.FC = () => {
    const handleTest = (testType: string) => {
        // Logic to handle resilience test based on the selected test type
        console.log(`Running resilience test: ${testType}`);
    };

    return (
        <div className="p-4 bg-gray-800 rounded-lg shadow-md">
            <h2 className="text-xl font-semibold text-white">System Resilience Test</h2>
            <div className="mt-4">
                <button
                    className="bg-red-600 text-white px-4 py-2 rounded mr-2"
                    onClick={() => handleTest('NORMAL')}
                >
                    NORMAL
                </button>
                <button
                    className="bg-orange-600 text-white px-4 py-2 rounded mr-2"
                    onClick={() => handleTest('BUDGET EXHAUSTION')}
                >
                    BUDGET EXHAUSTION
                </button>
                <button
                    className="bg-yellow-600 text-white px-4 py-2 rounded mr-2"
                    onClick={() => handleTest('TOOL FAILURE')}
                >
                    TOOL FAILURE
                </button>
                <button
                    className="bg-red-700 text-white px-4 py-2 rounded mr-2"
                    onClick={() => handleTest('MALFORMED RESULT')}
                >
                    MALFORMED RESULT
                </button>
                <button
                    className="bg-purple-600 text-white px-4 py-2 rounded mr-2"
                    onClick={() => handleTest('UNAUTHORIZED ACTION')}
                >
                    UNAUTHORIZED ACTION
                </button>
                <button
                    className="bg-blue-600 text-white px-4 py-2 rounded mr-2"
                    onClick={() => handleTest('DUPLICATE ACTION')}
                >
                    DUPLICATE ACTION
                </button>
                <button
                    className="bg-green-600 text-white px-4 py-2 rounded"
                    onClick={() => handleTest('CONFLICTING EVIDENCE')}
                >
                    CONFLICTING EVIDENCE
                </button>
            </div>
        </div>
    );
};

export default ResilienceTestPanel;