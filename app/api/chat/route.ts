import OpenAI from "openai";
import { NextResponse } from "next/server";

type ChatBody = {
  input?: string;
  systemPrompt?: string;
};

const client = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY,
});

export async function POST(request: Request) {
  try {
    const body = (await request.json()) as ChatBody;
    const input = body.input?.trim();
    const systemPrompt = body.systemPrompt?.trim();

    if (!input) {
      return NextResponse.json({ error: "Message is required." }, { status: 400 });
    }

    const response = await client.responses.create({
        model: "gpt-4o-mini",
        instructions: systemPrompt,
        input,
    });

    return NextResponse.json({ outputText: response.output_text ?? "" });
  } catch (error) {
    console.error("chat route error", error);
    return NextResponse.json(
      { error: "Failed to generate response." },
      { status: 500 },
    );
  }
}
