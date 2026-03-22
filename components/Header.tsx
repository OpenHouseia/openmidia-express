
import React, { useContext } from 'react';
import { View } from '../types';
import { SparklesIcon, Squares2X2Icon, PaintBrushIcon, MapIcon, MegaphoneIcon, ChartPieIcon, ShareIcon, BoltIcon } from './common/icons/Icons';
import { AppContext } from '../AppContext';

interface HeaderProps {
  currentView: View;
  setCurrentView: (view: View) => void;
  onOpenPricing: () => void;
}

const Header: React.FC<HeaderProps> = ({ currentView, setCurrentView, onOpenPricing }) => {
  const { currentUser, logout } = useContext(AppContext);

  const NavButton: React.FC<{
    view: View;
    icon: React.ReactNode;
    label: string;
  }> = ({ view, icon, label }) => (
    <button
      onClick={() => setCurrentView(view)}
      className={`flex flex-col items-center justify-center p-2 rounded-lg transition-colors duration-200 w-16 sm:w-20 flex-shrink-0 ${
        currentView === view
          ? 'text-cyan-400'
          : 'text-gray-500 hover:text-cyan-400'
      }`}
    >
      {icon}
      <span className="text-xs font-medium mt-1">{label}</span>
    </button>
  );

  return (
    <header className="sticky top-0 z-50 bg-black/30 backdrop-blur-lg border-b border-white/10">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          <div className="flex items-center">
            <SparklesIcon className="h-8 w-8 text-cyan-400" />
            <h1 className="ml-2 text-xl font-bold tracking-tight text-white hidden sm:inline-block">MidIA Express</h1>
          </div>
          
          <nav className="flex items-center justify-center mx-4 overflow-x-auto no-scrollbar">
            <div className="flex items-center space-x-1 sm:space-x-2 bg-gray-900/50 p-1 rounded-full border border-white/10">
              <NavButton view="hub" icon={<Squares2X2Icon className="h-6 w-6" />} label="Hub" />
              <NavButton view="marca" icon={<PaintBrushIcon className="h-6 w-6" />} label="Marca" />
              <NavButton view="gtm" icon={<MapIcon className="h-6 w-6" />} label="Estratégia" />
              <NavButton view="marketing" icon={<MegaphoneIcon className="h-6 w-6" />} label="Marketing" />
              <NavButton view="teaser" icon={<ShareIcon className="h-6 w-6" />} label="Anúncios" />
              <NavButton view="dashboards" icon={<ChartPieIcon className="h-6 w-6" />} label="Painel" />
            </div>
          </nav>

          <div className="flex items-center gap-2 sm:gap-4">
             <button 
                onClick={onOpenPricing}
                className="hidden sm:flex items-center gap-1.5 bg-gradient-to-r from-pink-500 to-purple-600 text-white text-[10px] font-black uppercase tracking-widest px-4 py-2 rounded-full hover:scale-105 transition-transform shadow-lg shadow-pink-500/20"
             >
                <BoltIcon className="w-3 h-3" />
                Assine
             </button>
             <div className="hidden lg:block text-right">
                <p className="text-xs font-bold text-white leading-none">{currentUser?.name}</p>
                <p className="text-[10px] text-gray-500 uppercase tracking-widest">{currentUser?.area}</p>
             </div>
             <button 
                onClick={logout}
                className="text-xs font-bold text-red-400 hover:text-red-300 uppercase tracking-widest p-2 hover:bg-red-500/10 rounded-lg transition-all"
             >
                Sair
             </button>
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;
