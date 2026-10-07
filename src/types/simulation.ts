export interface Path {
    path?: string[] | string;
    probability: number | string;
    risk: 'LOW' | 'MEDIUM' | 'HIGH' | 'CRITICAL' | string;
    impact: string;
    reasoning?: string;
    relatedEvidence?: string[];
}

export interface SimulationPath {
    path: string[] | string;
    probability: number | string;
    risk: 'LOW' | 'MEDIUM' | 'HIGH' | 'CRITICAL' | string;
    impact: string;
}

export interface SimulationResult {
    paths: SimulationPath[];
    totalPossiblePaths: number;
    highestRisk: 'LOW' | 'MEDIUM' | 'HIGH' | 'CRITICAL';
    highestProbability: number;
    potentialImpact: string;
}

export interface DefenseAction {
    action: string;
    expectedEffect: string;
    isSelected: boolean;
}

export interface WhatIfDefenseAnalysis {
    before: {
        riskScore: number;
        attackPaths: number;
        criticalPaths: number;
    };
    after: {
        riskScore: number;
        attackPaths: number;
        criticalPaths: number;
    };
    defenseActions: DefenseAction[];
}