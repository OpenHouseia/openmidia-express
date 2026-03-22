
import React, {useContext, useState, useEffect} from 'react';
import { GtmStage, View, Product, UserTier } from '../types';
import Card from './common/Card';
import Button from './common/Button';
import { PaintBrushIcon, MapIcon, MegaphoneIcon, SparklesIcon, BriefcaseIcon, BoltIcon, TrophyIcon } from './common/icons/Icons';
import { AppContext } from '../AppContext';

interface HubProps {
  stages: GtmStage[];
  setCurrentView: (view: View) => void;
  onOpenPricing: () => void;
}

const ProductModal: React.FC<{
    product?: Product | null;
    onSave: (productData: Omit<Product, 'id' | 'userId'> | Product) => void;
    onClose: () => void;
}> = ({ product, onSave, onClose }) => {
    const [name, setName] = useState(product?.name || '');
    const [description, setDescription] = useState(product?.description || '');
    const [targetAudience, setTargetAudience] = useState(product?.targetAudience || '');
    const [status, setStatus] = useState<'idea' | 'development' | 'launched'>(product?.status || 'idea');

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        const productData = { name, description, targetAudience, status };
        if (product) {
            onSave({ ...product, ...productData });
        } else {
            onSave(productData);
        }
    };
    
    return (
        <div className="fixed inset-0 bg-black/80 backdrop-blur-md flex items-center justify-center z-[100] p-4">
             <Card className="max-w-2xl w-full relative border-cyan-500/30">
                <h2 className="text-2xl font-bold mb-4 text-white">{product ? 'Editar Cadastro' : 'Novo Negócio / Produto'}</h2>
                <form onSubmit={handleSubmit} className="space-y-4">
                    <div>
                        <label htmlFor="name" className="block text-sm font-medium text-gray-300 mb-1">Nome da Empresa ou Produto</label>
                        <input type="text" id="name" value={name} onChange={e => setName(e.target.value)} required className="w-full p-2 bg-gray-900/50 border border-white/10 rounded-lg focus:ring-2 focus:ring-cyan-500 text-white" placeholder="Ex: Pet Shop AuAu, Hamburgueria do João..."/>
                    </div>
                     <div>
                        <label htmlFor="description" className="block text-sm font-medium text-gray-300 mb-1">O que você vende?</label>
                        <textarea id="description" value={description} onChange={e => setDescription(e.target.value)} required rows={3} className="w-full p-2 bg-gray-900/50 border border-white/10 rounded-lg focus:ring-2 focus:ring-cyan-500 text-white" placeholder="Ex: Vendemos banho e tosa com carinho, hambúrguer artesanal..." />
                    </div>
                    <div>
                        <label htmlFor="targetAudience" className="block text-sm font-medium text-gray-300 mb-1">Quem é seu cliente?</label>
                        <input type="text" id="targetAudience" value={targetAudience} onChange={e => setTargetAudience(e.target.value)} required className="w-full p-2 bg-gray-900/50 border border-white/10 rounded-lg focus:ring-2 focus:ring-cyan-500 text-white" placeholder="Ex: Moradores do bairro, jovens que gostam de games..."/>
                    </div>
                     <div>
                        <label className="block text-sm font-medium text-gray-300 mb-1">Fase do Negócio</label>
                        <select value={status} onChange={e => setStatus(e.target.value as any)} className="w-full p-2 bg-gray-900/50 border border-white/10 rounded-lg focus:ring-2 focus:ring-cyan-500 text-white">
                            <option value="idea">💡 Apenas uma ideia</option>
                            <option value="development">🏗️ Em estruturação</option>
                            <option value="launched">🚀 Já estou vendendo</option>
                        </select>
                    </div>
                    <div className="bg-red-500/10 p-3 rounded-lg border border-red-500/20">
                        <p className="text-[10px] text-red-400 uppercase font-black tracking-widest leading-tight">
                            Responsabilidade: Ao salvar, você declara que os dados inseridos são verdadeiros e que você possui direito sobre eles.
                        </p>
                    </div>
                    <div className="flex justify-end gap-4 pt-4">
                        <Button type="button" variant="ghost" onClick={onClose}>Cancelar</Button>
                        <Button type="submit">{product ? 'Atualizar' : 'Ativar IA ⚡'}</Button>
                    </div>
                </form>
             </Card>
        </div>
    )
};


