import { timingSafeEqual } from "node:crypto";
import { revalidateTag } from "next/cache";
import { NextRequest, NextResponse } from "next/server";

import { BLOG_LIST_CACHE_TAG, REVALIDATE_SECRET_HEADER } from "@/lib/constants";
import { revalidateBlogBodySchema } from "@/lib/schemas";
import { debugLog, getBlogCacheTag } from "@/lib/utils";
import { env } from "@/env";

function isValidSecret(received: string | null, expected: string) {
  const receivedBuffer = Buffer.from(received ?? "");
  const expectedBuffer = Buffer.from(expected);

  return (
    receivedBuffer.length === expectedBuffer.length &&
    timingSafeEqual(receivedBuffer, expectedBuffer)
  );
}

/**
 * Called by the backend after a blog is created, updated or deleted.
 * Expires the cached blog list and, when a slug is sent, that blog's page,
 * so the next visitor gets freshly fetched content.
 */
export async function POST(request: NextRequest) {
  if (!env.REVALIDATE_SECRET) {
    debugLog.error("REVALIDATE_SECRET is not set; blog revalidation skipped");

    return NextResponse.json(
      { success: false, message: "Internal Server Error" },
      { status: 500 },
    );
  }

  if (
    !isValidSecret(
      request.headers.get(REVALIDATE_SECRET_HEADER),
      env.REVALIDATE_SECRET,
    )
  ) {
    return NextResponse.json(
      { success: false, message: "Invalid revalidate secret" },
      { status: 401 },
    );
  }

  try {
    const body = revalidateBlogBodySchema.safeParse(
      await request.json().catch(() => ({})),
    );

    if (!body.success) {
      return NextResponse.json(
        { success: false, message: "Invalid request body" },
        { status: 400 },
      );
    }

    const slugs = new Set(body.data.slugs);
    const tags = [BLOG_LIST_CACHE_TAG, ...[...slugs].map(getBlogCacheTag)];

    tags.forEach((tag) => revalidateTag(tag, { expire: 0 }));

    return NextResponse.json({
      success: true,
      message: "Blog cache revalidated",
      data: { tags },
    });
  } catch (e) {
    debugLog.error("Blog cache revalidation failed", e);

    return NextResponse.json(
      { success: false, message: "Internal Server Error" },
      { status: 500 },
    );
  }
}
