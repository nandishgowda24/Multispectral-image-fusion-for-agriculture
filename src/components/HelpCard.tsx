import React from 'react';

interface HelpCardProps {
  icon: string;
  question: string;
  answer: string;
}

export const HelpCard: React.FC<HelpCardProps> = ({
  icon,
  question,
  answer
}) => {
  return (
    <div className="bg-white rounded-3xl p-6 border-2 border-gray-100 shadow-farmer space-y-2.5">
      <div className="flex items-center gap-3">
        <span className="text-2xl">{icon}</span>
        <h4 className="text-lg font-bold text-gray-900">{question}</h4>
      </div>
      <p className="text-sm text-gray-600 leading-relaxed pl-10">
        {answer}
      </p>
    </div>
  );
};
