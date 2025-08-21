import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

export default function BeneficiaryPage() {
  return (
    <div className="flex flex-col gap-6">
      <h1 className="text-2xl font-bold font-headline tracking-tight">Beneficiary Management</h1>
      <Card>
        <CardHeader>
          <CardTitle>Beneficiary Data</CardTitle>
        </CardHeader>
        <CardContent>
          <p>This is a placeholder page for Beneficiary data and management.</p>
        </CardContent>
      </Card>
    </div>
  );
}
