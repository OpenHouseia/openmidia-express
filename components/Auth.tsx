
import React, { useState } from 'react';
import Card from './common/Card';
import Button from './common/Button';
import { SparklesIcon, BoltIcon, CheckCircleIcon } from './common/icons/Icons';
import { User } from '../types';

interface AuthProps {
  onLogin: (user: User) => void;
}

const AREAS = [
  "Varejo", "Gastronomia", "Imobiliário", "Tecnologia/SaaS", "Saúde/Médico",
  "Estética/Bem-estar", "Educação/Cursos", "Consultoria/B2B", "Artesanato/Hobby",
  "Turismo/Hotelaria", "Jurídico/Advocacia", "Engenharia/Arquitetura",
  "Automotivo", "Moda/E-commerce", "Agronegócio", "Outra"
];

const Auth: React.FC<AuthProps> = ({ onLogin }) => {
  const [isLogin, setIsLogin] = useState(true);
  const [acceptedLgpd, setAcceptedLgpd] = useState(false);
  const [showLgpd, setShowLgpd] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    username: '',
    email: '',
    password: '',
    area: AREAS[0],
    customArea: ''
  });
  const [error, setError] = useState('');

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleAuth = (e: React.FormEvent) => {
    e.preventDefault();
    setError('');

    if (isLogin) {
      const users = JSON.parse(localStorage.getItem('users') || '[]');
      const user = users.find((u: User) => u.email === formData.email && u.password === formData.password);
      if (user) {
        onLogin(user);
      } else {
        setError('E-mail ou senha incorretos.');
      }
    } else {
      if (!acceptedLgpd) {
        setError('Você precisa aceitar a LGPD para continuar.');
        return;
      }
      const users = JSON.parse(localStorage.getItem('users') || '[]');
      if (users.some((u: User) => u.email === formData.email || u.username === formData.username)) {
        setError('E-mail ou Username já cadastrados.');
        return;
      }
      const newUser: User = {
        id: Date.now().toString(),
        name: formData.name,
        username: formData.username,
        email: formData.email,
        password: formData.password,
        area: formData.area === 'Outra' ? formData.customArea : formData.area,
        tier: 'test'
      };
      users.push(newUser);
      localStorage.setItem('users', JSON.stringify(users));
      onLogin(newUser);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center p-4 bg-gradient-to-br from-[#0D001F] via-[#100130] to-[#1a0240]">
      <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] opacity-5 pointer-events-none"></div>
      
      <Card className="max-w-md w-full border-cyan-500/20 shadow-3xl animate-[fade-in_0.5s_ease-out]">
        <div className="text-center mb-8">
            <div className="bg-cyan-500/20 w-16 h-16 rounded-2xl flex items-center justify-center mx-auto mb-4">
                <SparklesIcon className="w-10 h-10 text-cyan-400" />
            </div>
            <h1 className="text-3xl font-black text-white">MidIA Express</h1>
            <p className="text-gray-400 mt-2">{isLogin ? 'Bem-vindo de volta, Pro!' : 'Comece seu legado agora'}</p>
        </div>

        <form onSubmit={handleAuth} className="space-y-4">
          {!isLogin && (
            <>
              <div>
                <label className="block text-xs font-bold text-gray-400 uppercase tracking-widest mb-1">Nome Completo</label>
                <input type="text" name="name" required value={formData.name} onChange={handleChange} className="w-full bg-gray-900 border border-white/10 rounded-lg p-3 text-white focus:ring-2 focus:ring-cyan-500 outline-none" />
              </div>
              <div>
                <label className="block text-xs font-bold text-gray-400 uppercase tracking-widest mb-1">Username</label>
                <input type="text" name="username" required value={formData.username} onChange={handleChange} className="w-full bg-gray-900 border border-white/10 rounded-lg p-3 text-white focus:ring-2 focus:ring-cyan-500 outline-none" />
              </div>
            </>
          )}
          
          <div>
            <label className="block text-xs font-bold text-gray-400 uppercase tracking-widest mb-1">E-mail</label>
            <input type="email" name="email" required value={formData.email} onChange={handleChange} className="w-full bg-gray-900 border border-white/10 rounded-lg p-3 text-white focus:ring-2 focus:ring-cyan-500 outline-none" />
          </div>

          <div>
            <label className="block text-xs font-bold text-gray-400 uppercase tracking-widest mb-1">Senha</label>
            <input type="password" name="password" required value={formData.password} onChange={handleChange} className="w-full bg-gray-900 border border-white/10 rounded-lg p-3 text-white focus:ring-2 focus:ring-cyan-500 outline-none" />
          </div>

          {!isLogin && (
            <>
                <div>
                    <label className="block text-xs font-bold text-gray-400 uppercase tracking-widest mb-1">Área de Atuação</label>
                    <select name="area" value={formData.area} onChange={handleChange} className="w-full bg-gray-900 border border-white/10 rounded-lg p-3 text-white focus:ring-2 focus:ring-cyan-500 outline-none">
                        {AREAS.map(a => <option key={a} value={a}>{a}</option>)}
                    </select>
                </div>
                {formData.area === 'Outra' && (
                    <input type="text" name="customArea" placeholder="Digite sua área..." value={formData.customArea} onChange={handleChange} className="w-full bg-gray-900 border border-white/10 rounded-lg p-3 text-white focus:ring-2 focus:ring-cyan-500 outline-none" />
                )}

                <div className="flex items-start gap-3 p-3 bg-white/5 rounded-lg border border-white/10">
                    <input type="checkbox" checked={acceptedLgpd} onChange={() => setAcceptedLgpd(!acceptedLgpd)} className="mt-1 w-4 h-4 rounded text-cyan-500 focus:ring-cyan-500 bg-gray-900 border-white/20" />
                    <div className="text-xs text-gray-400 leading-tight">
                        Eu li e aceito a <button type="button" onClick={() => setShowLgpd(true)} className="text-cyan-400 underline">Política de Privacidade (LGPD)</button> e entendo que sou o único <strong>responsável pelos dados inseridos</strong> nesta aplicação.
                    </div>
                </div>
            </>
          )}

          {error && <p className="text-red-500 text-sm font-bold text-center animate-pulse">{error}</p>}

          <Button type="submit" className="w-full py-4 font-black uppercase tracking-widest">
            {isLogin ? 'Entrar no Hub' : 'Criar Minha Conta'}
          </Button>

          <button type="button" onClick={() => setIsLogin(!isLogin)} className="w-full text-center text-sm text-gray-400 hover:text-white transition-colors">
            {isLogin ? 'Não tem conta? Cadastre-se' : 'Já tem conta? Faça Login'}
          </button>
        </form>
      </Card>

      {/* LGPD Modal */}
      {showLgpd && (
        <div className="fixed inset-0 bg-black/90 backdrop-blur-sm flex items-center justify-center z-[100] p-4">
            <Card className="max-w-2xl border-cyan-500/40">
                <h2 className="text-2xl font-black text-white mb-4">Aviso Legal e LGPD</h2>
                <div className="text-sm text-gray-300 space-y-4 max-h-[60vh] overflow-y-auto pr-4 mb-6">
                    <p><strong>1. Coleta de Dados:</strong> Coletamos apenas os dados necessários para o funcionamento da plataforma (nome, e-mail, área de atuação).</p>
                    <p><strong>2. Uso de IA:</strong> Seus dados de negócio serão processados pelo Google Gemini para gerar estratégias de marketing. Não insira informações sensíveis ou sigilosas.</p>
                    <p><strong>3. Responsabilidade:</strong> Você é o único responsável pela veracidade e legalidade das informações inseridas sobre o seu negócio.</p>
                    <p><strong>4. Exclusão:</strong> Você pode solicitar a exclusão da sua conta a qualquer momento via suporte.</p>
                </div>
                <Button onClick={() => { setAcceptedLgpd(true); setShowLgpd(false); }} className="w-full">Li e Entendi</Button>
            </Card>
        </div>
      )}
    </div>
  );
};

export default Auth;
