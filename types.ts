
import React from 'react';

export type UserTier = 'test' | 'pro' | 'premium' | 'business';

export interface User {
  id: string;
  name: string;
  username: string;
  email: string;
  area: string;
  password?: string;
  tier: UserTier;
  voucher?: string;
}

export interface MarketSegment {
  id: string;
  name: string;
  description: string;
  icon: React.FC<{ className?: string }>;
}

export interface Product {
  id: string;
  userId: string;
  name: string;
  description: string;
  targetAudience: string;
  status: 'idea' | 'development' | 'launched';
  pieces?: {
    marca?: number;
    marketing?: number;
    teaser?: number;
  };
}

export interface GtmStage {
  id:string;
  title: string;
  description: string;
  longDescription: string;
  xp: number;
  isCompleted: boolean;
  isLocked: boolean;
  checklist: { id: string; question: string; answer?: string }[];
  quiz: { id: string; question: string; answer?: string }[];
}

export type View = 'auth' | 'hub' | 'marca' | 'gtm' | 'marketing' | 'stageDetail' | 'dashboards' | 'teaser';

export interface ChatMessage {
  sender: 'user' | 'ai';
  text: string;
}
