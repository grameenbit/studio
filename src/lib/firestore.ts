import { db } from './firebase';
import { collection, addDoc, getDocs, query, where, serverTimestamp, doc, deleteDoc, Timestamp } from 'firebase/firestore';
import type { Ad, AdType } from './types';

type AdInput = {
  userId: string;
  title: string;
  adType: AdType;
  imageUrl: string;
  targetUrl: string;
};

export async function addAd(adData: AdInput): Promise<string> {
  const adsCollection = collection(db, 'ads');
  const docRef = await addDoc(adsCollection, {
    ...adData,
    performance: {
      impressions: 0,
      clicks: 0,
      conversions: 0,
      cost: 0,
      placement: 'default',
    },
    createdAt: serverTimestamp(),
    updatedAt: serverTimestamp(),
  });
  return docRef.id;
}

export async function getAdsForUser(userId: string): Promise<Ad[]> {
  const adsCollection = collection(db, 'ads');
  const q = query(adsCollection, where('userId', '==', userId));
  const querySnapshot = await getDocs(q);
  return querySnapshot.docs.map(doc => ({ id: doc.id, ...doc.data() } as Ad));
}


export async function deleteAd(adId: string): Promise<void> {
  const adDoc = doc(db, 'ads', adId);
  await deleteDoc(adDoc);
}
