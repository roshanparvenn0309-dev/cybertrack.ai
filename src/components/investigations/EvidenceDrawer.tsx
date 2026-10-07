import React from 'react';
import { useContext } from 'react';
import { AppContext } from '../../context/AppContext';
import { Evidence } from '../../types/evidence';

interface EvidenceDrawerProps {
  evidenceId: string;
  onClose: () => void;
}

const EvidenceDrawer: React.FC<EvidenceDrawerProps> = ({ evidenceId, onClose }) => {
  const { evidenceData } = useContext(AppContext);
  const evidence: Evidence | undefined = evidenceData.find(item => item.id === evidenceId);

  if (!evidence) {
    return (
      <div className="p-4">
        <h2 className="text-lg font-semibold">Evidence Not Found</h2>
        <button onClick={onClose} className="mt-4 bg-gray-700 text-white px-4 py-2 rounded">
          Close
        </button>
      </div>
    );
  }

  return (
    <div className="p-4">
      <h2 className="text-lg font-semibold">Evidence Details</h2>
      <div className="mt-2">
        <strong>Evidence ID:</strong> {evidence.id}
      </div>
      <div>
        <strong>Timestamp:</strong> {evidence.timestamp}
      </div>
      <div>
        <strong>Source:</strong> {evidence.source}
      </div>
      <div>
        <strong>Type:</strong> {evidence.type}
      </div>
      <div>
        <strong>Severity:</strong> {evidence.severity}
      </div>
      <div>
        <strong>Confidence:</strong> {evidence.confidence}%
      </div>
      <div>
        <strong>Status:</strong> {evidence.status}
      </div>
      <div className="mt-4">
        <strong>Description:</strong>
        <pre className="bg-gray-800 text-white p-2 rounded">{evidence.description}</pre>
      </div>
      <div className="mt-4">
        <strong>Raw Event:</strong>
        <pre className="bg-gray-800 text-white p-2 rounded">{evidence.rawEvent}</pre>
      </div>
      <div className="mt-4">
        <strong>Supporting Evidence:</strong>
        <ul>
          {evidence.supportingEvidence.map((item, index) => (
            <li key={index}>{item}</li>
          ))}
        </ul>
      </div>
      <div className="mt-4">
        <strong>Contradicting Evidence:</strong>
        <ul>
          {evidence.contradictingEvidence.map((item, index) => (
            <li key={index}>{item}</li>
          ))}
        </ul>
      </div>
      <div className="mt-4">
        <strong>Related Events:</strong>
        <ul>
          {evidence.relatedEvents.map((item, index) => (
            <li key={index}>{item}</li>
          ))}
        </ul>
      </div>
      <div className="mt-4">
        <strong>Analyst Notes:</strong>
        <textarea className="w-full h-24 p-2 border border-gray-600 rounded" placeholder="Add notes here..."></textarea>
      </div>
      <div className="mt-4">
        <button onClick={onClose} className="bg-gray-700 text-white px-4 py-2 rounded">
          Close
        </button>
      </div>
    </div>
  );
};

export default EvidenceDrawer;