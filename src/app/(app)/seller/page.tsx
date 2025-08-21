import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

export default function SellerPage() {
  return (
    <div className="flex flex-col gap-6">
      <h1 className="text-2xl font-bold font-headline tracking-tight">Seller Management</h1>
      <Card>
        <CardHeader>
          <CardTitle>Seller Data</CardTitle>
        </CardHeader>
        <CardContent>
          <p>This is a placeholder page for Seller data and management.</p>
        </CardContent>
      </Card>
    </div>
  );
}
