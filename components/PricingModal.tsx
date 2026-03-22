
import React, { useState, useContext } from 'react';
import Card from './common/Card';
import Button from './common/Button';
import { SparklesIcon, TrophyIcon, BoltIcon, CheckCircleIcon } from './common/icons/Icons';
import { AppContext } from '../AppContext';
import { UserTier } from '../types';

interface PricingModalProps {
  onClose: () => void;
  userName: string;
}

const PricingModal: React.FC<PricingModalProps> = ({ onClose, userName }) => {
  const { upgradeTier, currentUser } = useContext(AppContext);
  const [voucher, setVoucher] = useState('');
  const [voucherError, setVoucherError] = useState('');
  const [success, setSuccess] = useState(false);

  const VOUCHERS: Record<string, UserTier> = {
    'openhousepro5': 'pro',
    'openhouseprm12': 'premium',
    'openhousebsn50': 'business'
  };

  const handleApplyVoucher = (e: React.FormEvent) => {
    e.preventDefault();
    setVoucherError('');
    const code = voucher.trim().toLowerCase();
    
    if (VOUCHERS[code]) {
      upgradeTier(VOUCHERS[code], code);
      setSuccess(true);
      setTimeout(() => {
        onClose();
      }, 2000);
    } else {
      setVoucherError('Voucher inválido ou expirado.');
    }
  };

  const handleExternalSubscribe = () => {
    window.open('https://openhouse.app.br', '_blank');
  };

  const tiers = [
    {
      id: 'pro',
      name: 'Pro',
      price: 'R$ 47',
      period: '/mês',
      features: ['5 projetos por mês', 'Até 10 peças por projeto', 'IA Estrategista Básica', 'Suporte via Chat'],
      color: 'cyan',
      icon: <BoltIcon className="w-8 h-8 text-cyan-400" />,
      popular: false
    },
    {
      id: 'premium',
      name: 'Premium',
      price: 'R$ 97',
      period: '/mês',
      features: ['12 projetos por mês', 'Até 20 peças por projeto', 'IA Designer Avançada', 'Mentor IA Prioritário', 'Dashboards Detalhados'],
      color: 'pink',
      icon: <SparklesIcon className="w-8 h-8 text-pink-400" />,
      popular: true
    },
    {
      id: 'business',
      name: 'Business',
      price: 'R$ 197',
      period: '/mês',
      features: ['50 projetos por mês', 'Até 50 peças por projeto', 'Geração de Vídeos (Beta)', 'Exportação em 4K', 'Gerente de Conta Dedicado'],
      color: 'yellow',
      icon: <TrophyIcon className="w-8 h-8 text-yellow-400" />,
      popular: false
    }
  ];

  if (success) {
    return (
      <div className="fixed inset-0 bg-black/90 backdrop-blur-xl flex items-center justify-center z-[200] p-4">
        <Card className="max-w-md w-full text-center border-cyan-500 animate-[bounce_1s_infinite]">
           <CheckCircleIcon className="w-20 h-20 text-cyan-400 mx-auto mb-4" />
           <h2 className="text-3xl font-black text-white mb-2">UPGRADE ATIVADO!</h2>
           <p className="text-gray-400">Sua conta foi atualizada para {currentUser?.tier?.toUpperCase()}.</p>
        </Card>
      </div>
    );
  }

  return (
    <div className="fixed inset-0 bg-black/90 backdrop-blur-xl flex items-center justify-center z-[200] p-4 overflow-y-auto">
      <div className="max-w-6xl w-full py-8">
        <div className="text-center mb-10">
          <h2 className="text-3xl sm:text-5xl font-black text-white mb-4">Escolha seu Nível, {userName}!</h2>
          <p className="text-gray-400 text-lg">Crie em 5 minutos e desbloqueie o poder total da IA para escalar.</p>
        </div>

        {/* Voucher Input */}
        <div className="max-w-md mx-auto mb-12">
           <form onSubmit={handleApplyVoucher} className="flex flex-col gap-2">
              <label className="text-xs font-bold text-gray-400 uppercase tracking-widest text-center">Tem um Voucher?</label>
              <div className="flex gap-2">
                <input 
                  type="text" 
                  value={voucher}
                  onChange={(e) => setVoucher(e.target.value)}
                  placeholder="Insira seu código aqui..."
                  className="flex-grow bg-white/5 border border-white/10 rounded-lg p-3 text-white focus:ring-2 focus:ring-cyan-500 outline-none"
                />
                <Button type="submit" variant="primary" className="px-4 py-2">Ativar</Button>
              </div>
              {voucherError && <p className="text-red-400 text-[10px] text-center font-bold uppercase">{voucherError}</p>}
           </form>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {tiers.map((tier) => (
            <Card 
              key={tier.name} 
              className={`relative flex flex-col h-full border-2 transition-all duration-500 hover:scale-105 ${
                tier.popular ? 'border-pink-500 shadow-2xl shadow-pink-500/20 bg-pink-500/5' : 'border-white/10'
              } ${currentUser?.tier === tier.id ? 'ring-4 ring-cyan-500/40' : ''}`}
            >
              {tier.popular && (
                <div className="absolute -top-4 left-1/2 -translate-x-1/2 bg-pink-500 text-white text-[10px] font-black uppercase tracking-widest px-4 py-1 rounded-full">
                  Mais Popular
                </div>
              )}
              
              <div className="mb-8">
                <div className={`w-16 h-16 rounded-2xl bg-${tier.color}-500/20 flex items-center justify-center mb-6`}>
                  {tier.icon}
                </div>
                <h3 className="text-2xl font-black text-white uppercase tracking-tight">{tier.name}</h3>
                <div className="flex items-baseline gap-1 mt-2">
                  <span className="text-4xl font-black text-white">{tier.price}</span>
                  <span className="text-gray-500 font-bold">{tier.period}</span>
                </div>
              </div>

              <ul className="space-y-4 mb-10 flex-grow">
                {tier.features.map((feature) => (
                  <li key={feature} className="flex items-start gap-3 text-sm text-gray-300">
                    <CheckCircleIcon className={`w-5 h-5 flex-shrink-0 text-${tier.color === 'cyan' ? 'cyan-400' : tier.color === 'pink' ? 'pink-400' : 'yellow-400'}`} />
                    {feature}
                  </li>
                ))}
              </ul>

              <Button 
                onClick={handleExternalSubscribe}
                variant={tier.name === 'Premium' ? 'secondary' : 'primary'} 
                className={`w-full font-black uppercase tracking-widest ${tier.name === 'Business' ? 'bg-gradient-to-r from-yellow-500 to-orange-600 border-none' : ''}`}
                disabled={currentUser?.tier === tier.id}
              >
                {currentUser?.tier === tier.id ? 'Plano Atual' : 'Ir para Loja'}
              </Button>
            </Card>
          ))}
        </div>

        <button 
          onClick={onClose}
          className="mt-12 w-full text-center text-gray-500 hover:text-white font-bold uppercase tracking-widest text-sm transition-colors"
        >
          Fechar
        </button>
      </div>
    </div>
  );
};

export default PricingModal;
