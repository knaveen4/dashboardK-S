import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

export default function ScVisitPage() {
  return (
    <div className="flex flex-col gap-6">
      <h1 className="text-2xl font-bold font-headline tracking-tight">SC Visit</h1>
      <Card>
        <CardHeader>
          <CardTitle>SC Visit Data</CardTitle>
        </CardHeader>
        <CardContent>
          <p>This is a placeholder page for SC Visit data and management.</p>
        </CardContent>
      </Card>
    </div>
  );
}
