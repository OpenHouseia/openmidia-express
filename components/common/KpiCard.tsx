
import React from 'react';

interface KpiCardProps {
  title: string;
  value: string;
  description: string;
  trend?: 'up' | 'down' | 'neutral';
}

const TrendIcon: React.FC<{ trend: KpiCardProps['trend'] }> = ({ trend }) => {
  if (trend === 'up') {
    return <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 text-green-400" viewBox="0 0 20 20" fill="currentColor"><path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-8.707l-3-3a1 1 0 00-1.414 0l-3 3a1 1 0 001.414 1.414L9 9.414V13a1 1 0 102 0V9.414l1.293 1.293a1 1 0 001.414-1.414z" clipRule="evenodd" /></svg>;
  }
  if (trend === 'down') {
    return <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 text-red-400" viewBox="0 0 20 20" fill="currentColor"><path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm-3.707-9.293l3 3a1 1 0 001.414 0l3-3a1 1 0 00-1.414-1.414L11 10.586V7a1 1 0 10-2 0v3.586L7.707 9.293a1 1 0 00-1.414 1.414z" clipRule="evenodd" /></svg>;
  }
  return <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 text-gray-400" viewBox="0 0 20 20" fill="currentColor"><path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zM9 9a1 1 0 011-1h.01a1 1 0 110 2H10a1 1 0 01-1-1zm1 5a1 1 0 100-2 1 1 0 000 2z" clipRule="evenodd" /></svg>;
};

const KpiCard: React.FC<KpiCardProps> = ({ title, value, description, trend }) => {
  return (
    <div className="bg-white/5 p-4 rounded-lg border border-white/10 flex flex-col justify-between" title={description}>
      <h3 className="text-sm font-medium text-gray-400">{title}</h3>
      <div className="flex items-center justify-between mt-1">
        <p className="text-xl sm:text-2xl font-bold text-white">{value}</p>
        <TrendIcon trend={trend} />
      </div>
    </div>
  );
};

export default KpiCard;
