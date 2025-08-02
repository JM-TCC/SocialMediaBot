"use client";

import React, { useEffect, useState } from "react";
import { Upload, FolderOpen } from "lucide-react";
import toast from "react-hot-toast";

interface NativeFilePickerProps {
  onFileSelect: (file: File) => void;
  acceptedTypes?: string[];
  maxSize?: number; // in MB
}

declare global {
  interface Window {
    electronAPI?: {
      selectFile: () => Promise<string | null>;
    };
  }
}

export default function NativeFilePicker({
  onFileSelect,
  acceptedTypes,
  maxSize,
}: NativeFilePickerProps) {
  const [isClient, setIsClient] = useState(false);
  const [hasElectron, setHasElectron] = useState(false);

  useEffect(() => {
    setIsClient(true);
    setHasElectron(typeof window !== "undefined" && !!window.electronAPI);
  }, []);

  const handleNativeFileSelect = async () => {
    try {
      if (!window.electronAPI) {
        toast.error("Native file picker not available in web mode");
        return;
      }

      const filePath = await window.electronAPI.selectFile();

      if (filePath) {
        // Convert file path to File object
        const response = await fetch(`file://${filePath}`);
        const blob = await response.blob();
        const file = new File([blob], filePath.split("/").pop() || "file", {
          type: blob.type,
        });

        // Validate file type
        if (acceptedTypes && acceptedTypes.length > 0) {
          const fileExtension = file.name.split(".").pop()?.toLowerCase();
          if (!fileExtension || !acceptedTypes.includes(fileExtension)) {
            toast.error(
              `File type not supported. Please select: ${acceptedTypes.join(
                ", "
              )}`
            );
            return;
          }
        }

        // Validate file size
        if (maxSize && file.size > maxSize * 1024 * 1024) {
          toast.error(`File too large. Maximum size: ${maxSize}MB`);
          return;
        }

        onFileSelect(file);
        toast.success("File selected successfully!");
      }
    } catch (error) {
      console.error("Error selecting file:", error);
      toast.error("Failed to select file");
    }
  };

  const handleDropzoneSelect = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file) {
      // Validate file type
      if (acceptedTypes && acceptedTypes.length > 0) {
        const fileExtension = file.name.split(".").pop()?.toLowerCase();
        if (!fileExtension || !acceptedTypes.includes(fileExtension)) {
          toast.error(
            `File type not supported. Please select: ${acceptedTypes.join(
              ", "
            )}`
          );
          return;
        }
      }

      // Validate file size
      if (maxSize && file.size > maxSize * 1024 * 1024) {
        toast.error(`File too large. Maximum size: ${maxSize}MB`);
        return;
      }

      onFileSelect(file);
      toast.success("File selected successfully!");
    }
  };

  return (
    <div className="space-y-4">
      {/* Native File Picker (Electron) */}
      {isClient && hasElectron && (
        <div className="border-2 border-dashed border-gray-300 rounded-lg p-6 text-center hover:border-primary-400 transition-colors">
          <button
            onClick={handleNativeFileSelect}
            className="flex flex-col items-center space-y-2 w-full"
          >
            <FolderOpen className="h-12 w-12 text-primary-500" />
            <div>
              <p className="text-lg font-medium text-gray-700">Choose File</p>
              <p className="text-sm text-gray-500">Use native file picker</p>
            </div>
          </button>
        </div>
      )}

      {/* Web File Picker (Fallback) */}
      <div className="border-2 border-dashed border-gray-300 rounded-lg p-6 text-center hover:border-primary-400 transition-colors">
        <label className="flex flex-col items-center space-y-2 w-full cursor-pointer">
          <Upload className="h-12 w-12 text-gray-400" />
          <div>
            <p className="text-lg font-medium text-gray-700">
              {isClient && hasElectron
                ? "Or drag & drop here"
                : "Drag & drop a file here"}
            </p>
            <p className="text-sm text-gray-500">
              Supports images (JPG, PNG, GIF, WebP) and videos (MP4, MOV, AVI,
              WebM)
            </p>
          </div>
          <input
            type="file"
            onChange={handleDropzoneSelect}
            accept={
              acceptedTypes?.map((type) => `.${type}`).join(",") ||
              "image/*,video/*"
            }
            className="hidden"
          />
        </label>
      </div>
    </div>
  );
}
