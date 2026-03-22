
import React, { useState, useContext } from 'react';
import Card from './common/Card';
import Button from './common/Button';
import { getAiResponse, generateImages } from '../services/geminiService';
import { SparklesIcon, TrophyIcon } from './common/icons/Icons';
import { AppContext } from '../AppContext';

interface MarcaProps {
    onOpenPricing: () => void;
}

const Marca: React.FC<MarcaProps> = ({ onOpenPricing }) => {
  const { userSegment, activeProduct, currentUser, updateProduct } = useContext(AppContext);
  const [generatedNames, setGeneratedNames] = useState<string>('');
  const [generatedSlogans, setGeneratedSlogans] = useState<string>('');
  const [logoPrompt, setLogoPrompt] = useState('');
  const [generatedLogos, setGeneratedLogos] = useState<string[]>([]);
  const [isLoadingNames, setIsLoadingNames] = useState(false);
  const [isLoadingSlogans, setIsLoadingSlogans] = useState(false);
  const [isLoadingLogos, setIsLoadingLogos] = useState(false);
  
  if (!activeProduct) {
      return (
          <div className="container mx-auto p-8 text-center">
              <h2 className="text-2xl font-bold text-white">Por favor, selecione um produto</h2>
              <p className="text-gray-400 mt-2">Vá para o Hub para selecionar ou criar um produto para começar a construir seu legado.</p>
          </div>
      )
  }

  const tier = currentUser?.tier || 'test';
  const limits = { test: 1, pro: 10, premium: 20, business: 50 };
  const currentPieces = activeProduct.pieces?.marca || 0;

  const checkLimit = () => {
    if (currentPieces >= limits[tier]) {
      onOpenPricing();
      return false;
    }
    return true;
  };

  const incrementPieces = () => {
    const updated = { 
      ...activeProduct, 
      pieces: { ...activeProduct.pieces, marca: (activeProduct.pieces?.marca || 0) + 1 } 
    };
    updateProduct(updated);
  };

  const handleGenerateNames = async () => {
    if (!checkLimit()) return;
    setIsLoadingNames(true);
    setGeneratedNames('');
    const prompt = `Gere 5 nomes de alto impacto para um negócio no segmento "${userSegment?.name}" chamado temporariamente de "${activeProduct.name}". O negócio faz: "${activeProduct.description}". Os nomes devem ser criativos, curtos e fáceis de lembrar. Apresente em uma lista numerada.`;
    const response = await getAiResponse(prompt);
    setGeneratedNames(response);
    setIsLoadingNames(false);
    incrementPieces();
  };

  const handleGenerateSlogans = async () => {
    if (!checkLimit()) return;
    setIsLoadingSlogans(true);
    setGeneratedSlogans('');
    const prompt = `Crie 3 slogans matadores para o negócio "${activeProduct.name}". Foque em transmitir confiança e o principal benefício que ele oferece: "${activeProduct.description}". Apresente em uma lista.`;
    const response = await getAiResponse(prompt);
    setGeneratedSlogans(response);
    setIsLoadingSlogans(false);
    incrementPieces();
  };

  const handleGenerateLogos = async () => {
    if (!logoPrompt) return;
    if (!checkLimit()) return;
    setIsLoadingLogos(true);
    setGeneratedLogos([]);
    const fullPrompt = `modern professional logo design for a business in the category "${userSegment?.name}" called "${activeProduct.name}", prompt: ${logoPrompt}, minimalist, high contrast, commercial style, high quality, vector style`;
    try {
        const images = await generateImages(fullPrompt);
        setGeneratedLogos(images);
        incrementPieces();
    } catch (error) {
        console.error("Failed to generate logos", error);
    }
    setIsLoadingLogos(false);
  };

  return (
    <div className="container mx-auto p-4 sm:p-6 lg:p-8 animate-[fade-in_0.4s_ease-out]">
      <div className="text-center mb-8">
          <div className="inline-block border border-pink-500/30 bg-pink-500/5 px-4 py-1 rounded-full cursor-pointer" onClick={onOpenPricing}>
              <p className="text-pink-400 text-[10px] font-black uppercase tracking-widest">
                  {tier === 'test' ? '⚠️ Versão de Teste: Assine para desbloquear mais gerações' : `🔥 Plano ${tier.toUpperCase()}: ${currentPieces}/${limits[tier]} gerações usadas`}
              </p>
          </div>
      </div>
      
      <div className="text-center mb-12">
        <h1 className="text-3xl sm:text-4xl lg:text-5xl font-black text-white">Sua Marca, <span className="text-cyan-400">Seu Legado</span></h1>
        <p className="mt-4 text-base sm:text-lg text-gray-400 max-w-2xl mx-auto">Não importa o tamanho do seu negócio hoje, sua marca é o que fará ele crescer amanhã.</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        <div className="space-y-8">
          <Card className="border-cyan-500/20 bg-cyan-500/5 relative overflow-hidden group">
            <h2 className="text-2xl font-bold mb-4 text-white">1. Identidade Única</h2>
            <p className="text-gray-400 mb-6">A IA criará nomes e frases que farão seus clientes confiarem em você logo de cara.</p>
            <div className="flex flex-col sm:flex-row gap-4">
              <Button onClick={handleGenerateNames} disabled={isLoadingNames} className="w-full">
                <SparklesIcon className="w-5 h-5"/>
                {isLoadingNames ? 'Pensando...' : 'Gerar Nomes'}
              </Button>
              <Button onClick={handleGenerateSlogans} disabled={isLoadingSlogans} variant="secondary" className="w-full">
                <SparklesIcon className="w-5 h-5"/>
                {isLoadingSlogans ? 'Criando...' : 'Gerar Slogans'}
              </Button>
            </div>
          </Card>

          {generatedNames && (
            <Card className="border-white/10 animate-[slide-up_0.3s_ease-out]">
              <h3 className="text-xl font-black text-cyan-400 mb-4 uppercase tracking-widest">Nomes Sugeridos</h3>
              <div className="prose prose-invert text-gray-300" dangerouslySetInnerHTML={{ __html: generatedNames.replace(/\n/g, '<br/>') }}></div>
            </Card>
          )}

          {generatedSlogans && (
            <Card className="border-white/10 animate-[slide-up_0.3s_ease-out]">
              <h3 className="text-xl font-black text-pink-400 mb-4 uppercase tracking-widest">Slogans Impactantes</h3>
              <div className="prose prose-invert text-gray-300 italic" dangerouslySetInnerHTML={{ __html: generatedSlogans.replace(/\n/g, '<br/>') }}></div>
            </Card>
          )}
        </div>

        <Card className="border-white/5 shadow-2xl">
          <h2 className="text-2xl font-bold mb-4 text-white">2. Sua Logo em Segundos</h2>
           <p className="text-gray-400 mb-4">Dê o estilo que você quer e a IA desenha os conceitos iniciais para você.</p>
          <textarea
            value={logoPrompt}
            onChange={(e) => setLogoPrompt(e.target.value)}
            placeholder="Ex: Minimalista, cores azul e branco, ícone de foguete, moderno..."
            className="w-full p-4 bg-gray-900/50 border border-white/10 rounded-xl focus:ring-2 focus:ring-cyan-500 transition mb-4 text-white outline-none"
            rows={3}
          />
          <Button onClick={handleGenerateLogos} disabled={isLoadingLogos || !logoPrompt} className="w-full py-4 text-lg font-black uppercase tracking-tighter">
             <SparklesIcon className="w-6 h-6"/>
             {isLoadingLogos ? 'Desenhando...' : 'Gerar Logos'}
          </Button>

          {generatedLogos.length > 0 && (
            <div className="mt-6">
                <div className="grid grid-cols-2 gap-4">
                    {generatedLogos.map((logoB64, index) => (
                        <div key={index} className="aspect-square bg-white rounded-2xl p-2 shadow-xl hover:scale-105 transition-transform">
                             <img src={`data:image/png;base64,${logoB64}`} alt={`Logo concept ${index + 1}`} className="w-full h-full object-contain rounded-xl"/>
                        </div>
                    ))}
                </div>
            </div>
          )}
        </Card>
      </div>
    </div>
  );
};

export default Marca;
