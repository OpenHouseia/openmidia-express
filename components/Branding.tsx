
import React, { useState, useContext } from 'react';
import Card from './common/Card';
import Button from './common/Button';
import { getAiResponse, generateImages } from '../services/geminiService';
import { SparklesIcon } from './common/icons/Icons';
import { AppContext } from '../AppContext';

const Branding: React.FC = () => {
  const { userSegment, activeProduct } = useContext(AppContext);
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
              <p className="text-gray-400 mt-2">Vá para o Hub para selecionar ou criar um produto para começar a trabalhar no branding.</p>
          </div>
      )
  }

  const handleGenerateNames = async () => {
    setIsLoadingNames(true);
    setGeneratedNames('');
    const prompt = `Gere 5 nomes criativos e modernos para uma empresa (imobiliária ou corretor autônomo) no mercado imobiliário brasileiro. O produto/serviço principal é: "${activeProduct.name}", descrito como "${activeProduct.description}" para o público "${activeProduct.targetAudience}". Apresente em uma lista numerada.`;
    const response = await getAiResponse(prompt);
    setGeneratedNames(response);
    setIsLoadingNames(false);
  };

  const handleGenerateSlogans = async () => {
    setIsLoadingSlogans(true);
    setGeneratedSlogans('');
    const prompt = `Crie 3 slogans curtos e impactantes para o produto/serviço "${activeProduct.name}", que atua no mercado imobiliário brasileiro. A descrição é "${activeProduct.description}". Os slogans devem ser direcionados para "${activeProduct.targetAudience}". Apresente em uma lista.`;
    const response = await getAiResponse(prompt);
    setGeneratedSlogans(response);
    setIsLoadingSlogans(false);
  };

  const handleGenerateLogos = async () => {
    if (!logoPrompt) return;
    setIsLoadingLogos(true);
    setGeneratedLogos([]);
    const fullPrompt = `logo para uma empresa do mercado imobiliário chamada "${activeProduct.name}", prompt: ${logoPrompt}, profissional, moderno, confiável, minimalist, vector, high quality`;
    try {
        const images = await generateImages(fullPrompt);
        setGeneratedLogos(images);
    } catch (error) {
        console.error("Failed to generate logos", error);
    }
    setIsLoadingLogos(false);
  };

  return (
    <div className="container mx-auto p-4 sm:p-6 lg:p-8">
      <div className="text-center mb-12">
        <h1 className="text-3xl sm:text-4xl font-extrabold text-white">Branding para <span className="text-cyan-400">{activeProduct.name}</span></h1>
        <p className="mt-2 text-base sm:text-lg text-gray-400">Construa uma marca forte e memorável com a ajuda da IA.</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Naming and Slogan */}
        <div className="space-y-8">
          <Card>
            <h2 className="text-2xl font-bold mb-4 text-white">Gerador de Nomes e Slogans</h2>
            <p className="text-gray-400 mb-4">A IA usará os detalhes do seu produto <span className="font-bold text-white">"{activeProduct.name}"</span> para gerar sugestões.</p>
            <div className="flex flex-col sm:flex-row gap-4">
              <Button onClick={handleGenerateNames} disabled={isLoadingNames} className="w-full">
                <SparklesIcon className="w-5 h-5"/>
                {isLoadingNames ? 'Gerando Nomes...' : 'Gerar Nomes'}
              </Button>
              <Button onClick={handleGenerateSlogans} disabled={isLoadingSlogans} variant="secondary" className="w-full">
                <SparklesIcon className="w-5 h-5"/>
                {isLoadingSlogans ? 'Gerando Slogans...' : 'Gerar Slogans'}
              </Button>
            </div>
          </Card>

          {generatedNames && (
            <Card>
              <h3 className="text-xl font-bold text-cyan-400 mb-2">Nomes Sugeridos</h3>
              <div className="prose prose-invert text-gray-300" dangerouslySetInnerHTML={{ __html: generatedNames.replace(/\n/g, '<br/>') }}></div>
            </Card>
          )}

          {generatedSlogans && (
            <Card>
              <h3 className="text-xl font-bold text-pink-400 mb-2">Slogans Sugeridos</h3>
              <div className="prose prose-invert text-gray-300" dangerouslySetInnerHTML={{ __html: generatedSlogans.replace(/\n/g, '<br/>') }}></div>
            </Card>
          )}
        </div>

        {/* Logo Generation */}
        <Card>
          <h2 className="text-2xl font-bold mb-4 text-white">Gerador de Logo</h2>
           <p className="text-gray-400 mb-4">Descreva o logo que você imagina. Pense em estilo, cores e elementos.</p>
          <textarea
            value={logoPrompt}
            onChange={(e) => setLogoPrompt(e.target.value)}
            placeholder="Ex: uma chave e uma casa, minimalista, cores dourado e azul marinho"
            className="w-full p-3 bg-gray-900/50 border border-white/20 rounded-lg focus:ring-2 focus:ring-cyan-500 focus:border-cyan-500 transition mb-4"
            rows={3}
          />
          <Button onClick={handleGenerateLogos} disabled={isLoadingLogos || !logoPrompt} className="w-full">
             <SparklesIcon className="w-5 h-5"/>
             {isLoadingLogos ? 'Criando Mágica...' : 'Gerar Conceitos de Logo'}
          </Button>

          {isLoadingLogos && (
            <div className="grid grid-cols-2 gap-4 mt-6">
              {[...Array(4)].map((_, i) => (
                  <div key={i} className="aspect-square bg-white/10 rounded-lg animate-pulse"></div>
              ))}
            </div>
          )}

          {generatedLogos.length > 0 && (
            <div className="mt-6">
                <h3 className="text-xl font-bold text-cyan-400 mb-4">Conceitos Gerados</h3>
                <div className="grid grid-cols-2 gap-4">
                    {generatedLogos.map((logoB64, index) => (
                        <div key={index} className="aspect-square bg-white rounded-lg p-2">
                             <img src={`data:image/png;base64,${logoB64}`} alt={`Logo concept ${index + 1}`} className="w-full h-full object-contain"/>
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

export default Branding;
