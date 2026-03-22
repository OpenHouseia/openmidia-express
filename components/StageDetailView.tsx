
import React, { useState, useEffect, useContext } from 'react';
import { GtmStage } from '../types';
import Card from './common/Card';
import Button from './common/Button';
import { getAiResponse } from '../services/geminiService';
import { SparklesIcon, CheckCircleIcon, TrophyIcon } from './common/icons/Icons';
import { AppContext } from '../AppContext';

interface StageDetailViewProps {
  stage: GtmStage;
  onComplete: (stageId: string) => void;
}

const StageDetailView: React.FC<StageDetailViewProps> = ({ stage, onComplete }) => {
  const [checklistAnswers, setChecklistAnswers] = useState<Record<string, string>>({});
  const [quizAnswers, setQuizAnswers] = useState<Record<string, string>>({});
  const [aiFeedback, setAiFeedback] = useState<string>('');
  const [isLoading, setIsLoading] = useState(false);
  const { userSegment, activeProduct } = useContext(AppContext);

  useEffect(() => {
    // Reset states when the stage changes
    setChecklistAnswers({});
    setQuizAnswers({});
    setAiFeedback('');
  }, [stage]);

  const handleChecklistAnswerChange = (id: string, value: string) => {
    setChecklistAnswers(prev => ({ ...prev, [id]: value }));
  };

  const handleQuizAnswerChange = (id: string, value: string) => {
    setQuizAnswers(prev => ({ ...prev, [id]: value }));
  };

  const getAiFeedback = async () => {
    setIsLoading(true);
    setAiFeedback('');

    const checklistContent = stage.checklist.map(item => 
      `- Pergunta: "${item.question}"\n  Resposta: "${checklistAnswers[item.id] || 'Não respondeu'}"`
    ).join('\n');

    const quizContent = stage.quiz.map(item =>
      `- Pergunta: "${item.question}"\n  Resposta: "${quizAnswers[item.id] || 'Não respondeu'}"`
    ).join('\n');

    const prompt = `
      Você é um estrategista sênior do MidIA Express, focado em marketing digital e crescimento de pequenos e médios negócios no Brasil. Seu tom é de um mentor prático: direto, crítico quando necessário, mas focado em ajudar o negócio a crescer.
      O usuário está construindo o projeto "${activeProduct?.name}", descrito como "${activeProduct?.description}".
      Público-alvo: "${activeProduct?.targetAudience}".
      Segmento: "${userSegment?.name || 'Geral'}".
      
      Etapa da jornada: "${stage.title}".

      Informações do usuário:
      **CHECKLIST:**
      ${checklistContent}

      **QUIZ:**
      ${quizContent}

      **SUA TAREFA:**
      1. Análise Crítica: Avalie as respostas integrando-as ao contexto do negócio. Pontue falhas estratégicas e oportunidades de crescimento rápido.
      2. Feedback Construtivo: Forneça uma análise detalhada em 2-3 parágrafos.
      3. Desafio Prático: Proponha uma tarefa imediata e de baixo custo para validar as ideias desta etapa.

      Formate em markdown com seções claras.
    `;

    const feedback = await getAiResponse(prompt);
    setAiFeedback(feedback);
    setIsLoading(false);
  };
  
  if (!activeProduct) {
      return (
          <div className="container mx-auto p-8 text-center">
              <h2 className="text-2xl font-bold text-white">Por favor, selecione um negócio</h2>
              <p className="text-gray-400 mt-2">Vá para o Hub para selecionar ou criar um negócio para acessar a jornada de crescimento.</p>
          </div>
      )
  }

  const allChecklistAnswered = stage.checklist.every(item => checklistAnswers[item.id]?.trim());
  const allQuizAnswered = stage.quiz.every(item => quizAnswers[item.id]?.trim());
  const canGetFeedback = allChecklistAnswered && allQuizAnswered;
  const canCompleteStage = canGetFeedback && !!aiFeedback;

  return (
    <div className="container mx-auto p-4 sm:p-6 lg:p-8 animate-[fade-in_0.4s_ease-out]">
      <div className="mb-10 text-center animate-pulse">
          <div className="inline-block border-2 border-red-600 bg-red-600/10 px-6 py-2 rounded-full">
              <p className="text-red-500 font-black text-sm uppercase tracking-widest">
                  ⚡ COMPLETE AGORA PARA ACELERAR SEU MARKETING DIGITAL ⚡
              </p>
          </div>
      </div>

      <div className="flex flex-col md:flex-row justify-between items-center gap-6 mb-8">
        <div className="flex-grow">
          <h1 className="text-3xl sm:text-4xl font-black text-white">{stage.title}</h1>
          <p className="mt-2 text-lg text-gray-400 max-w-2xl">{stage.longDescription}</p>
        </div>
        <div className="flex-shrink-0 bg-white/5 border border-white/10 px-6 py-4 rounded-2xl flex flex-col items-center">
            <TrophyIcon className="w-8 h-8 text-yellow-500 mb-1"/>
            <span className="text-2xl font-black text-white">{stage.xp} XP</span>
            <span className="text-[10px] text-gray-500 uppercase font-bold tracking-widest">Recompensa</span>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        <div className="flex flex-col gap-8">
            <Card className="border-white/5 shadow-2xl">
              <h2 className="text-2xl font-bold mb-6 text-white flex items-center gap-2">
                  Checklist de Ação
                  <div className="h-1 w-12 bg-cyan-500 rounded-full"></div>
              </h2>
              <div className="space-y-6">
                {stage.checklist.map((item) => {
                  const isAnswered = checklistAnswers[item.id]?.trim();
                  return (
                    <div key={item.id} className="group">
                      <label htmlFor={`checklist-${item.id}`} className="flex items-start mb-3 font-semibold text-gray-300 group-focus-within:text-cyan-400 transition-colors">
                        <div className={`mt-1 flex-shrink-0 w-6 h-6 border-2 rounded-md mr-3 flex items-center justify-center transition-all ${isAnswered ? 'bg-cyan-500 border-cyan-500' : 'border-white/20'}`}>
                            {isAnswered && <CheckCircleIcon className="w-4 h-4 text-black font-bold"/>}
                        </div>
                        {item.question}
                      </label>
                      <textarea
                        id={`checklist-${item.id}`}
                        rows={3}
                        value={checklistAnswers[item.id] || ''}
                        onChange={(e) => handleChecklistAnswerChange(item.id, e.target.value)}
                        className="w-full p-4 bg-gray-900/40 border border-white/10 rounded-xl focus:ring-2 focus:ring-cyan-500 focus:border-cyan-500 focus:bg-gray-900/60 transition-all outline-none text-white placeholder-gray-600"
                        placeholder="Escreva sua resposta estratégica..."
                      />
                    </div>
                  );
                })}
              </div>
            </Card>
        </div>

        <div className="flex flex-col gap-8">
            <Card className="border-white/5 shadow-2xl">
              <h2 className="text-2xl font-bold mb-6 text-white flex items-center gap-2">
                  Desafio de Maestria
                  <div className="h-1 w-12 bg-pink-500 rounded-full"></div>
              </h2>
              {stage.quiz.map((q) => (
                <div key={q.id}>
                  <label htmlFor={`quiz-${q.id}`} className="block mb-3 font-semibold text-gray-300">{q.question}</label>
                  <textarea
                    id={`quiz-${q.id}`}
                    rows={4}
                    value={quizAnswers[q.id] || ''}
                    onChange={(e) => handleQuizAnswerChange(q.id, e.target.value)}
                    className="w-full p-4 bg-gray-900/40 border border-white/10 rounded-xl focus:ring-2 focus:ring-pink-500 focus:border-pink-500 focus:bg-gray-900/60 transition-all outline-none text-white placeholder-gray-600"
                    placeholder="Sua decisão final para esta etapa..."
                  ></textarea>
                </div>
              ))}
            </Card>
             <Card className="border-pink-500/20 bg-pink-500/5">
                <h2 className="text-2xl font-bold mb-4 text-white">Auditoria do Mentor IA</h2>
                <Button onClick={getAiFeedback} disabled={isLoading || !canGetFeedback} className="w-full py-4 mb-4 text-lg font-black uppercase tracking-tighter">
                    <SparklesIcon className="w-6 h-6"/>
                    {isLoading ? 'Auditando...' : 'Pedir Auditoria do Mentor'}
                </Button>
                {!canGetFeedback && <p className="text-center text-[10px] text-gray-500 uppercase tracking-widest font-black">Preencha tudo para liberar a auditoria.</p>}
                 {aiFeedback && (
                    <div className="mt-4 p-6 bg-black/40 border border-pink-500/30 rounded-xl animate-[slide-up_0.3s_ease-out]">
                      <div className="prose prose-sm prose-invert text-gray-300 max-w-none" dangerouslySetInnerHTML={{ __html: aiFeedback.replace(/\n/g, '<br />') }} />
                    </div>
                )}
            </Card>
        </div>
      </div>

      <div className="mt-12 text-center">
        <Button 
          variant="secondary"
          onClick={() => onComplete(stage.id)}
          disabled={!canCompleteStage}
          className="w-full sm:w-auto px-12 py-5 text-xl font-black bg-gradient-to-r from-pink-600 to-purple-700 hover:from-pink-500 hover:to-purple-600 border-none shadow-xl shadow-pink-600/20 active:scale-95 transition-all"
        >
          {stage.isCompleted ? 'CONCLUÍDO ✨' : 'FINALIZAR E GANHAR ' + stage.xp + ' XP'}
        </Button>
        {!canCompleteStage && <p className="text-sm mt-4 text-gray-500 font-bold italic uppercase tracking-widest">Finalize a auditoria para avançar no ranking empreendedor.</p>}
      </div>
    </div>
  );
};

export default StageDetailView;
