import { NextRequest, NextResponse } from "next/server";
import { socialMediaAPI } from "@/services/socialMediaAPI";

export async function POST(request: NextRequest) {
  try {
    const formData = await request.formData();
    const text = formData.get("text") as string;
    const platforms = JSON.parse(formData.get("platforms") as string);
    const media = formData.get("media") as File | null;

    if (!text && !media) {
      return NextResponse.json(
        { error: "Please provide text or media content" },
        { status: 400 }
      );
    }

    if (!platforms || platforms.length === 0) {
      return NextResponse.json(
        { error: "Please select at least one platform" },
        { status: 400 }
      );
    }

    // Simulate posting to platforms
    const results = await socialMediaAPI.postToMultiplePlatforms(platforms, {
      text,
      media: media || undefined,
      platforms,
    });

    const successfulPosts = results.filter((result) => result.success);
    const failedPosts = results.filter((result) => !result.success);

    return NextResponse.json({
      success: true,
      results: {
        successful: successfulPosts,
        failed: failedPosts,
      },
      summary: {
        total: results.length,
        successful: successfulPosts.length,
        failed: failedPosts.length,
      },
    });
  } catch (error) {
    console.error("Error posting to social media:", error);
    return NextResponse.json(
      { error: "Failed to post to social media platforms" },
      { status: 500 }
    );
  }
}
