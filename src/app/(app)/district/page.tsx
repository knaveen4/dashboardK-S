import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

export default function DistrictPage() {
  return (
    <div className="flex flex-col gap-6">
      <h1 className="text-2xl font-bold font-headline tracking-tight">District Management</h1>
      <Card>
        <CardHeader>
          <CardTitle>District Data</CardTitle>
        </CardHeader>
        <CardContent>
          <p>This is a placeholder page for District level data and management.</p>
        </CardContent>
      </Card>
    </div>
  );
}
