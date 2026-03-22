
import React, { useState, useEffect } from 'react';
import { MarketSegment, GtmStage, View, Product, User, UserTier } from './types';
import { INITIAL_GTM_STAGES, MARKET_SEGMENTS } from './constants';
import Header from './components/Header';
import GtmJourneyMap from './components/GtmJourneyMap';
import Hub from './components/Dashboard';
import AiAssistant from './components/AiAssistant';
import { AppContext } from './AppContext';
import StageDetailView from './components/StageDetailView';
import Marca from './components/Marca';
import MarketingPlan from './components/MarketingPlan';
import Onboarding from './components/Onboarding';
import Dashboards from './components/Dashboards';
import TeaserGenerator from './components/TeaserGenerator';
import Auth from './components/Auth';
import PricingModal from './components/PricingModal';


export default function App() {
  const [currentUser, setCurrentUser] = useState<User | null>(null);
  const [userSegment, setUserSegment] = useState<MarketSegment | null>(null);
  const [gtmStages, setGtmStages] = useState<GtmStage[]>(INITIAL_GTM_STAGES);
  const [currentView, setCurrentView] = useState<View>('hub');
  const [activeStageId, setActiveStageId] = useState<string | null>(null);
  const [showOnboarding, setShowOnboarding] = useState(false);
  const [showPricing, setShowPricing] = useState(false);
  const [products, setProducts] = useState<Product[]>([]);
  const [activeProduct, setActiveProduct] = useState<Product | null>(null);


  useEffect(() => {
    const savedUser = localStorage.getItem('midia_user');
    if (savedUser) {
      const user = JSON.parse(savedUser);
      setCurrentUser(user);
      
      const onboardingCompleted = localStorage.getItem(`onboarding_completed_${user.id}`);
      if (!onboardingCompleted) setShowOnboarding(true);
    }

    if (MARKET_SEGMENTS.length > 0) {
      setUserSegment(MARKET_SEGMENTS[0]);
    }
  }, []);

  useEffect(() => {
    if (currentUser) {
      const allProducts = JSON.parse(localStorage.getItem('products') || '[]');
      const userProducts = allProducts.filter((p: Product) => p.userId === currentUser.id);
      setProducts(userProducts);

      const savedActiveProductId = localStorage.getItem(`active_product_id_${currentUser.id}`);
      if (savedActiveProductId) {
        const foundActiveProduct = userProducts.find((p: Product) => p.id === savedActiveProductId);
        if (foundActiveProduct) setActiveProduct(foundActiveProduct);
      } else {
        setActiveProduct(null);
      }
    } else {
      setProducts([]);
      setActiveProduct(null);
    }
  }, [currentUser]);


  const handleOnboardingComplete = () => {
    if (currentUser) {
      localStorage.setItem(`onboarding_completed_${currentUser.id}`, 'true');
    }
    setShowOnboarding(false);
  };

  const login = (user: User) => {
    localStorage.setItem('midia_user', JSON.stringify(user));
    setCurrentUser(user);
    
    const onboardingCompleted = localStorage.getItem(`onboarding_completed_${user.id}`);
    if (!onboardingCompleted) {
      setShowOnboarding(true);
    } else {
      setCurrentView('hub');
    }
  };

  const logout = () => {
    localStorage.removeItem('midia_user');
    setCurrentUser(null);
    setShowOnboarding(false);
    setShowPricing(false);
    setCurrentView('auth');
  };

  const upgradeTier = (tier: UserTier, voucher: string) => {
    if (!currentUser) return;
    const updatedUser = { ...currentUser, tier, voucher };
    setCurrentUser(updatedUser);
    localStorage.setItem('midia_user', JSON.stringify(updatedUser));
    
    const users = JSON.parse(localStorage.getItem('users') || '[]');
    const updatedUsers = users.map((u: User) => u.id === currentUser.id ? updatedUser : u);
    localStorage.setItem('users', JSON.stringify(updatedUsers));
  };
  
  const addProduct = (productData: Omit<Product, 'id' | 'userId'>) => {
    if (!currentUser) return;
    
    const tier = currentUser.tier || 'test';
    const limits = {
      test: 1,
      pro: 5,
      premium: 12,
      business: 50
    };

    if (products.length >= limits[tier]) {
      setShowPricing(true);
      return;
    }

    const newProduct: Product = { 
      ...productData, 
      id: Date.now().toString(),
      userId: currentUser.id,
      pieces: { marca: 0, marketing: 0, teaser: 0 }
    };
    
    const allProducts = JSON.parse(localStorage.getItem('products') || '[]');
    const updatedAllProducts = [...allProducts, newProduct];
    localStorage.setItem('products', JSON.stringify(updatedAllProducts));
    
    setProducts(prev => [...prev, newProduct]);
    setActiveProduct(newProduct);
    localStorage.setItem(`active_product_id_${currentUser.id}`, newProduct.id);
  };

  const updateProduct = (updatedProduct: Product) => {
      const allProducts = JSON.parse(localStorage.getItem('products') || '[]');
      const updatedAllProducts = allProducts.map((p: Product) => p.id === updatedProduct.id ? updatedProduct : p);
      localStorage.setItem('products', JSON.stringify(updatedAllProducts));

      setProducts(prev => prev.map(p => p.id === updatedProduct.id ? updatedProduct : p));
      if (activeProduct?.id === updatedProduct.id) {
          setActiveProduct(updatedProduct);
      }
  };

  const handleSetActiveProduct = (productId: string | null) => {
      if (!currentUser) return;
      if (productId === null) {
          setActiveProduct(null);
          localStorage.removeItem(`active_product_id_${currentUser.id}`);
          return;
      }
      const productToActivate = products.find(p => p.id === productId);
      setActiveProduct(productToActivate || null);
      localStorage.setItem(`active_product_id_${currentUser.id}`, productId);
  };


  const completeStage = (stageId: string) => {
    const updatedStages = gtmStages.map(stage => {
      if (stage.id === stageId && !stage.isCompleted) {
        return { ...stage, isCompleted: true };
      }
      return stage;
    });
    setGtmStages(updatedStages);
    setCurrentView('gtm');
    setActiveStageId(null);
  };

  const navigateToStage = (stageId: string) => {
    setActiveStageId(stageId);
    setCurrentView('stageDetail');
  };
  
  const activeStage = gtmStages.find(s => s.id === activeStageId);

  const renderContent = () => {
    if (!currentUser) {
      return <Auth onLogin={login} />;
    }

    if (showOnboarding) {
       return <Onboarding onComplete={handleOnboardingComplete} />;
    }

    if (!userSegment) {
      return (
        <div className="min-h-screen flex items-center justify-center">
            <div className="animate-spin rounded-full h-16 w-16 border-t-2 border-b-2 border-cyan-400"></div>
        </div>
      );
    }

    switch (currentView) {
      case 'hub':
        return <Hub stages={gtmStages} setCurrentView={setCurrentView} onOpenPricing={() => setShowPricing(true)} />;
      case 'marca':
        return <Marca onOpenPricing={() => setShowPricing(true)} />;
      case 'gtm':
        return <GtmJourneyMap stages={gtmStages} onStageSelect={navigateToStage} />;
      case 'marketing':
        return <MarketingPlan onOpenPricing={() => setShowPricing(true)} />;
      case 'teaser':
        return <TeaserGenerator onOpenPricing={() => setShowPricing(true)} />;
       case 'dashboards':
        return <Dashboards />;
      case 'stageDetail':
         return activeStage ? <StageDetailView stage={activeStage} onComplete={completeStage} /> : <GtmJourneyMap stages={gtmStages} onStageSelect={navigateToStage} />;
      default:
        return <Hub stages={gtmStages} setCurrentView={setCurrentView} onOpenPricing={() => setShowPricing(true)} />;
    }
  };

  return (
    <AppContext.Provider value={{ 
        currentUser,
        login,
        logout,
        userSegment, 
        marketSegments: MARKET_SEGMENTS,
        products,
        activeProduct,
        addProduct,
        updateProduct,
        setActiveProduct: handleSetActiveProduct,
        upgradeTier
      }}>
      <div className="bg-[#0D001F] min-h-screen text-gray-200">
        {showPricing && (
          <PricingModal 
            onClose={() => setShowPricing(false)} 
            userName={currentUser?.name?.split(' ')[0] || ''} 
          />
        )}
        <main className="transition-opacity duration-500">
          {currentUser && !showOnboarding && userSegment && (
            <Header
              currentView={currentView}
              setCurrentView={setCurrentView}
              onOpenPricing={() => setShowPricing(true)}
            />
          )}
          {renderContent()}
        </main>
        {currentUser && !showOnboarding && userSegment && <AiAssistant />}
      </div>
    </AppContext.Provider>
  );
}
