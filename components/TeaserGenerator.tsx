
import React, { useState, useContext } from 'react';
import { AppContext } from '../AppContext';
import Card from './common/Card';
import Button from './common/Button';
import { getAiResponse, editImage } from '../services/geminiService';
import { SparklesIcon } from './common/icons/Icons';

interface PromoDetails {
    productName: string;
    keyBenefits: string;
    offer: string;
    cta: string;
    usp: string;
}

interface TeaserGeneratorProps {
    onOpenPricing: () => void;
}

const TeaserGenerator: React.FC<TeaserGeneratorProps> = ({ onOpenPricing }) => {
    const { activeProduct, userSegment, currentUser, updateProduct } = useContext(AppContext);
    const [details, setDetails] = useState<PromoDetails>({
        productName: activeProduct?.name || '',
        keyBenefits: '',
        offer: '',
        cta: 'Chama no WhatsApp!',
        usp: ''
    });
    const [productImage, setProductImage] = useState<{ base64: string; mimeType: string; } | null>(null);
    const [generatedTeaser, setGeneratedTeaser] = useState<string | null>(null);
    const [aiTips, setAiTips] = useState<string>('');
    const [isLoading, setIsLoading] = useState(false);

    if (!activeProduct) {
        return (
            <div className="container mx-auto p-8 text-center">
                <h2 className="text-2xl font-bold text-white">Selecione seu negócio</h2>
                <p className="text-gray-400 mt-2">Vá para o Hub para começar a criar anúncios.</p>
            </div>
        );
    }

    const tier = currentUser?.tier || 'test';
    const limits = { test: 1, pro: 10, premium: 20, business: 50 };
    const currentPieces = activeProduct.pieces?.teaser || 0;

    const handleDetailChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
        setDetails({ ...details, [e.target.name as keyof PromoDetails]: e.target.value });
    };

    const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
        const file = e.target.files?.[0];
        if (file) {
            const reader = new FileReader();
            reader.onloadend = () => {
                const base64String = (reader.result as string).split(',')[1];
                setProductImage({ base64: base64String, mimeType: file.type });
            };
            reader.readAsDataURL(file);
        }
    };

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
        pieces: { ...activeProduct.pieces, teaser: (activeProduct.pieces?.teaser || 0) + 1 } 
      };
      updateProduct(updated);
    };

    const handleGenerate = async () => {
        if (!productImage || !isFormComplete()) return;
        if (!checkLimit()) return;
        
        setIsLoading(true);
        setGeneratedTeaser(null);
        setAiTips('');

        const imagePrompt = `
            Você é um designer gráfico especialista em anúncios de alta conversão para Instagram e Facebook.
            Sua tarefa é criar uma arte promocional moderna a partir da foto enviada.

            **Informações para incluir na arte:**
            - Nome do Negócio/Produto: ${details.productName}
            - Oferta: ${details.offer}
            - Destaque: ${details.keyBenefits}
            - Frase de Efeito: "${details.usp}"
            - Chamada para Ação: ${details.cta}

            **Estilo Visual:**
            - Use a foto enviada como elemento central.
            - Adicione selos de oferta (ex: "Só hoje", "50% OFF") se mencionado na oferta.
            - Use tipografia moderna e cores que gerem urgência e desejo.
            - O design deve ser limpo mas chamativo, focado em pequenos negócios no segmento ${userSegment?.name}.
        `;
        
        try {
            const generatedImage = await editImage(productImage.base64, productImage.mimeType, imagePrompt);
            setGeneratedTeaser(generatedImage);
            incrementPieces();

            const tipsPrompt = `
                Como um mentor de vendas para pequenos negócios, analise este anúncio para o produto "${details.productName}".
                Dê 3 dicas práticas de como o empreendedor pode gastar pouco (menos de R$ 50,00) para fazer esse anúncio chegar em 500 pessoas no seu bairro ou cidade. Seja direto e focado em lucro rápido.
            `;
            const tips = await getAiResponse(tipsPrompt);
            setAiTips(tips);

        } catch (error) {
            console.error("Failed to generate teaser:", error);
            setAiTips("Ocorreu um erro. Tente novamente.");
        } finally {
            setIsLoading(false);
        }
    };

    const isFormComplete = () => {
        return details.productName.trim() !== '' && details.offer.trim() !== '' && details.usp.trim() !== '';
    };
    
    const canGenerate = isFormComplete() && productImage && !isLoading;

    return (
        <div className="container mx-auto p-4 sm:p-6 lg:p-8">
             <div className="text-center mb-8">
                <div className="inline-block border border-pink-500/30 bg-pink-500/5 px-4 py-1 rounded-full cursor-pointer" onClick={onOpenPricing}>
                    <p className="text-pink-400 text-[10px] font-black uppercase tracking-widest">
                         {tier === 'test' ? '⚠️ Versão de Teste: Assine para anúncios ilimitados' : `🔥 Plano ${tier.toUpperCase()}: ${currentPieces}/${limits[tier]} gerações usadas`}
                    </p>
                </div>
            </div>

             <div className="text-center mb-12">
                <h1 className="text-3xl sm:text-4xl font-extrabold text-white">Gerador de Anúncios Magnéticos</h1>
                <p className="mt-2 text-base sm:text-lg text-gray-400">Crie artes que vendem em segundos sem precisar de designer.</p>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                <Card>
                    <h2 className="text-2xl font-bold mb-4 text-white">1. Dados da Promoção</h2>
                    <div className="space-y-4">
                        <div>
                            <label className="block text-sm font-medium text-gray-300 mb-1">Nome do Produto</label>
                            <input type="text" name="productName" value={details.productName} onChange={handleDetailChange} disabled={!!generatedTeaser} className="w-full p-2 bg-gray-900 border border-white/20 rounded-lg text-white disabled:opacity-50" />
                        </div>
                        <div>
                            <label className="block text-sm font-medium text-gray-300 mb-1">Qual a Oferta? (Ex: 20% OFF, Combo casal)</label>
                            <input type="text" name="offer" value={details.offer} onChange={handleDetailChange} disabled={!!generatedTeaser} className="w-full p-2 bg-gray-900 border border-white/20 rounded-lg text-white disabled:opacity-50" />
                        </div>
                        <div>
                            <label className="block text-sm font-medium text-gray-300 mb-1">Destaque Principal</label>
                            <input type="text" name="keyBenefits" value={details.keyBenefits} onChange={handleDetailChange} disabled={!!generatedTeaser} className="w-full p-2 bg-gray-900 border border-white/20 rounded-lg text-white disabled:opacity-50" />
                        </div>
                        <div>
                            <label className="block text-sm font-medium text-gray-300 mb-1">Sua Frase de Efeito</label>
                            <input type="text" name="usp" value={details.usp} onChange={handleDetailChange} disabled={!!generatedTeaser} className="w-full p-2 bg-gray-900 border border-white/20 rounded-lg text-white disabled:opacity-50" />
                        </div>
                    </div>
                    
                    <h2 className="text-2xl font-bold mt-6 mb-4 text-white">2. Foto do Produto</h2>
                     <div className="w-full p-4 border-2 border-dashed border-white/20 rounded-lg text-center">
                         <input type="file" id="imageUpload" accept="image/*" onChange={handleImageUpload} disabled={!!generatedTeaser} className="hidden" />
                         <Button onClick={() => document.getElementById('imageUpload')?.click()} variant="ghost" className="w-full" disabled={!!generatedTeaser}>
                             {productImage ? '✅ Foto Carregada' : 'Selecionar Foto'}
                         </Button>
                     </div>

                    <Button onClick={handleGenerate} disabled={!canGenerate && !generatedTeaser} className="w-full mt-8">
                        {isLoading ? 'IA Trabalhando...' : generatedTeaser ? 'Anúncio Finalizado' : 'Criar Anúncio Agora 🚀'}
                    </Button>
                </Card>

                <Card>
                    <h2 className="text-2xl font-bold mb-4 text-white">3. Resultado</h2>
                    <div className="aspect-square bg-white/5 rounded-lg flex items-center justify-center overflow-hidden border border-white/10">
                       {isLoading && <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-cyan-400"></div>}
                       {!isLoading && !generatedTeaser && <p className="text-gray-500">Seu anúncio aparecerá aqui.</p>}
                       {generatedTeaser && <img src={`data:image/png;base64,${generatedTeaser}`} alt="Teaser" className="w-full h-full object-contain"/>}
                    </div>
                    {generatedTeaser && (
                        <a href={`data:image/png;base64,${generatedTeaser}`} download="anuncio.png" className="block w-full mt-4">
                            <Button variant="secondary" className="w-full">Baixar Imagem</Button>
                        </a>
                    )}

                    {aiTips && (
                         <div className="mt-6 bg-cyan-500/5 p-4 rounded-xl border border-cyan-500/20">
                             <h3 className="text-xl font-bold text-cyan-400 mb-2">💡 Como vender com isso:</h3>
                             <div className="prose prose-invert prose-sm text-gray-300" dangerouslySetInnerHTML={{ __html: aiTips.replace(/\n/g, '<br/>') }}></div>
                         </div>
                    )}
                </Card>
            </div>
        </div>
    )
};

export default TeaserGenerator;
