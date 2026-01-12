"use client";

import { useAuth } from "@/context/AuthContext";
import { deleteAd } from "@/lib/firestore";
import type { Ad } from "@/lib/types";
import { useToast } from "@/hooks/use-toast";
import { collection, query, where, onSnapshot, orderBy } from "firebase/firestore";
import { db } from "@/lib/firebase";
import { useEffect, useState } from "react";
import Image from "next/image";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { MoreHorizontal, Trash2 } from "lucide-react";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from "@/components/ui/alert-dialog";
import { Skeleton } from "@/components/ui/skeleton";
import Link from "next/link";
import { PlaceHolderImages } from "@/lib/placeholder-images";


function AdTableSkeleton() {
  return (
    <div className="space-y-2">
      {[...Array(5)].map((_, i) => (
        <Skeleton key={i} className="h-16 w-full" />
      ))}
    </div>
  );
}

function EmptyState() {
    const emptyStateImage = PlaceHolderImages.find(p => p.id === 'empty-state');
    return (
        <div className="text-center py-12">
            {emptyStateImage && (
                <Image
                    src={emptyStateImage.imageUrl}
                    alt={emptyStateImage.description}
                    width={300}
                    height={200}
                    className="mx-auto mb-4 rounded-lg"
                    data-ai-hint={emptyStateImage.imageHint}
                />
            )}
            <h3 className="text-xl font-semibold mb-2">No Ads Found</h3>
            <p className="text-muted-foreground mb-4">It looks like you haven&apos;t created any ads yet.</p>
            <Button asChild>
                <Link href="/dashboard/create-ad">Create Your First Ad</Link>
            </Button>
        </div>
    );
}

export default function AdTable() {
  const { user } = useAuth();
  const [ads, setAds] = useState<Ad[]>([]);
  const [loading, setLoading] = useState(true);
  const { toast } = useToast();

  useEffect(() => {
    if (!user) return;

    setLoading(true);
    const adsCollection = collection(db, "ads");
    const q = query(adsCollection, where("userId", "==", user.uid), orderBy("createdAt", "desc"));

    const unsubscribe = onSnapshot(q, (querySnapshot) => {
      const adsData = querySnapshot.docs.map(
        (doc) => ({ id: doc.id, ...doc.data() } as Ad)
      );
      setAds(adsData);
      setLoading(false);
    }, (error) => {
      console.error("Error fetching ads:", error);
      toast({
        variant: "destructive",
        title: "Error",
        description: "Could not fetch ads.",
      });
      setLoading(false);
    });

    return () => unsubscribe();
  }, [user, toast]);

  const handleDelete = async (adId: string) => {
    try {
      await deleteAd(adId);
      toast({
        title: "Success",
        description: "Ad deleted successfully.",
      });
    } catch (error) {
      toast({
        variant: "destructive",
        title: "Error",
        description: "Could not delete ad.",
      });
    }
  };

  if (loading) {
    return <AdTableSkeleton />;
  }

  if (ads.length === 0) {
    return <EmptyState />;
  }

  const getVariantForAdType = (adType: Ad['adType']): 'default' | 'secondary' | 'outline' => {
      switch (adType) {
        case 'banner': return 'default';
        case 'interstitial': return 'secondary';
        case 'in-page push': return 'outline';
        default: return 'default';
      }
  }

  return (
    <div className="rounded-md border">
        <Table>
        <TableHeader>
            <TableRow>
            <TableHead className="hidden w-[100px] sm:table-cell">
                <span className="sr-only">Image</span>
            </TableHead>
            <TableHead>Title</TableHead>
            <TableHead>Type</TableHead>
            <TableHead className="hidden md:table-cell">Impressions</TableHead>
            <TableHead className="hidden md:table-cell">Clicks</TableHead>
            <TableHead>
                <span className="sr-only">Actions</span>
            </TableHead>
            </TableRow>
        </TableHeader>
        <TableBody>
            {ads.map((ad) => (
            <TableRow key={ad.id}>
                <TableCell className="hidden sm:table-cell">
                <Image
                    alt={ad.title}
                    className="aspect-square rounded-md object-cover"
                    height="64"
                    src={ad.imageUrl}
                    width="64"
                />
                </TableCell>
                <TableCell className="font-medium">{ad.title}</TableCell>
                <TableCell>
                <Badge variant={getVariantForAdType(ad.adType)} className="capitalize">{ad.adType}</Badge>
                </TableCell>
                <TableCell className="hidden md:table-cell">{ad.performance.impressions.toLocaleString()}</TableCell>
                <TableCell className="hidden md:table-cell">{ad.performance.clicks.toLocaleString()}</TableCell>
                <TableCell>
                <AlertDialog>
                    <DropdownMenu>
                    <DropdownMenuTrigger asChild>
                        <Button aria-haspopup="true" size="icon" variant="ghost">
                        <MoreHorizontal className="h-4 w-4" />
                        <span className="sr-only">Toggle menu</span>
                        </Button>
                    </DropdownMenuTrigger>
                    <DropdownMenuContent align="end">
                        <AlertDialogTrigger asChild>
                            <DropdownMenuItem className="text-destructive focus:text-destructive">
                                <Trash2 className="mr-2 h-4 w-4"/>
                                Delete
                            </DropdownMenuItem>
                        </AlertDialogTrigger>
                    </DropdownMenuContent>
                    </DropdownMenu>
                    <AlertDialogContent>
                    <AlertDialogHeader>
                        <AlertDialogTitle>Are you sure?</AlertDialogTitle>
                        <AlertDialogDescription>
                        This action cannot be undone. This will permanently delete this ad from our servers.
                        </AlertDialogDescription>
                    </AlertDialogHeader>
                    <AlertDialogFooter>
                        <AlertDialogCancel>Cancel</AlertDialogCancel>
                        <AlertDialogAction onClick={() => handleDelete(ad.id)} className="bg-destructive hover:bg-destructive/90">
                        Delete
                        </AlertDialogAction>
                    </AlertDialogFooter>
                    </AlertDialogContent>
                </AlertDialog>
                </TableCell>
            </TableRow>
            ))}
        </TableBody>
        </Table>
    </div>
  );
}
