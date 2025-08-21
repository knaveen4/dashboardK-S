import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

export default function StatePage() {
  return (
    <div className="flex flex-col gap-6">
      <h1 className="text-2xl font-bold font-headline tracking-tight">State Management</h1>
      <Card>
        <CardHeader>
          <CardTitle>State Data</CardTitle>
        </CardHeader>
        <CardContent>
          <p>This is a placeholder page for State level data and management.</p>
        </CardContent>
      </Card>
    </div>
  );
}
