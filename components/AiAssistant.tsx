
import React, { useState, useRef, useEffect, useContext } from 'react';
import { ChatMessage } from '../types';
import { getAiResponse } from '../services/geminiService';
import { PaperAirplaneIcon, ChatBubbleLeftRightIcon, SparklesIcon } from './common/icons/Icons';
import { AppContext } from '../AppContext';

const AiAssistant: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const { userSegment, activeProduct, currentUser } = useContext(AppContext);

  useEffect(() => {
    if (isOpen && messages.length === 0) {
      const firstName = currentUser?.name?.split(' ')[0] || 'Empreendedor';
      let welcomeMessage = `Olá, ${firstName}! Sou seu assistente do MidIA Express. Sou especialista em marketing digital estratégico para fazer seu negócio crescer. Como posso ajudar a alavancar seu negócio hoje?`;
      if(activeProduct) {
        welcomeMessage = `Olá, ${firstName}! Como posso te ajudar a fazer o projeto "${activeProduct.name}" crescer hoje? Estou pronto para turbinar seu marketing!`
      }
      setMessages([{ sender: 'ai', text: welcomeMessage }]);
    }
  }, [isOpen, messages.length, userSegment, activeProduct, currentUser]);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  const handleSend = async () => {
    if (input.trim() === '' || isLoading) return;

    const userMessage: ChatMessage = { sender: 'user', text: input };
    setMessages(prev => [...prev, userMessage]);
    setInput('');
    setIsLoading(true);

    const productContext = activeProduct 
      ? `O usuário está trabalhando no negócio/produto "${activeProduct.name}", que é "${activeProduct.description}" para o público "${activeProduct.targetAudience}".`
      : "O usuário ainda não detalhou seu negócio.";

    const prompt = `
      Você é o assistente do MidIA Express, um mentor amigável e focado em resultados rápidos. 
      Sempre chame o usuário pelo primeiro nome: "${currentUser?.name?.split(' ')[0]}".
      Aja como um sócio estrategista, focado em Marketing Digital e crescimento acelerado para PMEs no Brasil.
      O segmento de mercado informado é "${userSegment?.name || 'Geral'}".
      ${productContext}
      A pergunta de ${currentUser?.name?.split(' ')[0]} é: "${input}"
      Responda de forma pessoal, direta e motivadora. Use markdown.
    `;

    const aiResponseText = await getAiResponse(prompt);
    const aiMessage: ChatMessage = { sender: 'ai', text: aiResponseText };
    setMessages(prev => [...prev, aiMessage]);
    setIsLoading(false);
  };

  const handleKeyPress = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Enter') {
      handleSend();
    }
  };

  return (
    <>
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="fixed bottom-6 right-6 bg-gradient-to-r from-cyan-400 to-blue-500 text-white w-16 h-16 rounded-full shadow-lg flex items-center justify-center transition-transform transform hover:scale-110 focus:outline-none z-50 shadow-cyan-500/40"
      >
        <ChatBubbleLeftRightIcon className="h-8 w-8" />
      </button>

      {isOpen && (
        <div className="fixed bottom-24 right-4 sm:right-6 w-[calc(100%-2rem)] sm:w-full max-w-md h-[60vh] bg-black/50 backdrop-blur-xl border border-white/20 rounded-2xl shadow-2xl flex flex-col z-50 transition-all duration-300 origin-bottom-right">
          <div className="flex items-center p-4 border-b border-white/20">
            <SparklesIcon className="w-6 h-6 text-cyan-400 mr-2"/>
            <h3 className="font-bold text-lg text-white">Mentor MidIA Express</h3>
          </div>

          <div className="flex-1 p-4 overflow-y-auto">
            <div className="space-y-4">
              {messages.map((msg, index) => (
                <div key={index} className={`flex items-end gap-2 ${msg.sender === 'user' ? 'justify-end' : 'justify-start'}`}>
                  {msg.sender === 'ai' && <div className="w-8 h-8 rounded-full bg-cyan-500 flex items-center justify-center flex-shrink-0"><SparklesIcon className="w-5 h-5 text-white"/></div>}
                  <div
                    className={`max-w-xs md:max-w-sm px-4 py-2 rounded-2xl ${
                      msg.sender === 'user'
                        ? 'bg-gradient-to-r from-cyan-500 to-blue-600 text-white rounded-br-none'
                        : 'bg-gray-800 text-gray-200 rounded-bl-none'
                    }`}
                  >
                    <div className="text-sm prose prose-sm prose-invert max-w-none" dangerouslySetInnerHTML={{ __html: msg.text.replace(/\n/g, '<br />') }}></div>
                  </div>
                </div>
              ))}
              {isLoading && (
                 <div className="flex items-end gap-2 justify-start">
                    <div className="w-8 h-8 rounded-full bg-cyan-500 flex items-center justify-center flex-shrink-0"><SparklesIcon className="w-5 h-5 text-white"/></div>
                    <div className="max-w-xs md:max-w-sm px-4 py-2 rounded-2xl bg-gray-800 text-gray-200 rounded-bl-none">
                        <div className="flex items-center space-x-1">
                            <div className="w-2 h-2 bg-cyan-400 rounded-full animate-pulse"></div>
                            <div className="w-2 h-2 bg-cyan-400 rounded-full animate-pulse" style={{ animationDelay: '0.2s' }}></div>
                            <div className="w-2 h-2 bg-cyan-400 rounded-full animate-pulse" style={{ animationDelay: '0.4s' }}></div>
                        </div>
                    </div>
                </div>
              )}
              <div ref={messagesEndRef} />
            </div>
          </div>
          
          <div className="p-4 border-t border-white/20">
            <div className="relative">
              <input
                type="text"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyPress={handleKeyPress}
                placeholder="Pergunte algo para seu mentor..."
                className="w-full pl-4 pr-12 py-3 bg-gray-900 border border-white/20 rounded-full focus:outline-none focus:ring-2 focus:ring-cyan-500 transition text-white"
                disabled={isLoading}
              />
              <button onClick={handleSend} className="absolute right-1.5 top-1/2 -translate-y-1/2 p-2 bg-gradient-to-r from-cyan-400 to-blue-500 text-white rounded-full hover:from-cyan-500 hover:to-blue-600 disabled:bg-gray-500" disabled={isLoading}>
                <PaperAirplaneIcon className="h-5 w-5" />
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
};

export default AiAssistant;
