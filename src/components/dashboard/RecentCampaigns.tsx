'use client';

import { useAuth } from '@/context/AuthContext';
import { db } from '@/lib/firebase';
import type { Campaign } from '@/lib/types';
import { collection, onSnapshot, query, where } from 'firebase/firestore';
import {
  ArrowUpRight,
  MoreVertical,
  PlusCircle,
  Zap,
} from 'lucide-react';
import Link from 'next/link';
import { useEffect, useState } from 'react';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { Skeleton } from '@/components/ui/skeleton';

function RecentCampaignsSkeleton() {
  return (
    <div className="space-y-4">
      {[...Array(3)].map((_, i) => (
        <div key={i} className="flex items-center justify-between">
          <div className="flex items-center gap-4">
            <Skeleton className="h-10 w-10 rounded-lg" />
            <div className="space-y-1">
              <Skeleton className="h-4 w-24" />
              <Skeleton className="h-3 w-16" />
            </div>
          </div>
          <div className="text-right">
            <Skeleton className="h-4 w-12" />
            <Skeleton className="h-3 w-20 mt-1" />
          </div>
        </div>
      ))}
    </div>
  );
}

function EmptyState() {
  return (
    <div className="text-center py-8">
      <h3 className="text-xl font-semibold mb-2">No Campaigns Yet</h3>
      <p className="text-muted-foreground mb-4">
        Start by creating your first advertising campaign.
      </p>
      <Button asChild>
        <Link href="/dashboard/create-ad">
          <PlusCircle className="mr-2 h-4 w-4" />
          Create Campaign
        </Link>
      </Button>
    </div>
  );
}

export default function RecentCampaigns() {
  const { user } = useAuth();
  const [campaigns, setCampaigns] = useState<Campaign[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!user) return;

    setLoading(true);
    const campaignsCollection = collection(db, 'campaigns');
    const q = query(campaignsCollection, where('ownerId', '==', user.uid));

    const unsubscribe = onSnapshot(
      q,
      (querySnapshot) => {
        const campaignsData = querySnapshot.docs.map(
          (doc) => ({ id: doc.id, ...doc.data() } as Campaign)
        );
        setCampaigns(campaignsData);
        setLoading(false);
      },
      (error) => {
        console.error('Error fetching campaigns:', error);
        setLoading(false);
      }
    );

    return () => unsubscribe();
  }, [user]);

  return (
    <Card>
      <CardHeader className="flex flex-row items-center justify-between">
        <CardTitle>Recent Campaigns</CardTitle>
        <Button variant="ghost" size="sm" asChild>
          <Link href="/dashboard">
            View All <ArrowUpRight className="ml-2 h-4 w-4" />
          </Link>
        </Button>
      </CardHeader>
      <CardContent>
        {loading ? (
          <RecentCampaignsSkeleton />
        ) : campaigns.length === 0 ? (
          <EmptyState />
        ) : (
          <div className="space-y-4">
            {campaigns.slice(0, 5).map((campaign) => (
              <div
                key={campaign.id}
                className="flex items-center justify-between"
              >
                <div className="flex items-center gap-4">
                  <div className="bg-muted p-2 rounded-lg">
                    <Zap className="h-6 w-6 text-primary" />
                  </div>
                  <div>
                    <p className="font-semibold">{campaign.title}</p>
                    <p className="text-sm text-muted-foreground capitalize">
                      {campaign.campaignType}
                    </p>
                  </div>
                </div>
                <div className="text-right">
                  <p className="font-semibold">
                    {campaign.performance.impressions.toLocaleString()}
                  </p>
                  <p className="text-xs text-muted-foreground">Impressions</p>
                </div>
              </div>
            ))}
          </div>
        )}
      </CardContent>
    </Card>
  );
}
