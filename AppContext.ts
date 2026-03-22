
import React from 'react';
import { MarketSegment, Product, User, UserTier } from './types';

interface AppContextType {
  currentUser: User | null;
  userSegment: MarketSegment | null;
  marketSegments: MarketSegment[];
  products: Product[];
  activeProduct: Product | null;
  login: (user: User) => void;
  logout: () => void;
  addProduct: (product: Omit<Product, 'id' | 'userId'>) => void;
  updateProduct: (product: Product) => void;
  setActiveProduct: (productId: string | null) => void;
  upgradeTier: (tier: UserTier, voucher: string) => void;
}

export const AppContext = React.createContext<AppContextType>({
  currentUser: null,
  userSegment: null,
  marketSegments: [],
  products: [],
  activeProduct: null,
  login: () => {},
  logout: () => {},
  addProduct: () => {},
  updateProduct: () => {},
  setActiveProduct: () => {},
  upgradeTier: () => {},
});
