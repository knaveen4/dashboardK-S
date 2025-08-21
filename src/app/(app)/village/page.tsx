import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

export default function VillagePage() {
  return (
    <div className="flex flex-col gap-6">
      <h1 className="text-2xl font-bold font-headline tracking-tight">Village Management</h1>
      <Card>
        <CardHeader>
          <CardTitle>Village Data</CardTitle>
        </CardHeader>
        <CardContent>
          <p>This is a placeholder page for Village level data and management.</p>
        </CardContent>
      </Card>
    </div>
  );
}