const Hub: React.FC<HubProps> = ({ stages, setCurrentView, onOpenPricing }) => {
  const { currentUser, products, activeProduct, addProduct, updateProduct, setActiveProduct } = useContext(AppContext);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [messageIndex, setMessageIndex] = useState(0);
  
  const completedStages = stages.filter(s => s.isCompleted).length;
  const totalStages = stages.length;
  const gtmProgress = totalStages > 0 ? Math.round((completedStages / totalStages) * 100) : 0;

  const rotatingMessages = [
    "🚀 QUER MAIS PROJETOS? CONHEÇA NOSSOS PLANOS ASSINATURA",
    "⚡ CRIE SUA MIDIA DIGITAL COMPLETA EM APENAS 5 MINUTOS"
  ];

  useEffect(() => {
    const interval = setInterval(() => {
        setMessageIndex((prev) => (prev + 1) % rotatingMessages.length);
    }, 4000);
    return () => clearInterval(interval);
  }, []);
  
  const handleSaveProduct = (productData: Omit<Product, 'id' | 'userId'> | Product) => {
      if ('id' in productData) {
          updateProduct(productData as Product);
      } else {
          addProduct(productData);
      }
      setIsModalOpen(false);
  }

  const getWelcomeMessage = () => {
    const hour = new Date().getHours();
    if (hour < 12) return 'Bom dia';
    if (hour < 18) return 'Boa tarde';
    return 'Boa noite';
  }

  const tier = currentUser?.tier || 'test';
  const limits = { test: 1, pro: 5, premium: 12, business: 50 };
  const hasMaxProjects = products.length >= limits[tier];

  const tierTheme: Record<UserTier, { label: string, color: string, glow: string }> = {
    test: { label: 'Teste', color: 'red', glow: 'shadow-red-500/20' },
    pro: { label: 'Pro', color: 'cyan', glow: 'shadow-cyan-500/20' },
    premium: { label: 'Premium', color: 'pink', glow: 'shadow-pink-500/20' },
    business: { label: 'Business', color: 'yellow', glow: 'shadow-yellow-500/20' }
  };

  const theme = tierTheme[tier];

  return (
    <div className="container mx-auto p-4 sm:p-6 lg:p-8">
       {isModalOpen && <ProductModal onSave={handleSaveProduct} onClose={() => setIsModalOpen(false)} />}
      
      <div className="mb-10 text-center cursor-pointer group" onClick={onOpenPricing}>
          <div className={`inline-block border-2 border-${theme.color}-500 bg-${theme.color}-500/10 px-8 py-3 rounded-full shadow-lg ${theme.glow} transition-all duration-500 group-hover:scale-105`}>
              <p className={`text-${theme.color}-400 font-black text-lg tracking-tight uppercase flex items-center justify-center gap-3 animate-[fade-in_0.5s_ease-out]`}>
                  <BoltIcon className="w-5 h-5"/>
                  {rotatingMessages[messageIndex]}
                  <SparklesIcon className="w-5 h-5"/>
              </p>
          </div>
      </div>

      <div className="flex flex-col lg:flex-row justify-between items-start gap-8 mb-12">
        <div className="text-left">
          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-black text-white tracking-tight">{getWelcomeMessage()}, {currentUser?.name?.split(' ')[0]}!</h1>
          {activeProduct ? (
             <div className="flex items-center gap-3 mt-3">
               <span className={`px-3 py-1 bg-${theme.color}-500 text-black font-bold text-sm rounded-md uppercase tracking-widest animate-pulse`}>Ativo</span>
               <p className="text-xl text-gray-400">Escalando <span className={`font-bold text-white underline decoration-${theme.color}-500 underline-offset-4`}>{activeProduct.name}</span></p>
             </div>
          ) : (
             <p className="mt-3 text-xl text-gray-400">Qual negócio de <span className="text-white font-bold">{currentUser?.area}</span> vamos turbinar hoje?</p>
          )}
        </div>

        <div className="bg-white/5 border border-white/10 p-4 rounded-2xl flex items-center gap-4 min-w-[280px]">
            <div className={`bg-gradient-to-br ${tier === 'business' ? 'from-yellow-400 to-orange-500' : tier === 'premium' ? 'from-pink-400 to-purple-500' : 'from-cyan-400 to-blue-500'} p-3 rounded-xl shadow-lg`}>
                {tier === 'business' ? <TrophyIcon className="w-8 h-8 text-white"/> : <SparklesIcon className="w-8 h-8 text-white"/>}
            </div>
            <div className="flex-grow">
                <div className="flex justify-between text-sm mb-1">
                    <span className="text-gray-400 font-bold">Plano: {theme.label}</span>
                    <span className="text-white font-bold">{products.length}/{limits[tier]}</span>
                </div>
                <div className="w-full bg-white/10 rounded-full h-2">
                    <div className={`bg-gradient-to-r ${tier === 'business' ? 'from-yellow-400 to-orange-500' : 'from-cyan-400 to-blue-500'} h-2 rounded-full transition-all duration-1000`} style={{width: `${(products.length / limits[tier]) * 100}%`}}></div>
                </div>
                <p className="text-[10px] text-gray-500 mt-1 uppercase tracking-widest font-bold">Capacidade de Projetos</p>
            </div>
        </div>
      </div>

      <Card className="mb-12 border-white/5 bg-white/2">
        <div className="flex justify-between items-center mb-6">
            <div className="flex items-center gap-3">
                <div className="bg-cyan-500/20 p-2 rounded-lg">
                    <BriefcaseIcon className="w-6 h-6 text-cyan-400"/>
                </div>
                <h2 className="text-2xl font-bold text-white">Seus Projetos</h2>
            </div>
            {!hasMaxProjects ? (
              <Button onClick={() => setIsModalOpen(true)} variant="secondary" className="px-4 py-2 text-sm bg-cyan-500 hover:bg-cyan-600 text-black border-none shadow-cyan-500/20">
                  + Novo Negócio
              </Button>
            ) : (
              <button 
                onClick={onOpenPricing}
                className={`text-[10px] text-${theme.color}-400 font-black uppercase tracking-widest border border-${theme.color}-500/20 px-3 py-1 rounded-full hover:bg-${theme.color}-500/10 transition-colors`}
              >
                {tier === 'test' ? 'Limite atingido: Assine agora' : 'Limite do plano: Upgrade'}
              </button>
            )}
        </div>
         <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            {products.map(p => (
                <button 
                  key={p.id} 
                  onClick={() => setActiveProduct(p.id)} 
                  className={`p-4 rounded-xl border-2 text-left transition-all duration-300 group relative overflow-hidden ${
                    activeProduct?.id === p.id 
                      ? `bg-${theme.color}-500/5 border-${theme.color}-400 ring-2 ring-${theme.color}-500/20 shadow-xl` 
                      : 'bg-white/5 border-white/5 hover:border-white/20 hover:bg-white/10'
                  }`}
                >
                    <div className="relative z-10">
                        <h3 className="font-black text-white group-hover:text-cyan-400 transition-colors truncate">{p.name}</h3>
                        <p className="text-xs text-gray-400 mt-1 flex items-center gap-1">
                            <BoltIcon className={`w-3 h-3 text-${theme.color}-500`}/>
                            {p.status === 'idea' ? 'Ideia' : p.status === 'development' ? 'Estruturando' : 'Ativo'}
                        </p>
                    </div>
                </button>
            ))}
            {products.length === 0 && (
                <div className="text-center col-span-full py-8 border-2 border-dashed border-white/10 rounded-xl">
                    <p className="text-gray-500 italic">Crie sua mídia em 5 minutos. Cadastre seu primeiro projeto.</p>
                </div>
            )}
        </div>
      </Card>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        <div title={!activeProduct ? "Cadastre um negócio primeiro" : ""}>
          <Card className={`flex flex-col justify-between group transition-all duration-500 h-full relative overflow-hidden border-white/5 ${!activeProduct ? 'opacity-40 grayscale' : 'hover:border-cyan-400/30 hover:-translate-y-2'}`}>
            <div className="absolute top-0 right-0 w-24 h-24 bg-cyan-500/10 blur-[60px] group-hover:bg-cyan-500/20 transition-all"></div>
            <div>
              <div className="w-12 h-12 bg-cyan-500/20 rounded-xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                  <PaintBrushIcon className="w-8 h-8 text-cyan-400"/>
              </div>
              <h2 className="text-2xl font-black mb-2 text-white">Sua Marca</h2>
              <p className="text-gray-400 mb-6 leading-relaxed">Crie nomes, slogans e logos profissionais sem pagar agências caras. Seu legado começa aqui.</p>
            </div>
            <Button onClick={() => setCurrentView('marca')} className="w-full mt-auto font-black uppercase tracking-widest text-xs" disabled={!activeProduct}>
              Criar Identidade
              <SparklesIcon className="w-4 h-4"/>
            </Button>
          </Card>
        </div>

         <div title={!activeProduct ? "Cadastre um negócio primeiro" : ""}>
            <Card className={`flex flex-col justify-between group transition-all duration-500 h-full relative overflow-hidden border-white/5 ${!activeProduct ? 'opacity-40 grayscale' : 'hover:border-pink-500/30 hover:-translate-y-2'}`}>
              <div className="absolute top-0 right-0 w-24 h-24 bg-pink-500/10 blur-[60px] group-hover:bg-pink-500/20 transition-all"></div>
              <div>
                <div className="w-12 h-12 bg-pink-500/20 rounded-xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                    <MapIcon className="w-8 h-8 text-pink-400"/>
                </div>
                <h2 className="text-2xl font-black mb-2 text-white">Estratégia</h2>
                <p className="text-gray-400 mb-6 leading-relaxed">O mapa para o lucro. Descubra quem é seu cliente e como vender para ele gastando pouco.</p>
                 <div className="w-full bg-white/5 rounded-full h-1.5 mb-4 overflow-hidden">
                    <div className="bg-gradient-to-r from-pink-500 to-purple-600 h-1.5 rounded-full" style={{width: `${gtmProgress}%`}}></div>
                </div>
              </div>
              <Button onClick={() => setCurrentView('gtm')} variant="secondary" className="w-full mt-auto font-black uppercase tracking-widest text-xs bg-pink-600 hover:bg-pink-700 border-none" disabled={!activeProduct}>
                Montar Plano
              </Button>
            </Card>
        </div>

        <div title={!activeProduct ? "Cadastre um negócio primeiro" : ""}>
            <Card className={`flex flex-col justify-between group transition-all duration-500 h-full relative overflow-hidden border-white/5 ${!activeProduct ? 'opacity-40 grayscale' : 'hover:border-yellow-400/30 hover:-translate-y-2'}`}>
              <div className="absolute top-0 right-0 w-24 h-24 bg-yellow-500/10 blur-[60px] group-hover:bg-yellow-500/20 transition-all"></div>
              <div>
                <div className="w-12 h-12 bg-yellow-500/20 rounded-xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                    <MegaphoneIcon className="w-8 h-8 text-yellow-400"/>
                </div>
                <h2 className="text-2xl font-black mb-2 text-white">Marketing Digital</h2>
                <p className="text-gray-400 mb-6 leading-relaxed">Gerador de textos para WhatsApp, Instagram e anúncios que realmente trazem clientes.</p>
              </div>
              <Button onClick={() => setCurrentView('marketing')} variant="primary" className="w-full mt-auto bg-gradient-to-r from-yellow-500 to-orange-600 hover:from-yellow-600 hover:to-orange-700 shadow-yellow-600/20 border-none font-black uppercase tracking-widest text-xs" disabled={!activeProduct}>
                Turbinar Vendas
                <SparklesIcon className="w-4 h-4"/>
              </Button>
            </Card>
        </div>
      </div>
    </div>
  );
};

export default Hub;
