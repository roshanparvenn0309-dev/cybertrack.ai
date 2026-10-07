import React from 'react';
import RecommendationCard from '../components/recommendations/RecommendationCard';
import { recommendationsData } from '../context/mockData';

const RecommendationsPage: React.FC = () => {
    return (
        <div className="p-4">
            <h1 className="text-2xl font-bold text-white">Recommended Defensive Actions</h1>
            <div className="mt-4 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                {recommendationsData.map((recommendation) => (
                    <RecommendationCard key={recommendation.id} recommendation={recommendation} />
                ))}
            </div>
        </div>
    );
};

export default RecommendationsPage;