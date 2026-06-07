import { NextRequest, NextResponse } from "next/server";

export const runtime    = "nodejs";
export const maxDuration = 60;

// Reject request bodies larger than 6 MB at the Next.js edge
// (backend enforces 5 MB on the file itself)
export const config = {
  api: { bodyParser: { sizeLimit: "6mb" } },
};

export async function POST(req: NextRequest) {
  try {
    const formData = await req.formData();
    const resume   = formData.get("resume");
    const jobDescription = formData.get("job_description") as string | null;

    if (!resume || typeof resume === "string") {
      return NextResponse.json({ error: "Resume PDF is required." }, { status: 400 });
    }

    const backendUrl = process.env.BACKEND_URL;
    if (!backendUrl) {
      console.error("[analyze] BACKEND_URL env var is not set");
      return NextResponse.json(
        { error: "Server is misconfigured. Please contact support." },
        { status: 500 },
      );
    }

    const upstream = new FormData();
    upstream.append("resume", resume);
    upstream.append("job_description", jobDescription ?? "");

    // 55s timeout: stays under Vercel's 60s function limit
    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), 55_000);

    let backendRes: Response;
    try {
      backendRes = await fetch(`${backendUrl}/analyze`, {
        method: "POST",
        body:   upstream,
        signal: controller.signal,
      });
    } catch (fetchErr: unknown) {
      clearTimeout(timer);
      const isTimeout =
        fetchErr instanceof Error && fetchErr.name === "AbortError";
      return NextResponse.json(
        { error: isTimeout ? "Analysis timed out. Please try again." : "Could not reach analysis server." },
        { status: isTimeout ? 504 : 502 },
      );
    }
    clearTimeout(timer);

    const data = await backendRes.json();

    if (!backendRes.ok) {
      return NextResponse.json(
        { error: data.detail ?? "Analysis failed." },
        { status: backendRes.status },
      );
    }

    return NextResponse.json(data);
  } catch (err: unknown) {
    const message = err instanceof Error ? err.message : "Unexpected server error";
    console.error("[analyze route]", message);
    return NextResponse.json({ error: message }, { status: 500 });
  }
}
