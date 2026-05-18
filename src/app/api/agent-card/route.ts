import { mockAgentCard } from "@/lib/mock/mockAgentCard";

export async function GET() {
  const json = JSON.stringify(mockAgentCard, null, 2);

  return new Response(json, {
    status: 200,
    headers: {
      "Content-Type": "application/json",
      "Content-Disposition": 'attachment; filename="cleardesk-agent-card.json"',
    },
  });
}