import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

export default function MandalPage() {
  return (
    <div className="flex flex-col gap-6">
      <h1 className="text-2xl font-bold font-headline tracking-tight">Mandal Management</h1>
      <Card>
        <CardHeader>
          <CardTitle>Mandal Data</CardTitle>
        </CardHeader>
        <CardContent>
          <p>This is a placeholder page for Mandal level data and management.</p>
        </CardContent>
      </Card>
    </div>
  );
}
