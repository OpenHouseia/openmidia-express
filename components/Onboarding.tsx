
import React, { useState, useContext } from 'react';
import Card from './common/Card';
import Button from './common/Button';
import { SparklesIcon, PaintBrushIcon, MapIcon, MegaphoneIcon, BoltIcon } from './common/icons/Icons';
import { AppContext } from '../AppContext';

interface OnboardingProps {
  onComplete: () => void;
}

const Onboarding: React.FC<OnboardingProps> = ({ onComplete }) => {
  const [step, setStep] = useState(1);
  const { currentUser } = useContext(AppContext);

  const renderStepContent = () => {
    switch (step) {
      case 1:
        return (
          <>
            <div className="mb-6 relative">
              <div className="absolute inset-0 bg-cyan-600 blur-2xl opacity-20 animate-pulse"></div>
              <div className="relative border-2 border-cyan-500 bg-cyan-500/10 px-6 py-3 rounded-2xl animate-bounce">
                <p className="text-cyan-400 font-black text-xl sm:text-2xl tracking-tighter italic uppercase">
                  🚀 BEM-VINDO, {currentUser?.name?.split(' ')[0]}! 🔥
                </p>
                <p className="text-cyan-300 text-xs font-bold uppercase tracking-widest mt-1">Sua jornada de crescimento começa aqui</p>
              </div>
            </div>
            <SparklesIcon className="h-16 w-16 text-cyan-300 mx-auto mb-4" />
            <h1 className="text-3xl sm:text-4xl font-extrabold text-white mb-4">Estamos prontos, {currentUser?.username}?</h1>
            <p className="text-lg sm:text-xl text-gray-300 mb-8">O MidIA Express é sua nova agência de <strong>Marketing Digital</strong> pessoal. Vamos fazer o seu negócio crescer como nunca.</p>
          </>
        );
      case 2:
        return (
          <>
            <h1 className="text-2xl sm:text-3xl font-extrabold text-white mb-6">Foco no seu Sucesso</h1>
            <p className="text-base sm:text-lg text-gray-300 mb-8">{currentUser?.name?.split(' ')[0]}, preparamos um roteiro simples para você vender mais:</p>
            <div className="space-y-6 text-left max-w-sm mx-auto">
              <div className="flex items-center gap-4 group">
                <div className="bg-cyan-500/10 p-3 rounded-full group-hover:bg-cyan-500/20 transition-all"><PaintBrushIcon className="w-8 h-8 text-cyan-400" /></div>
                <div>
                  <h3 className="font-bold text-lg text-white">Marca Profissional</h3>
                  <p className="text-gray-400">Identidade visual de quem domina o mercado.</p>
                </div>
              </div>
              <div className="flex items-center gap-4 group">
                <div className="bg-pink-500/10 p-3 rounded-full group-hover:bg-pink-500/20 transition-all"><MapIcon className="w-8 h-8 text-pink-400" /></div>
                <div>
                  <h3 className="font-bold text-lg text-white">Estratégia Vendedora</h3>
                  <p className="text-gray-400">Onde o lucro encontra a oportunidade.</p>
                </div>
              </div>
              <div className="flex items-center gap-4 group">
                <div className="bg-yellow-500/10 p-3 rounded-full group-hover:bg-yellow-500/20 transition-all"><MegaphoneIcon className="w-8 h-8 text-yellow-400" /></div>
                <div>
                  <h3 className="font-bold text-lg text-white">Marketing Digital</h3>
                  <p className="text-gray-400">Anúncios e conteúdos que atraem clientes reais.</p>
                </div>
              </div>
            </div>
          </>
        );
      case 3:
        return (
          <>
            <div className="bg-gradient-to-r from-cyan-600 to-blue-800 p-1 rounded-xl mb-6 shadow-lg shadow-cyan-900/40">
                <div className="bg-[#0D001F] px-6 py-4 rounded-lg">
                    <p className="text-white font-bold text-lg uppercase">É hora de decolar! ⚡</p>
                    <p className="text-gray-400 text-sm">Você agora tem uma IA especialista trabalhando 24h para você.</p>
                </div>
            </div>
            <h1 className="text-2xl sm:text-3xl font-extrabold text-white mb-4">Tudo Pronto?</h1>
            <p className="text-base sm:text-lg text-gray-300 mb-8">{currentUser?.name?.split(' ')[0]}, sua jornada 5.0 começa agora. Vamos transformar o mundo com seu negócio!</p>
          </>
        );
      default:
        return null;
    }
  };

  return (
    <div className="fixed inset-0 bg-[#0D001F]/90 backdrop-blur-xl flex items-center justify-center z-[100] p-4">
      <Card className="max-w-2xl w-full text-center shadow-3xl border-cyan-400/20 relative overflow-hidden transition-all duration-500">
        <div className="absolute -top-1/2 -left-1/2 w-[200%] h-[200%] bg-gradient-to-br from-purple-600/10 via-transparent to-cyan-600/10 animate-[spin_15s_linear_infinite]"></div>
        <div className="relative z-10">
          <div className="min-h-[400px] flex flex-col justify-center items-center">
            {renderStepContent()}
          </div>
          
          <div className="flex items-center justify-between mt-8">
            <div>
              {step > 1 && (
                <Button variant="ghost" onClick={() => setStep(s => s - 1)}>
                  Voltar
                </Button>
              )}
            </div>
            
            <div className="flex items-center gap-2">
                {[1, 2, 3].map(i => (
                    <div key={i} className={`w-3 h-3 rounded-full transition-all duration-300 ${step === i ? 'bg-cyan-500 scale-125' : 'bg-white/20'}`}></div>
                ))}
            </div>

            <div>
              {step < 3 ? (
                <Button onClick={() => setStep(s => s + 1)}>
                  Continuar
                </Button>
              ) : (
                <Button onClick={onComplete} variant='primary' className="px-8 font-black">
                  VAMOS CRESCER! 🚀
                </Button>
              )}
            </div>
          </div>
        </div>
      </Card>
    </div>
  );
};

export default Onboarding;
