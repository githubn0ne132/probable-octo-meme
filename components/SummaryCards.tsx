import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { formatCurrency } from "@/lib/utils"; // We need to add this to utils

export function SummaryCards({
  income,
  expenses,
  delta,
}: {
  income: number;
  expenses: number;
  delta: number;
}) {
  return (
    <div className="grid gap-4 md:grid-cols-3">
      <Card>
        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
          <CardTitle className="text-sm font-medium">Net Delta</CardTitle>
        </CardHeader>
        <CardContent>
          <div className={`text-2xl font-bold ${delta >= 0 ? "text-green-600" : "text-red-600"}`}>
            {formatCurrency(delta)}
          </div>
          <p className="text-xs text-muted-foreground">Income minus Expenses</p>
        </CardContent>
      </Card>
      <Card>
        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
          <CardTitle className="text-sm font-medium">Total Income</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="text-2xl font-bold text-green-600">{formatCurrency(income)}</div>
        </CardContent>
      </Card>
      <Card>
        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
          <CardTitle className="text-sm font-medium">Total Expenses</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="text-2xl font-bold text-red-600">{formatCurrency(Math.abs(expenses))}</div>
        </CardContent>
      </Card>
    </div>
  );
}
