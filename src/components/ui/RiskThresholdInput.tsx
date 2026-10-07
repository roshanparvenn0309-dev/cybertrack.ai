import React from 'react';

interface RiskThresholdInputProps {
  value: number;
  onChange: (value: number) => void;
}

export const RiskThresholdInput: React.FC<RiskThresholdInputProps> = ({ value, onChange }) => {
  return (
    <div>
      <label className="text-gray-300">Risk Threshold: {value}%</label>
      <input
        type="range"
        min={0}
        max={100}
        value={value}
        onChange={(e) => onChange(Number(e.target.value))}
        className="w-full"
      />
    </div>
  );
};

export default RiskThresholdInput;
