
import React, { useState, useContext } from 'react';
import Card from './common/Card';
import Button from './common/Button';
import { getAiResponse } from '../services/geminiService';
import { SparklesIcon } from './common/icons/Icons';
import { AppContext } from '../AppContext';

type MarketingAsset = 'content' | 'ads' | 'social';

interface MarketingPlanProps {
    onOpenPricing: () => void;
}

const MarketingPlan: React.FC<MarketingPlanProps> = ({ onOpenPricing }) => {
  const { userSegment, activeProduct, currentUser, updateProduct } = useContext(AppContext);
  const [topic, setTopic] = useState('');
  const [generatedAsset, setGeneratedAsset] = useState<string>('');
  const [assetType, setAssetType] = useState<MarketingAsset | null>(null);
  const [isLoading, setIsLoading] = useState(false);

  if (!activeProduct) {
      return (
          <div className="container mx-auto p-8 text-center">
              <h2 className="text-2xl font-bold text-white">Por favor, selecione um negócio</h2>
              <p className="text-gray-400 mt-2">Vá para o Hub para selecionar ou criar um negócio para gerar seu marketing digital.</p>
          </div>
      )
  }

  const tier = currentUser?.tier || 'test';
  const limits = { test: 1, pro: 10, premium: 20, business: 50 };
  const currentPieces = activeProduct.pieces?.marketing || 0;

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
      pieces: { ...activeProduct.pieces, marketing: (activeProduct.pieces?.marketing || 0) + 1 } 
    };
    updateProduct(updated);
  };

  const handleGenerate = async (type: MarketingAsset) => {
    if (!checkLimit()) return;
    setIsLoading(true);
    setGeneratedAsset('');
    setAssetType(type);
    
    const contextTopic = topic || `o crescimento e as vendas do negócio ${activeProduct.name}`;

    let prompt = `
      Você é um especialista em marketing digital estratégico para pequenos e médios negócios no Brasil. Seu foco é gerar lucro rápido com o menor investimento possível.
      Segmento: "${userSegment?.name || 'Geral'}".
      Negócio: "${activeProduct.name}".
      O que vende: "${activeProduct.description}".
      Público: "${activeProduct.targetAudience}".
      Objetivo da campanha: "${contextTopic}".
    `;

    switch (type) {
      case 'content':
        prompt += `\n\nGere 5 ideias de conteúdos curtos e vendedoras (posts, vídeos rápidos ou blogs) sobre o foco informado. Para cada ideia, dê um título impactante e explique por que ela atrai clientes. Formate em lista.`;
        break;
      case 'ads':
        prompt += `\n\nCrie 3 textos persuasivos para anúncios (Facebook/Instagram/Google) focados em conversão. Inclua título, texto do anúncio e uma chamada para ação (CTA) poderosa.`;
        break;
      case 'social':
        prompt += `\n\nCrie 3 posts de engajamento para redes sociais (Instagram/LinkedIn/WhatsApp). Foque em resolver uma dor do cliente ou mostrar um benefício único do negócio.`;
        break;
    }

    const response = await getAiResponse(prompt);
    setGeneratedAsset(response);
    setIsLoading(false);
    incrementPieces();
  };
  
  const getAssetTitle = (type: MarketingAsset | null) => {
      switch (type) {
          case 'content': return "Estratégias de Conteúdo";
          case 'ads': return "Textos para Anúncios";
          case 'social': return "Posts para Redes Sociais";
          default: return "";
      }
  }

  return (
    <div className="container mx-auto p-4 sm:p-6 lg:p-8 animate-[fade-in_0.4s_ease-out]">
      <div className="text-center mb-8">
          <div className="inline-block border border-pink-500/30 bg-pink-500/5 px-4 py-1 rounded-full cursor-pointer" onClick={onOpenPricing}>
              <p className="text-pink-400 text-[10px] font-black uppercase tracking-widest">
                  {tier === 'test' ? '⚠️ Versão de Teste: Assine para desbloquear marketing ilimitado' : `🔥 Plano ${tier.toUpperCase()}: ${currentPieces}/${limits[tier]} gerações usadas`}
              </p>
          </div>
      </div>

      <div className="text-center mb-12">
        <h1 className="text-3xl sm:text-4xl font-extrabold text-white">Marketing Digital para <span className="text-cyan-400">{activeProduct.name}</span></h1>
        <p className="mt-2 text-base sm:text-lg text-gray-400">Gere conteúdo, anúncios e estratégias vendedoras em segundos.</p>
      </div>

      <div className="max-w-4xl mx-auto">
        <Card className="mb-8 border-white/5">
            <h2 className="text-2xl font-bold mb-4 text-white">O que vamos vender hoje?</h2>
            <p className="text-gray-400 mb-4">Especifique um objetivo ou escolha um canal abaixo para a IA criar sua estratégia única.</p>
            <textarea
              value={topic}
              onChange={(e) => setTopic(e.target.value)}
              placeholder="Opcional. Ex: Promoção de 20% OFF para novos clientes..."
              className="w-full p-4 bg-gray-900/50 border border-white/10 rounded-xl focus:ring-2 focus:ring-cyan-500 focus:border-cyan-500 transition mb-4 text-white outline-none"
              rows={2}
            />
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <Button onClick={() => handleGenerate('content')} disabled={isLoading} className="w-full font-bold">
                <SparklesIcon className="w-5 h-5"/>
                {isLoading && assetType === 'content' ? 'Criando...' : 'Ideias vendedoras'}
              </Button>
              <Button onClick={() => handleGenerate('ads')} disabled={isLoading} variant="secondary" className="w-full font-bold">
                <SparklesIcon className="w-5 h-5"/>
                {isLoading && assetType === 'ads' ? 'Redigindo...' : 'Textos para Anúncios'}
              </Button>
               <Button onClick={() => handleGenerate('social')} disabled={isLoading} variant="primary" className="w-full bg-gradient-to-r from-yellow-400 to-orange-500 hover:from-yellow-500 hover:to-orange-600 shadow-yellow-500/30 font-bold border-none">
                <SparklesIcon className="w-5 h-5"/>
                {isLoading && assetType === 'social' ? 'Planejando...' : 'Posts Sociais'}
              </Button>
            </div>
        </Card>

        {isLoading && !generatedAsset && (
            <Card className="border-cyan-500/20">
                 <div className="flex justify-center items-center py-8">
                    <div className="animate-spin rounded-full h-10 w-10 border-b-2 border-cyan-400"></div>
                    <p className="ml-4 text-gray-300 font-bold">O Mentor IA está criando seu marketing...</p>
                 </div>
            </Card>
        )}

        {generatedAsset && (
            <Card className="border-cyan-400/20 shadow-xl shadow-cyan-500/5 animate-[slide-up_0.3s_ease-out]">
              <h3 className="text-2xl font-bold text-cyan-400 mb-6 flex items-center gap-2">
                <SparklesIcon className="w-6 h-6"/>
                {getAssetTitle(assetType)}
              </h3>
              <div className="prose prose-invert text-gray-300 max-w-none" dangerouslySetInnerHTML={{ __html: generatedAsset.replace(/\n/g, '<br/>') }}></div>
            </Card>
        )}
      </div>
    </div>
  );
};

export default MarketingPlan;
