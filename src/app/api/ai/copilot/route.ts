import { NextRequest, NextResponse } from 'next/server';
import { queryGeminiDecisionEngine } from '@/lib/engines/decisionEngine';
import { z } from 'zod';

const CopilotSchema = z.object({
  query: z.string().min(1),
});

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const parsed = CopilotSchema.safeParse(body);

    if (!parsed.success) {
      return NextResponse.json({ error: 'Invalid input query' }, { status: 400 });
    }

    const { query } = parsed.data;

    // Execute Gemini AI Decision Engine (falls back to deterministic engine if API key unconfigured or call fails)
    const decisionResponse = await queryGeminiDecisionEngine(query);

    return NextResponse.json({
      success: true,
      data: decisionResponse,
    });
  } catch (error) {
    return NextResponse.json({ error: 'Failed to process AI copilot query' }, { status: 500 });
  }
}

