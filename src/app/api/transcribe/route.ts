import { NextRequest, NextResponse } from "next/server";

export const dynamic = "force-dynamic";

export async function POST(req: NextRequest) {
  try {
    const apiKey =
      process.env.GEMINI_API_KEY ||
      process.env.GOOGLE_API_KEY ||
      process.env.GOOGLE_STUDIO_API_KEY;

    if (!apiKey) {
      return NextResponse.json(
        { error: "Transcription API key is not configured." },
        { status: 500 }
      );
    }

    const formData = await req.formData();
    const audioFile = formData.get("audio");

    if (!audioFile || !(audioFile instanceof Blob)) {
      return NextResponse.json(
        { error: "No audio recording provided." },
        { status: 400 }
      );
    }

    if (audioFile.size < 500) {
      return NextResponse.json(
        { transcript: "", warning: "Recording was too short or silent." },
        { status: 200 }
      );
    }

    const arrayBuffer = await audioFile.arrayBuffer();
    const base64Audio = Buffer.from(arrayBuffer).toString("base64");
    const mimeType = audioFile.type && audioFile.type.startsWith("audio/")
      ? audioFile.type.split(";")[0]
      : "audio/webm";

    const models = [
      "gemini-3.5-flash-lite",
      "gemini-3.5-flash",
      "gemini-flash-latest",
      "gemini-2.5-flash",
    ];

    const payload = JSON.stringify({
      contents: [
        {
          role: "user",
          parts: [
            {
              text: "Transcribe the spoken audio accurately into plain English text. Output ONLY the exact transcribed words with punctuation, and no commentary or quotes. If there is no intelligible speech, return an empty string.",
            },
            {
              inlineData: {
                mimeType,
                data: base64Audio,
              },
            },
          ],
        },
      ],
      generationConfig: {
        temperature: 0.1,
        maxOutputTokens: 256,
      },
    });

    let lastStatus = 502;
    let lastErr = "";

    for (const model of models) {
      const endpoint = `https://generativelanguage.googleapis.com/v1beta/models/${model}:generateContent?key=${encodeURIComponent(
        apiKey
      )}`;

      const response = await fetch(endpoint, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: payload,
      });

      if (response.ok) {
        const data = await response.json();
        const transcript =
          data?.candidates?.[0]?.content?.parts
            ?.map((p: { text?: string }) => p.text || "")
            .join(" ")
            .trim() || "";

        return NextResponse.json({ transcript, model });
      }

      lastStatus = response.status;
      lastErr = await response.text().catch(() => "");
      if (response.status !== 404 && response.status !== 429) {
        break;
      }
    }

    return NextResponse.json(
      { error: `Transcription failed (${lastStatus})`, detail: lastErr.slice(0, 200) },
      { status: 502 }
    );
  } catch (err) {
    return NextResponse.json(
      { error: err instanceof Error ? err.message : "Transcription error" },
      { status: 500 }
    );
  }
}
