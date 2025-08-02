"use client";

import React from "react";
import { SocialPlatform } from "@/types/social";

interface PlatformSelectorProps {
  selectedPlatforms: SocialPlatform[];
  onPlatformsChange: (platforms: SocialPlatform[]) => void;
}

const AVAILABLE_PLATFORMS: SocialPlatform[] = [
  {
    id: "twitter",
    name: "Twitter/X",
    icon: "🐦",
    color: "#1DA1F2",
    supportsImages: true,
    supportsVideos: true,
    supportsText: true,
    maxTextLength: 280,
    maxFileSize: 512,
    supportedFormats: ["jpg", "jpeg", "png", "gif", "webp", "mp4", "mov"],
  },
  {
    id: "instagram",
    name: "Instagram",
    icon: "📷",
    color: "#E4405F",
    supportsImages: true,
    supportsVideos: true,
    supportsText: true,
    maxTextLength: 2200,
    maxFileSize: 100,
    supportedFormats: ["jpg", "jpeg", "png", "gif", "mp4", "mov"],
  },
  {
    id: "facebook",
    name: "Facebook",
    icon: "📘",
    color: "#1877F2",
    supportsImages: true,
    supportsVideos: true,
    supportsText: true,
    maxTextLength: 63206,
    maxFileSize: 4096,
    supportedFormats: ["jpg", "jpeg", "png", "gif", "mp4", "mov", "avi"],
  },
  {
    id: "linkedin",
    name: "LinkedIn",
    icon: "💼",
    color: "#0A66C2",
    supportsImages: true,
    supportsVideos: true,
    supportsText: true,
    maxTextLength: 3000,
    maxFileSize: 200,
    supportedFormats: ["jpg", "jpeg", "png", "gif", "mp4", "mov"],
  },
  {
    id: "tiktok",
    name: "TikTok",
    icon: "🎵",
    color: "#000000",
    supportsImages: false,
    supportsVideos: true,
    supportsText: true,
    maxTextLength: 2200,
    maxFileSize: 287,
    supportedFormats: ["mp4", "mov", "avi"],
  },
  {
    id: "youtube",
    name: "YouTube",
    icon: "📺",
    color: "#FF0000",
    supportsImages: false,
    supportsVideos: true,
    supportsText: true,
    maxTextLength: 5000,
    maxFileSize: 128000,
    supportedFormats: ["mp4", "mov", "avi", "webm"],
  },
  {
    id: "reddit",
    name: "Reddit",
    icon: "🤖",
    color: "#FF4500",
    supportsImages: true,
    supportsVideos: true,
    supportsText: true,
    maxTextLength: 40000,
    maxFileSize: 100,
    supportedFormats: ["jpg", "jpeg", "png", "gif", "mp4", "webm"],
  },
  {
    id: "pinterest",
    name: "Pinterest",
    icon: "📌",
    color: "#E60023",
    supportsImages: true,
    supportsVideos: true,
    supportsText: true,
    maxTextLength: 500,
    maxFileSize: 32,
    supportedFormats: ["jpg", "jpeg", "png", "gif", "mp4", "mov"],
  },
  {
    id: "snapchat",
    name: "Snapchat",
    icon: "👻",
    color: "#FFFC00",
    supportsImages: true,
    supportsVideos: true,
    supportsText: true,
    maxTextLength: 250,
    maxFileSize: 32,
    supportedFormats: ["jpg", "jpeg", "png", "mp4", "mov"],
  },
  {
    id: "discord",
    name: "Discord",
    icon: "💬",
    color: "#5865F2",
    supportsImages: true,
    supportsVideos: true,
    supportsText: true,
    maxTextLength: 2000,
    maxFileSize: 25,
    supportedFormats: ["jpg", "jpeg", "png", "gif", "webp", "mp4", "webm"],
  },
];

export default function PlatformSelector({
  selectedPlatforms,
  onPlatformsChange,
}: PlatformSelectorProps) {
  const togglePlatform = (platform: SocialPlatform) => {
    const isSelected = selectedPlatforms.some((p) => p.id === platform.id);

    if (isSelected) {
      onPlatformsChange(selectedPlatforms.filter((p) => p.id !== platform.id));
    } else {
      onPlatformsChange([...selectedPlatforms, platform]);
    }
  };

  const selectAll = () => {
    onPlatformsChange(AVAILABLE_PLATFORMS);
  };

  const deselectAll = () => {
    onPlatformsChange([]);
  };

  return (
    <div>
      <div className="flex items-center justify-between mb-4">
        <label className="block text-sm font-medium text-gray-700">
          Select Platforms
        </label>
        <div className="space-x-2">
          <button
            onClick={selectAll}
            className="text-sm text-primary-600 hover:text-primary-700 font-medium"
          >
            Select All
          </button>
          <button
            onClick={deselectAll}
            className="text-sm text-gray-500 hover:text-gray-700 font-medium"
          >
            Clear All
          </button>
        </div>
      </div>

      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-3">
        {AVAILABLE_PLATFORMS.map((platform) => {
          const isSelected = selectedPlatforms.some(
            (p) => p.id === platform.id
          );

          return (
            <button
              key={platform.id}
              onClick={() => togglePlatform(platform)}
              className={`p-4 rounded-lg border-2 transition-all duration-200 ${
                isSelected
                  ? "border-primary-500 bg-primary-50 shadow-md"
                  : "border-gray-200 hover:border-gray-300 bg-white hover:shadow-sm"
              }`}
            >
              <div className="text-center">
                <div className="text-2xl mb-2">{platform.icon}</div>
                <div className="text-sm font-medium text-gray-900">
                  {platform.name}
                </div>
                <div className="text-xs text-gray-500 mt-1">
                  {platform.supportsImages && platform.supportsVideos
                    ? "Images & Videos"
                    : platform.supportsImages
                    ? "Images Only"
                    : platform.supportsVideos
                    ? "Videos Only"
                    : "Text Only"}
                </div>
              </div>
            </button>
          );
        })}
      </div>

      {selectedPlatforms.length > 0 && (
        <div className="mt-4 p-3 bg-gray-50 rounded-lg">
          <p className="text-sm text-gray-600">
            Selected: {selectedPlatforms.map((p) => p.name).join(", ")}
          </p>
        </div>
      )}
    </div>
  );
}
