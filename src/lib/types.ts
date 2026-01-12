import type { Timestamp } from 'firebase/firestore';

export type AdType = 'interstitial' | 'banner' | 'in-page push';

export interface Ad {
  id: string;
  userId: string;
  title: string;
  adType: AdType;
  imageUrl: string;
  targetUrl: string;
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
