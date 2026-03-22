
import React from 'react';
import { GtmStage } from '../types';
import { CheckCircleIcon, LockClosedIcon } from './common/icons/Icons';

interface GtmJourneyMapProps {
  stages: GtmStage[];
  onStageSelect: (stageId: string) => void;
}

const GtmJourneyMap: React.FC<GtmJourneyMapProps> = ({ stages, onStageSelect }) => {
  
  const getUnlockedStages = () => {
    const unlockedStages = [];
    let unlockNext = true;
    for(const stage of stages) {
        if(unlockNext) {
            unlockedStages.push({ ...stage, isLocked: false });
            unlockNext = stage.isCompleted;
        } else {
            unlockedStages.push({ ...stage, isLocked: true });
        }
    }
    return unlockedStages;
  }

  const displayStages = getUnlockedStages();

  return (
    <div className="container mx-auto p-4 sm:p-6 lg:p-8">
      <div className="text-center mb-12">
        <h1 className="text-3xl sm:text-4xl font-extrabold text-white">Sua Estratégia Go-To-Market</h1>
        <p className="mt-2 text-base sm:text-lg text-gray-400">Complete cada etapa para construir uma base sólida para o crescimento.</p>
      </div>
      
      <div className="relative">
        {/* The connecting line */}
        <div className="absolute left-1/2 -translate-x-1/2 top-5 bottom-5 w-1 bg-white/10 rounded-full hidden md:block"></div>

        <div className="space-y-12 md:space-y-0 md:grid md:grid-cols-1">
          {displayStages.map((stage, index) => {
            const isEven = index % 2 === 0;
            const alignmentClass = isEven ? 'md:justify-start' : 'md:justify-end';
            const textAlignmentClass = isEven ? 'md:text-left' : 'md:text-right';
            const connectorClass = isEven ? 'md:left-1/2 md:-ml-2.5' : 'md:right-1/2 md:-mr-2.5';
            const cardMargin = isEven ? 'md:mr-8' : 'md:ml-8';

            return (
              <div key={stage.id} className={`flex items-center w-full ${alignmentClass} relative`}>
                <div className="hidden md:block absolute top-1/2 -translate-y-1/2">
                   <div className={`h-5 w-5 rounded-full ${stage.isCompleted ? 'bg-cyan-500' : 'bg-pink-500'} border-4 border-[#0D001F] ${connectorClass}`}></div>
                </div>
                <button
                  onClick={() => !stage.isLocked && onStageSelect(stage.id)}
                  disabled={stage.isLocked}
                  className={`w-full md:w-5/12 p-6 rounded-2xl shadow-lg border border-white/10 transition-all duration-300 transform hover:-translate-y-1 disabled:opacity-60 disabled:transform-none ${cardMargin} ${
                    stage.isLocked 
                      ? 'bg-white/5 cursor-not-allowed'
                      : stage.isCompleted 
                        ? 'bg-cyan-500/10 border-cyan-500/50 hover:shadow-cyan-500/20'
                        : 'bg-white/5 hover:shadow-pink-500/20 hover:border-pink-500/50'
                  }`}
                >
                  <div className={`flex flex-col ${textAlignmentClass}`}>
                    <div className="flex items-center gap-4 w-full" style={{ flexDirection: isEven ? 'row' : 'row-reverse' }}>
                      <div className={`text-4xl font-black ${stage.isCompleted ? 'text-cyan-400' : 'text-pink-400'}`}>{`0${index + 1}`}</div>
                      <div className={`flex-grow ${textAlignmentClass}`}>
                        <h3 className="text-xl font-bold text-white">{stage.title}</h3>
                        <p className="text-gray-400">{stage.description}</p>
                      </div>
                      <div className="flex-shrink-0">
                        {stage.isLocked ? (
                          <LockClosedIcon className="h-8 w-8 text-gray-500" />
                        ) : stage.isCompleted ? (
                          <CheckCircleIcon className="h-8 w-8 text-cyan-500" />
                        ) : (
                          <div className="h-8 w-8 rounded-full border-2 border-pink-500 flex items-center justify-center">
                            <div className="h-4 w-4 rounded-full bg-pink-500 animate-pulse"></div>
                          </div>
                        )}
                      </div>
                    </div>
                  </div>
                </button>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};

export default GtmJourneyMap;
