import React from 'react';

const questions = [
  "What happened first?",
  "Which account appears compromised?",
  "What evidence supports this finding?",
  "What could happen next?",
  "Which defense reduces risk the most?"
];

const ChatQuestionList: React.FC = () => {
  return (
    <div className="p-4 bg-gray-800 rounded-lg shadow-md">
      <h2 className="text-lg font-semibold text-white mb-2">Suggested Questions</h2>
      <ul className="space-y-2">
        {questions.map((question, index) => (
          <li key={index} className="text-gray-300 cursor-pointer hover:text-blue-400">
            {question}
          </li>
        ))}
      </ul>
    </div>
  );
};

export default ChatQuestionList;