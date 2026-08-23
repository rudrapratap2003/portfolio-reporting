import { NextResponse } from "next/server";
import { generateClientStatement, mockClients } from "@/lib/portfolio";

export async function POST(request: Request) {
  const body = (await request.json().catch(() => ({}))) as { asOfDate?: string };
  const asOfDate = body.asOfDate ?? new Date().toISOString().slice(0, 10);
  const statements = mockClients.map((client) => generateClientStatement(client.id, asOfDate));

  // Production hook: protect this route with a cron secret, enqueue each statement
  // for PDF rendering/email delivery, and run it from Vercel Cron or node-cron.
  return NextResponse.json({
    status: "queued",
    asOfDate,
    statementCount: statements.length,
    statements: statements.map((statement) => ({
      clientId: statement.clientId,
      totalValue: statement.totalValue,
      flaggedIssues: statement.flaggedIssues,
    })),
  });
}

export async function GET() {
  return NextResponse.json({
    route: "/api/statements/run-daily",
    method: "POST",
    description: "Queues the daily client statement generation job.",
  });
}
