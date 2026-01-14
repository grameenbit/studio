'use server';

import type {Timestamp} from 'firebase/firestore';

export type CampaignType = 'interstitial' | 'banner' | 'in-page push';

export interface Campaign {
  id: string;
  ownerId: string;
  title: string;
  campaignType: CampaignType;
  imageUrl: string;
  targetUrl: string;
  cpc: number;
  dailyBudget: number;
  createdAt: Timestamp;
  updatedAt: Timestamp;
  performance: {
    impressions: number;
    clicks: number;
    conversions: number;
    cost: number;
    placement: string;
  };
}

export interface UserProfile {
  id: string;
  email: string;
  balance: number;
  createdAt: Timestamp;
}

export interface Site {
    id: string;
    ownerId: string;
    url: string;
    category: string;
    status: 'pending' | 'approved' | 'rejected';
    earnings: number;
    createdAt: Timestamp;
}
