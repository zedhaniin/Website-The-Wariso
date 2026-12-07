import { NextResponse } from "next/server";
import { cookies } from "next/headers";
import { createUploadSignature, isCloudinaryConfigured } from "@/lib/cloudinary";

const ALLOWED_FOLDERS = new Set([
  "the-wariso",
  "the-wariso/members",
  "the-wariso/events",
  "the-wariso/gallery",
]);

export async function POST(request) {
  const cookieStore = await cookies();
  const session = cookieStore.get("admin_session");
  if (!session || session.value !== "true") {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  if (!isCloudinaryConfigured()) {
    return NextResponse.json(
      { error: "Cloudinary belum dikonfigurasi di environment variables." },
      { status: 500 }
    );
  }

  let folder = "the-wariso";
  try {
    const body = await request.json();
    if (body?.folder && ALLOWED_FOLDERS.has(body.folder)) {
      folder = body.folder;
    }
  } catch {
    // Empty body is valid; fall back to default folder
  }

  const signaturePayload = createUploadSignature(folder);
  return NextResponse.json(signaturePayload);
}
