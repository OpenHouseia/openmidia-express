
import React, { useState } from 'react';
import { MarketSegment } from '../types';
import { MARKET_SEGMENTS } from '../constants';
import Card from './common/Card';
import Button from './common/Button';
import { SparklesIcon } from './common/icons/Icons';

interface SegmentSelectorProps {
  onSelectSegment: (segment: MarketSegment) => void;
}

const SegmentSelector: React.FC<SegmentSelectorProps> = ({ onSelectSegment }) => {
  const [selectedSegment, setSelectedSegment] = useState<MarketSegment | null>(null);

  return (
    <div className="min-h-screen flex items-center justify-center p-4 bg-gradient-to-br from-[#0D001F] via-[#100130] to-[#250354]">
      <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] opacity-5"></div>
      <Card className="max-w-4xl w-full text-center shadow-2xl border-cyan-400/20 relative overflow-hidden">
        <div className="absolute -top-1/2 -left-1/2 w-[200%] h-[200%] bg-gradient-to-br from-purple-600/20 via-transparent to-cyan-600/20 animate-[spin_10s_linear_infinite]"></div>
        <div className="relative z-10">
          <SparklesIcon className="h-12 w-12 text-cyan-300 mx-auto mb-4"/>
          <h1 className="text-3xl sm:text-4xl font-extrabold text-white mb-2">Bem-vindo ao Momentum AI</h1>
          <p className="text-base sm:text-lg text-gray-300 mb-8">Sua agência de marketing digital anabolizada por IA. <br/>Para começar, selecione o segmento de mercado da sua startup.</p>
          
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 mb-8">
            {MARKET_SEGMENTS.map((segment) => {
              const Icon = segment.icon;
              const isSelected = selectedSegment?.id === segment.id;
              return (
                <button
                  key={segment.id}
                  onClick={() => setSelectedSegment(segment)}
                  className={`p-6 rounded-xl border-2 text-left transition-all duration-300 transform hover:-translate-y-1 group ${
                    isSelected 
                      ? 'border-cyan-400 bg-cyan-500/10 shadow-cyan-500/20 shadow-lg' 
                      : 'border-white/10 bg-white/5 hover:border-cyan-400/50'
                  }`}
                >
                  <Icon className={`h-8 w-8 mb-3 transition-colors ${isSelected ? 'text-cyan-300' : 'text-gray-400 group-hover:text-cyan-300'}`} />
                  <h3 className="font-bold text-lg text-white">{segment.name}</h3>
                  <p className="text-sm text-gray-400">{segment.description}</p>
                </button>
              );
            })}
          </div>

          <Button 
            onClick={() => selectedSegment && onSelectSegment(selectedSegment)}
            disabled={!selectedSegment}
            className="w-full sm:w-auto text-lg"
          >
            Iniciar sua Jornada
          </Button>
        </div>
      </Card>
    </div>
  );
};

export default SegmentSelector;
