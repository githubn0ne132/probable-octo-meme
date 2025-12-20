import { db } from "@/lib/db";
import { transactions } from "@/lib/schema";
import { desc, sql } from "drizzle-orm";
import { UploadButton } from "@/components/UploadButton";
import { TransactionList } from "@/components/TransactionList";
import { SummaryCards } from "@/components/SummaryCards";
import { FinancialChart } from "@/components/FinancialChart";

export const dynamic = "force-dynamic";

export default async function Home() {
  const allTransactions = await db.select().from(transactions).orderBy(desc(transactions.date)).limit(100);

  // Calculate summary metrics
  const income = await db
    .select({ value: sql<number>`sum(amount)` })
    .from(transactions)
    .where(sql`amount > 0`)
    .get();

  const expenses = await db
    .select({ value: sql<number>`sum(amount)` })
    .from(transactions)
    .where(sql`amount < 0`)
    .get();

  const totalIncome = income?.value || 0;
  const totalExpenses = expenses?.value || 0;
  const delta = totalIncome + totalExpenses;

  // Prepare chart data (aggregated by month or day)
  // For simplicity, let's just group by date for the last 30 days
  // This is a naive implementation, ideally we'd do this in SQL
  const chartDataRaw = await db
    .select({
      date: transactions.date,
      amount: transactions.amount,
    })
    .from(transactions)
    .orderBy(transactions.date)
    .all();

  const chartDataMap = new Map<string, { date: string; income: number; expense: number }>();

  chartDataRaw.forEach((t) => {
    if (!chartDataMap.has(t.date)) {
      chartDataMap.set(t.date, { date: t.date, income: 0, expense: 0 });
    }
    const entry = chartDataMap.get(t.date)!;
    if (t.amount > 0) entry.income += t.amount / 100;
    else entry.expense += Math.abs(t.amount) / 100;
  });

  const chartData = Array.from(chartDataMap.values());

  return (
    <div className="flex min-h-screen w-full flex-col">
      <header className="sticky top-0 z-10 flex h-16 items-center gap-4 border-b bg-background px-6">
        <h1 className="text-xl font-bold tracking-tight">Financial Command Center</h1>
        <div className="ml-auto flex items-center gap-4">
          <UploadButton />
        </div>
      </header>
      <main className="flex flex-1 flex-col gap-4 p-4 md:gap-8 md:p-8">
        <SummaryCards income={totalIncome} expenses={totalExpenses} delta={delta} />
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-7">
          <div className="col-span-4">
             <FinancialChart data={chartData} />
          </div>
          <div className="col-span-3">
            <TransactionList transactions={allTransactions} />
          </div>
        </div>
      </main>
    </div>
  );
}
