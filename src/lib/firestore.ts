import {db} from './firebase';
import {
  collection,
  addDoc,
  getDocs,
  query,
  where,
  serverTimestamp,
  doc,
  deleteDoc,
  setDoc,
} from 'firebase/firestore';
import type {Campaign, CampaignType} from './types';

type CampaignInput = {
  ownerId: string;
  title: string;
  campaignType: CampaignType;
  imageUrl: string;
  targetUrl: string;
  cpc: number;
  dailyBudget: number;
};

export async function addCampaign(campaignData: CampaignInput): Promise<string> {
  const campaignsCollection = collection(db, 'campaigns');
  const docRef = await addDoc(campaignsCollection, {
    ...campaignData,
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

export async function getCampaignsForUser(userId: string): Promise<Campaign[]> {
  const campaignsCollection = collection(db, 'campaigns');
  const q = query(campaignsCollection, where('ownerId', '==', userId));
  const querySnapshot = await getDocs(q);
  return querySnapshot.docs.map(
    (doc) => ({id: doc.id, ...doc.data()} as Campaign)
  );
}

export async function deleteCampaign(campaignId: string): Promise<void> {
  const campaignDoc = doc(db, 'campaigns', campaignId);
  await deleteDoc(campaignDoc);
}

export async function createUserProfile(userId: string, email: string) {
  const userRef = doc(db, 'users', userId);
  return setDoc(
    userRef,
    {
      email,
      balance: 0,
      createdAt: serverTimestamp(),
    },
    {merge: true}
  );
}
