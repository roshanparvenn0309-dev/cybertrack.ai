import React from 'react';
import { NodeData } from '../../types/ui';

interface NodeDetailsPanelProps {
  nodeData: NodeData | null;
  onClose: () => void;
}

const NodeDetailsPanel: React.FC<NodeDetailsPanelProps> = ({ nodeData, onClose }) => {
  if (!nodeData) {
    return null;
  }

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex justify-center items-center z-50">
      <div className="bg-gray-800 rounded-lg p-6 w-96">
        <h2 className="text-white text-lg font-semibold mb-4">Node Details</h2>
        <div className="text-gray-300 mb-2">
          <strong>Name:</strong> {nodeData.name}
        </div>
        <div className="text-gray-300 mb-2">
          <strong>Type:</strong> {nodeData.type}
        </div>
        <div className="text-gray-300 mb-2">
          <strong>Risk:</strong> {nodeData.risk}
        </div>
        <div className="text-gray-300 mb-2">
          <strong>Status:</strong> {nodeData.status}
        </div>
        <button
          className="mt-4 bg-red-600 text-white py-2 px-4 rounded hover:bg-red-500"
          onClick={onClose}
        >
          Close
        </button>
      </div>
    </div>
  );
};

export default NodeDetailsPanel;