import React, { useState } from 'react';
import ChatQuestionList from './ChatQuestionList';

const AiAssistantPanel: React.FC = () => {
    const [isOpen, setIsOpen] = useState(false);

    const togglePanel = () => {
        setIsOpen(!isOpen);
    };

    return (
        <div className={`fixed right-0 top-1/4 w-80 bg-gray-800 text-white shadow-lg transition-transform ${isOpen ? 'translate-x-0' : 'translate-x-full'}`}>
            <button onClick={togglePanel} className="absolute top-2 left-2 text-red-500">
                {isOpen ? 'Close' : 'Open'} Assistant
            </button>
            {isOpen && (
                <div className="p-4">
                    <h2 className="text-lg font-semibold">Investigation Assistant</h2>
                    <p className="text-sm mb-4">Ask me anything about the investigation.</p>
                    <ChatQuestionList />
                </div>
            )}
        </div>
    );
};

export default AiAssistantPanel;