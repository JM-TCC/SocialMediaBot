"use client";

import React, { useState, useCallback } from "react";
import { useDropzone } from "react-dropzone";
import { Upload, X, Send } from "lucide-react";
import toast from "react-hot-toast";
import PlatformSelector from "./PlatformSelector";
import MediaPreview from "./MediaPreview";
import NativeFilePicker from "./NativeFilePicker";
import { SocialPlatform } from "@/types/social";

export default function SocialMediaBot() {
  const [text, setText] = useState("");
  const [media, setMedia] = useState<File | null>(null);
  const [selectedPlatforms, setSelectedPlatforms] = useState<SocialPlatform[]>(
    []
  );
  const [isPosting, setIsPosting] = useState(false);

  const onDrop = useCallback((acceptedFiles: File[]) => {
    const file = acceptedFiles[0];
    if (file) {
      if (file.type.startsWith("image/") || file.type.startsWith("video/")) {
        setMedia(file);
        toast.success("Media file uploaded successfully!");
      } else {
        toast.error("Please upload an image or video file");
      }
    }
  }, []);

  const { getRootProps, getInputProps, isDragActive } = useDropzone({
    onDrop,
    accept: {
      "image/*": [".jpeg", ".jpg", ".png", ".gif", ".webp"],
      "video/*": [".mp4", ".mov", ".avi", ".webm"],
    },
    multiple: false,
  });

  const removeMedia = () => {
    setMedia(null);
  };

  const handlePost = async () => {
    if (!text.trim() && !media) {
      toast.error("Please add some text or media to post");
      return;
    }
    if (selectedPlatforms.length === 0) {
      toast.error("Please select at least one platform");
      return;
    }
    setIsPosting(true);
    try {
      const promises = selectedPlatforms.map((platform) =>
        postToPlatform(platform, text, media)
      );
      await Promise.all(promises);
      toast.success("Successfully posted to all selected platforms!");
      setText("");
      setMedia(null);
      setSelectedPlatforms([]);
    } catch (error) {
      toast.error("Failed to post to some platforms. Please try again.");
    } finally {
      setIsPosting(false);
    }
  };

  const postToPlatform = async (
    platform: SocialPlatform,
    text: string,
    media: File | null
  ) => {
    await new Promise((resolve) =>
      setTimeout(resolve, 1000 + Math.random() * 2000)
    );
    console.log(`Posting to ${platform.name}:`, { text, media: media?.name });
    if (Math.random() < 0.1) {
      throw new Error(`Failed to post to ${platform.name}`);
    }
  };

  return (
    <div className="w-full">
      <div className="bg-white/90 rounded-2xl shadow-xl p-6 md:p-10 space-y-8 border border-blue-100">
        {/* Text Input */}
        <div>
          <label
            htmlFor="post-text"
            className="block text-base font-semibold text-gray-700 mb-2"
          >
            What's on your mind?
          </label>
          <textarea
            id="post-text"
            value={text}
            onChange={(e) => setText(e.target.value)}
            placeholder="Write your post here..."
            className="input-field h-32 resize-none text-lg bg-blue-50/40"
            maxLength={280}
          />
          <div className="text-right text-sm text-gray-500 mt-1">
            {text.length}/280 characters
          </div>
        </div>

        {/* Media Upload */}
        <div>
          <label className="block text-base font-semibold text-gray-700 mb-2">
            Add Media{" "}
            <span className="font-normal text-gray-400">(Optional)</span>
          </label>
          {!media ? (
            <NativeFilePicker
              onFileSelect={setMedia}
              acceptedTypes={[
                "jpg",
                "jpeg",
                "png",
                "gif",
                "webp",
                "mp4",
                "mov",
                "avi",
                "webm",
              ]}
              maxSize={100}
            />
          ) : (
            <div className="relative">
              <MediaPreview file={media} />
              <button
                onClick={removeMedia}
                className="absolute top-2 right-2 bg-red-500 text-white rounded-full p-1 hover:bg-red-600 transition-colors shadow-lg"
                title="Remove media"
              >
                <X className="h-4 w-4" />
              </button>
            </div>
          )}
        </div>

        {/* Platform Selection */}
        <div className="pt-2">
          <PlatformSelector
            selectedPlatforms={selectedPlatforms}
            onPlatformsChange={setSelectedPlatforms}
          />
        </div>

        {/* Post Button */}
        <div className="flex justify-center pt-2">
          <button
            onClick={handlePost}
            disabled={
              isPosting ||
              (!text.trim() && !media) ||
              selectedPlatforms.length === 0
            }
            className="btn-primary flex items-center space-x-2 disabled:opacity-50 disabled:cursor-not-allowed text-lg px-8 py-3 shadow-md"
          >
            {isPosting ? (
              <>
                <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white"></div>
                <span>Posting...</span>
              </>
            ) : (
              <>
                <Send className="h-4 w-4" />
                <span>
                  Post to {selectedPlatforms.length} platform
                  {selectedPlatforms.length !== 1 ? "s" : ""}
                </span>
              </>
            )}
          </button>
        </div>
      </div>
    </div>
  );
}
