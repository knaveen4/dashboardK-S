"use client";

import Link from 'next/link';
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Badge } from '@/components/ui/badge';
import { MOCK_USERS } from "@/lib/mock-data";
import { PlusCircle } from 'lucide-react';
import { useAuth } from '@/hooks/use-auth';
import { ROLE_HIERARCHY } from '@/lib/constants';

export default function UsersPage() {
    const { user } = useAuth();
    if (!user) return null;

    // Filter users that the current user is allowed to see
    const visibleUsers = MOCK_USERS.filter(u => {
        // Super Admins and Admins can see everyone
        if (ROLE_HIERARCHY[user.role] >= ROLE_HIERARCHY['Admin']) {
            return true;
        }
        // Other roles can see users with a lower or equal role hierarchy
        return ROLE_HIERARCHY[user.role] >= ROLE_HIERARCHY[u.role];
    });


  return (
    <div className="flex flex-col gap-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold font-headline tracking-tight">User Management</h1>
          <p className="text-muted-foreground">
            View, create, and manage user accounts.
          </p>
        </div>
        <Button asChild>
          <Link href="/users/create">
            <PlusCircle className="mr-2 h-4 w-4" />
            Create User
          </Link>
        </Button>
      </div>
      <Card>
        <CardHeader>
          <CardTitle>Users List</CardTitle>
          <CardDescription>A list of all users in the system.</CardDescription>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Name</TableHead>
                <TableHead>Email</TableHead>
                <TableHead>Role</TableHead>
                <TableHead>Location</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {visibleUsers.map((u) => (
                <TableRow key={u.id}>
                  <TableCell className="font-medium">{u.name}</TableCell>
                  <TableCell>{u.email}</TableCell>
                  <TableCell>
                    <Badge variant="secondary">{u.role}</Badge>
                  </TableCell>
                  <TableCell>
                    {[u.state, u.district, u.mandal, u.village].filter(loc => loc !== 'N/A').join(', ') || 'N/A'}
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>
    </div>
  );
}
