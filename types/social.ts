export interface SocialPlatform {
  id: string;
  name: string;
  icon: string;
  color: string;
  supportsImages: boolean;
  supportsVideos: boolean;
  supportsText: boolean;
  maxTextLength?: number;
  maxFileSize?: number; // in MB
  supportedFormats?: string[];
}

export interface PostData {
  text: string;
  media?: File;
  platforms: SocialPlatform[];
}

export interface PostResult {
  platform: SocialPlatform;
  success: boolean;
  error?: string;
  postId?: string;
}
