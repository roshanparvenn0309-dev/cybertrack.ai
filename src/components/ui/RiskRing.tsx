import React, { useEffect, useState } from 'react';

interface RiskRingProps {
  riskScore: number;
}

export const RiskRing: React.FC<RiskRingProps> = ({ riskScore }) => {
  const [riskLevel, setRiskLevel] = useState<string>('Safe');
  const [color, setColor] = useState<string>('green');

  useEffect(() => {
    if (riskScore >= 70) {
      setRiskLevel('High');
      setColor('red');
    } else if (riskScore >= 40) {
      setRiskLevel('Medium');
      setColor('orange');
    } else {
      setRiskLevel('Low');
      setColor('green');
    }
  }, [riskScore]);

  return (
    <div className={`relative flex items-center justify-center w-32 h-32 rounded-full border-4 border-${color} bg-gray-800`}>
      <div className={`flex items-center justify-center w-full h-full rounded-full text-${color}`}>
        <span className="text-xl font-bold text-white">{riskScore}</span>
      </div>
      <div className="absolute text-white text-sm">{riskLevel}</div>
    </div>
  );
};

export default RiskRing;