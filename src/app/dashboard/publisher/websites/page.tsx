'use client';

import { useEffect, useState } from 'react';
import { useAuth } from '@/context/AuthContext';
import { db } from '@/lib/firebase';
import { collection, query, where, onSnapshot } from 'firebase/firestore';
import type { Site } from '@/lib/types';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Badge } from '@/components/ui/badge';
import { Skeleton } from '@/components/ui/skeleton';
import { Globe } from 'lucide-react';
import { Button } from '@/components/ui/button';
import Link from 'next/link';

function SitesTableSkeleton() {
    return (
      <div className="space-y-2">
        {[...Array(3)].map((_, i) => (
          <Skeleton key={i} className="h-16 w-full" />
        ))}
      </div>
    );
}

function EmptyState() {
    return (
        <div className="text-center py-12 rounded-lg border-2 border-dashed">
            <Globe className="mx-auto h-12 w-12 text-muted-foreground" />
            <h3 className="mt-4 text-xl font-semibold">No Websites Found</h3>
            <p className="mt-2 text-sm text-muted-foreground">You haven't added any websites yet. Add one to start monetizing.</p>
            <Button asChild className="mt-4">
                <Link href="/dashboard/publisher/add-website">Add Your First Website</Link>
            </Button>
        </div>
    );
}

export default function WebsitesPage() {
    const { user } = useAuth();
    const [sites, setSites] = useState<Site[]>([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        if (!user) return;
        setLoading(true);
        const sitesCollection = collection(db, 'sites');
        const q = query(sitesCollection, where('ownerId', '==', user.uid));

        const unsubscribe = onSnapshot(q, (querySnapshot) => {
            const sitesData = querySnapshot.docs.map(doc => ({ id: doc.id, ...doc.data() } as Site));
            setSites(sitesData);
            setLoading(false);
        }, (error) => {
            console.error("Error fetching sites:", error);
            setLoading(false);
        });

        return () => unsubscribe();
    }, [user]);

    const getStatusVariant = (status: Site['status']) => {
        switch (status) {
            case 'approved': return 'default';
            case 'pending': return 'secondary';
            case 'rejected': return 'destructive';
            default: return 'outline';
        }
    }

    return (
        <main className="flex flex-1 flex-col gap-4 p-4 md:gap-8 md:p-6">
            <Card>
                <CardHeader>
                    <CardTitle>Your Websites</CardTitle>
                    <CardDescription>Manage your websites and their approval status.</CardDescription>
                </CardHeader>
                <CardContent>
                    {loading ? <SitesTableSkeleton /> : (
                        sites.length === 0 ? <EmptyState /> : (
                            <div className="rounded-md border">
                                <Table>
                                    <TableHeader>
                                        <TableRow>
                                            <TableHead>URL</TableHead>
                                            <TableHead className="hidden sm:table-cell">Category</TableHead>
                                            <TableHead className="hidden sm:table-cell">Earnings</TableHead>
                                            <TableHead className="text-right">Status</TableHead>
                                        </TableRow>
                                    </TableHeader>
                                    <TableBody>
                                        {sites.map((site) => (
                                            <TableRow key={site.id}>
                                                <TableCell className="font-medium">{site.url}</TableCell>
                                                <TableCell className="hidden sm:table-cell capitalize">{site.category}</TableCell>
                                                <TableCell className="hidden sm:table-cell">${site.earnings.toFixed(2)}</TableCell>
                                                <TableCell className="text-right">
                                                    <Badge variant={getStatusVariant(site.status)} className="capitalize">{site.status}</Badge>
                                                </TableCell>
                                            </TableRow>
                                        ))}
                                    </TableBody>
                                </Table>
                            </div>
                        )
                    )}
                </CardContent>
            </Card>
        </main>
    )
}