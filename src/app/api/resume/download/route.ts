import { NextResponse } from "next/server";
import { getResumeUrl } from "@/lib/db/queries";
import {
  extractGoogleDriveFileId,
  isGoogleDriveUrl,
  resolveResumeUrls,
} from "@/lib/resume-url";

export async function GET() {
  const sourceUrl = await getResumeUrl();

  if (!sourceUrl?.trim()) {
    return NextResponse.json({ error: "Resume not configured" }, { status: 404 });
  }

  if (isGoogleDriveUrl(sourceUrl)) {
    const id = extractGoogleDriveFileId(sourceUrl);
    if (!id) {
      return NextResponse.json(
        { error: "Invalid Google Drive resume URL" },
        { status: 400 }
      );
    }

    return NextResponse.redirect(
      `https://drive.usercontent.google.com/download?id=${id}&export=download&confirm=t`,
      302
    );
  }

  if (sourceUrl.startsWith("/")) {
    const base = (process.env.NEXT_PUBLIC_SITE_URL ?? "").replace(/\/$/, "");
    const origin = base || "http://localhost:3000";
    return NextResponse.redirect(`${origin}${sourceUrl}`, 302);
  }

  const resume = resolveResumeUrls(sourceUrl);
  return NextResponse.redirect(resume.downloadUrl, 302);
}
