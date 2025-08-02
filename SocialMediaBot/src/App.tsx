import React, { useState } from "react";
import "./App.css";
import apiInstructions from "./api-setup-instructions.json";

const PLATFORMS = [
  {
    name: "Instagram",
    icon: (
      <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
        <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z" />
      </svg>
    ),
    apiFields: ["Access Token", "User ID", "Business Account ID"],
  },
  {
    name: "Twitter",
    icon: (
      <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
        <path d="M23.953 4.57a10 10 0 01-2.825.775 4.958 4.958 0 002.163-2.723c-.951.555-2.005.959-3.127 1.184a4.92 4.92 0 00-8.384 4.482C7.69 8.095 4.067 6.13 1.64 3.162a4.822 4.822 0 00-.666 2.475c0 1.71.87 3.213 2.188 4.096a4.904 4.904 0 01-2.228-.616v.06a4.923 4.923 0 003.946 4.827 4.996 4.996 0 01-2.212.085 4.936 4.936 0 004.604 3.417 9.867 9.867 0 01-6.102 2.105c-.39 0-.779-.023-1.17-.067a13.995 13.995 0 007.557 2.209c9.053 0 13.998-7.496 13.998-13.985 0-.21 0-.42-.015-.63A9.935 9.935 0 0024 4.59z" />
      </svg>
    ),
    apiFields: ["API Key", "API Secret", "Access Token", "Access Token Secret"],
  },
  {
    name: "Facebook",
    icon: (
      <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
        <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" />
      </svg>
    ),
    apiFields: ["Page Access Token", "Page ID", "App ID", "App Secret"],
  },
  {
    name: "TikTok",
    icon: (
      <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
        <path d="M12.525.02c1.31-.02 2.61-.01 3.91-.02.08 1.53.63 3.09 1.75 4.17 1.12 1.11 2.7 1.62 4.24 1.79v4.03c-1.44-.05-2.89-.35-4.2-.97-.57-.26-1.1-.59-1.62-.93-.01 2.92.01 5.84-.02 8.75-.08 1.4-.54 2.7-1.35 3.9-1.31 1.92-3.58 3.17-5.91 3.21-1.43.08-2.86-.31-4.08-1.03-2.02-1.19-3.44-3.37-3.65-5.71-.02-.5-.03-1-.01-1.49.18-1.9 1.12-3.72 2.58-4.96 1.66-1.44 3.98-2.13 6.15-1.72.02 1.48-.04 2.96-.04 4.44-.99-.32-2.15-.23-3.02.37-.63.41-1.11 1.04-1.36 1.75-.21.51-.15 1.07-.14 1.61.24 1.64 1.82 3.02 3.5 2.87 1.12-.01 2.19-.66 2.77-1.61.19-.33.4-.67.41-1.06.1-1.79.06-3.57.07-5.36.01-4.03-.01-8.05.02-12.07z" />
      </svg>
    ),
    apiFields: ["Client Key", "Client Secret", "Access Token"],
  },
  {
    name: "LinkedIn",
    icon: (
      <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
        <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
      </svg>
    ),
    apiFields: ["Client ID", "Client Secret", "Access Token"],
  },
  {
    name: "Pinterest",
    icon: (
      <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
        <path d="M12.017 0C5.396 0 .029 5.367.029 11.987c0 5.079 3.158 9.417 7.618 11.174-.105-.949-.199-2.403.041-3.439.219-.937 1.406-5.957 1.406-5.957s-.359-.72-.359-1.781c0-1.663.967-2.911 2.168-2.911 1.024 0 1.518.769 1.518 1.688 0 1.029-.653 2.567-.992 3.992-.285 1.193.6 2.165 1.775 2.165 2.128 0 3.768-2.245 3.768-5.487 0-2.861-2.063-4.869-5.008-4.869-3.41 0-5.409 2.562-5.409 5.199 0 1.033.394 2.143.889 2.741.099.12.112.225.085.345-.09.375-.293 1.199-.334 1.363-.053.225-.172.271-.402.165-1.495-.69-2.433-2.878-2.433-4.646 0-3.776 2.748-7.252 7.92-7.252 4.158 0 7.392 2.967 7.392 6.923 0 4.135-2.607 7.462-6.233 7.462-1.214 0-2.357-.629-2.746-1.378l-.748 2.853c-.271 1.043-1.002 2.35-1.492 3.146C9.57 23.812 10.763 24.009 12.017 24.009c6.624 0 11.99-5.367 11.99-11.988C24.007 5.367 18.641.001 12.017.001z" />
      </svg>
    ),
    apiFields: ["App ID", "App Secret", "Access Token"],
  },
  {
    name: "Reddit",
    icon: (
      <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
        <path d="M12 0A12 12 0 0 0 0 12a12 12 0 0 0 12 12 12 12 0 0 0 12-12A12 12 0 0 0 12 0zm5.01 4.744c.688 0 1.25.561 1.25 1.249a1.25 1.25 0 0 1-2.498.056l-2.597-.547-.8 3.747c1.824.07 3.48.632 4.674 1.488.308-.309.73-.491 1.207-.491.968 0 1.754.786 1.754 1.754 0 .716-.435 1.333-1.01 1.614a3.111 3.111 0 0 1 .042.52c0 2.694-3.13 4.87-7.004 4.87-3.874 0-7.004-2.176-7.004-4.87 0-.183.015-.366.043-.534A1.748 1.748 0 0 1 4.028 12c0-.968.786-1.754 1.754-1.754.463 0 .898.196 1.207.49 1.207-.883 2.878-1.43 4.744-1.487l.885-4.182a.342.342 0 0 1 .14-.197.35.35 0 0 1 .238-.042l2.906.617a1.214 1.214 0 0 1 1.108-.701zM9.25 12C8.561 12 8 12.562 8 13.25c0 .687.561 1.248 1.25 1.248.687 0 1.248-.561 1.248-1.249 0-.688-.561-1.249-1.249-1.249zm5.5 0c-.687 0-1.248.561-1.248 1.25 0 .687.561 1.248 1.249 1.248.688 0 1.249-.561 1.249-1.249 0-.687-.562-1.249-1.25-1.249zm-5.466 3.99a.327.327 0 0 0-.231.094.33.33 0 0 0 0 .463c.842.842 2.484.913 2.961.913.477 0 2.105-.056 2.961-.913a.361.361 0 0 0 .029-.463.33.33 0 0 0-.464 0c-.547.533-1.684.73-2.512.73-.828 0-1.979-.196-2.512-.73a.326.326 0 0 0-.232-.095z" />
      </svg>
    ),
    apiFields: ["Client ID", "Client Secret", "Username", "Password"],
  },
  {
    name: "Snapchat",
    icon: (
      <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
        <path d="M12.017 0C5.396 0 .029 5.367.029 11.987c0 5.079 3.158 9.417 7.618 11.174-.105-.949-.199-2.403.041-3.439.219-.937 1.406-5.957 1.406-5.957s-.359-.72-.359-1.781c0-1.663.967-2.911 2.168-2.911 1.024 0 1.518.769 1.518 1.688 0 1.029-.653 2.567-.992 3.992-.285 1.193.6 2.165 1.775 2.165 2.128 0 3.768-2.245 3.768-5.487 0-2.861-2.063-4.869-5.008-4.869-3.41 0-5.409 2.562-5.409 5.199 0 1.033.394 2.143.889 2.741.099.12.112.225.085.345-.09.375-.293 1.199-.334 1.363-.053.225-.172.271-.402.165-1.495-.69-2.433-2.878-2.433-4.646 0-3.776 2.748-7.252 7.92-7.252 4.158 0 7.392 2.967 7.392 6.923 0 4.135-2.607 7.462-6.233 7.462-1.214 0-2.357-.629-2.746-1.378l-.748 2.853c-.271 1.043-1.002 2.35-1.492 3.146C9.57 23.812 10.763 24.009 12.017 24.009c6.624 0 11.99-5.367 11.99-11.988C24.007 5.367 18.641.001 12.017.001z" />
      </svg>
    ),
    apiFields: ["Client ID", "Client Secret", "Access Token"],
  },
  {
    name: "YouTube",
    icon: (
      <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
        <path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z" />
      </svg>
    ),
    apiFields: ["API Key", "Channel ID", "OAuth 2.0 Credentials"],
  },
  {
    name: "Threads",
    icon: (
      <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
        <path d="M12.017 0C5.396 0 .029 5.367.029 11.987c0 5.079 3.158 9.417 7.618 11.174-.105-.949-.199-2.403.041-3.439.219-.937 1.406-5.957 1.406-5.957s-.359-.72-.359-1.781c0-1.663.967-2.911 2.168-2.911 1.024 0 1.518.769 1.518 1.688 0 1.029-.653 2.567-.992 3.992-.285 1.193.6 2.165 1.775 2.165 2.128 0 3.768-2.245 3.768-5.487 0-2.861-2.063-4.869-5.008-4.869-3.41 0-5.409 2.562-5.409 5.199 0 1.033.394 2.143.889 2.741.099.12.112.225.085.345-.09.375-.293 1.199-.334 1.363-.053.225-.172.271-.402.165-1.495-.69-2.433-2.878-2.433-4.646 0-3.776 2.748-7.252 7.92-7.252 4.158 0 7.392 2.967 7.392 6.923 0 4.135-2.607 7.462-6.233 7.462-1.214 0-2.357-.629-2.746-1.378l-.748 2.853c-.271 1.043-1.002 2.35-1.492 3.146C9.57 23.812 10.763 24.009 12.017 24.009c6.624 0 11.99-5.367 11.99-11.988C24.007 5.367 18.641.001 12.017.001z" />
      </svg>
    ),
    apiFields: ["Access Token", "User ID", "Business Account ID"],
  },
];

interface PlatformSettings {
  [key: string]: {
    enabled: boolean;
    credentials: { [key: string]: string };
  };
}

export default function App() {
  const [selectedPlatforms, setSelectedPlatforms] = useState<string[]>(
    PLATFORMS.map((p) => p.name)
  );
  const [media, setMedia] = useState<File | null>(null);
  const [text, setText] = useState("");
  const [posting, setPosting] = useState(false);
  const [result, setResult] = useState<string | null>(null);
  const [showSettings, setShowSettings] = useState(false);
  const [platformSettings, setPlatformSettings] = useState<PlatformSettings>(
    () => {
      const defaultSettings: PlatformSettings = {};
      PLATFORMS.forEach((platform) => {
        defaultSettings[platform.name] = {
          enabled: true,
          credentials: {},
        };
      });
      return defaultSettings;
    }
  );
  const [showHelp, setShowHelp] = useState<string | null>(null);

  const handlePlatformToggle = (name: string) => {
    setSelectedPlatforms((prev) =>
      prev.includes(name) ? prev.filter((p) => p !== name) : [...prev, name]
    );
  };

  const handleMediaChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      setMedia(e.target.files[0]);
    }
  };

  const handlePost = async () => {
    setPosting(true);
    setResult(null);
    // Simulate posting delay
    setTimeout(() => {
      setPosting(false);
      setResult(
        `Posted to: ${selectedPlatforms.join(", ")}\nMedia: ${
          media ? media.name : "None"
        }\nText: ${text}`
      );
    }, 1500);
  };

  const handleSettingsSave = () => {
    // Update selected platforms based on enabled settings
    const enabledPlatforms = PLATFORMS.filter(
      (p) => platformSettings[p.name]?.enabled
    ).map((p) => p.name);
    setSelectedPlatforms(enabledPlatforms);
    setShowSettings(false);
  };

  const handleCredentialChange = (
    platformName: string,
    fieldName: string,
    value: string
  ) => {
    setPlatformSettings((prev) => ({
      ...prev,
      [platformName]: {
        ...prev[platformName],
        credentials: {
          ...prev[platformName]?.credentials,
          [fieldName]: value,
        },
      },
    }));
  };

  const handlePlatformToggleSettings = (platformName: string) => {
    setPlatformSettings((prev) => ({
      ...prev,
      [platformName]: {
        ...prev[platformName],
        enabled: !prev[platformName]?.enabled,
      },
    }));
  };

  const visiblePlatforms = PLATFORMS.filter(
    (p) => platformSettings[p.name]?.enabled
  );

  return (
    <div className="flex h-screen w-screen bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900 text-white overflow-hidden">
      {/* Sidebar - Responsive width */}
      <aside className="w-16 lg:w-20 xl:w-24 bg-black/20 backdrop-blur-sm flex flex-col items-center py-4 lg:py-6 shadow-xl border-r border-white/10 min-w-0">
        {/* Platform Icons - Scrollable */}
        <div className="flex-1 flex flex-col items-center space-y-2 lg:space-y-4 w-full overflow-y-auto">
          {visiblePlatforms.map((platform) => (
            <button
              key={platform.name}
              className={`p-2 lg:p-3 rounded-xl transition-all duration-300 transform hover:scale-110 focus:outline-none focus:ring-2 focus:ring-purple-500 flex-shrink-0 ${
                selectedPlatforms.includes(platform.name)
                  ? "bg-purple-600/80 text-white shadow-lg shadow-purple-500/25"
                  : "bg-white/10 text-gray-300 hover:bg-white/20 hover:text-white"
              }`}
              onClick={() => handlePlatformToggle(platform.name)}
              title={platform.name}
            >
              {platform.icon}
            </button>
          ))}
        </div>

        {/* Settings Button - Always Visible */}
        <div className="flex-shrink-0 pt-4">
          <button
            className="p-2 lg:p-3 rounded-xl transition-all duration-300 transform hover:scale-110 focus:outline-none focus:ring-2 focus:ring-purple-500 bg-white/10 text-gray-300 hover:bg-white/20 hover:text-white"
            onClick={() => setShowSettings(true)}
            title="Settings"
          >
            <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
              <path d="M12 15.5A3.5 3.5 0 0 1 8.5 12A3.5 3.5 0 0 1 12 8.5a3.5 3.5 0 0 1 3.5 3.5a3.5 3.5 0 0 1-3.5 3.5m7.43-2.53c.04-.32.07-.64.07-.97c0-.33-.03-.66-.07-.98l2.11-1.65c.19-.15.24-.42.12-.64l-2-3.46c-.12-.22-.39-.3-.61-.22l-2.49 1c-.52-.4-1.08-.73-1.69-.98l-.38-2.65A.506.506 0 0 0 14 2h-4c-.25 0-.46.18-.5.42l-.38 2.65c-.61.25-1.17.59-1.69.98l-2.49-1c-.22-.08-.49 0-.61.22l-2 3.46c-.13.22-.07.49.12.64l2.11 1.65c-.04.32-.07.65-.07.98c0 .33.03.66.07.98l-2.11 1.65c-.19.15-.24.42-.12.64l2 3.46c.12.22.39.3.61.22l2.49-1c.52.4 1.08.73 1.69.98l.38 2.65c.04.24.25.42.5.42h4c.25 0 .46-.18.5-.42l.38-2.65c.61-.25 1.17-.59 1.69-.98l2.49 1c.22.08.49 0 .61-.22l2-3.46c.12-.22.07-.49-.12-.64l-2.11-1.65z" />
            </svg>
          </button>
        </div>
      </aside>

      {/* Main Content - Responsive layout */}
      <main className="flex-1 flex flex-col min-w-0 overflow-hidden">
        {/* Header - Responsive */}
        <div className="flex-shrink-0 p-4 lg:p-6 xl:p-8">
          <div className="text-center">
            <h1 className="text-2xl lg:text-3xl xl:text-4xl font-bold bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent mb-1 lg:mb-2">
              Social Media Manager
            </h1>
            <p className="text-gray-300 text-sm lg:text-base xl:text-lg">
              Post to multiple platforms at once
            </p>
          </div>
        </div>

        {/* Content Area - Responsive */}
        <div className="flex-1 flex items-center justify-center p-4 lg:p-6 xl:p-8 min-h-0">
          <div className="w-full max-w-sm sm:max-w-md lg:max-w-lg xl:max-w-xl 2xl:max-w-2xl bg-white/10 backdrop-blur-sm rounded-2xl shadow-2xl border border-white/20 p-4 lg:p-6 xl:p-8">
            <div className="space-y-4 lg:space-y-6">
              {/* Media Upload */}
              <div className="space-y-2">
                <label className="flex flex-col gap-2">
                  <span className="font-semibold text-purple-200 text-sm lg:text-base">
                    Media (Image/Video)
                  </span>
                  <div className="relative">
                    <input
                      type="file"
                      accept="image/*,video/*"
                      className="file:mr-2 lg:file:mr-4 file:py-2 lg:file:py-3 file:px-4 lg:file:px-6 file:rounded-xl file:border-0 file:text-xs lg:file:text-sm file:font-semibold file:bg-purple-600 file:text-white hover:file:bg-purple-700 file:transition-colors file:cursor-pointer w-full text-xs lg:text-sm"
                      onChange={handleMediaChange}
                    />
                    {media && (
                      <div className="mt-2 p-2 lg:p-3 bg-green-500/20 rounded-lg border border-green-500/30">
                        <span className="text-green-300 text-xs lg:text-sm">
                          ✓ Selected: {media.name}
                        </span>
                      </div>
                    )}
                  </div>
                </label>
              </div>

              {/* Text Input */}
              <div className="space-y-2">
                <label className="flex flex-col gap-2">
                  <span className="font-semibold text-purple-200 text-sm lg:text-base">
                    Text
                  </span>
                  <textarea
                    className="rounded-xl bg-white/10 border border-white/20 p-3 lg:p-4 text-white resize-none min-h-[80px] lg:min-h-[100px] xl:min-h-[120px] focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent placeholder-gray-400 text-sm lg:text-base"
                    value={text}
                    onChange={(e) => setText(e.target.value)}
                    placeholder="Write your post..."
                  />
                </label>
              </div>

              {/* Post Button */}
              <button
                className="w-full py-3 lg:py-4 px-4 lg:px-6 rounded-xl bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700 font-bold text-sm lg:text-base xl:text-lg transition-all duration-300 transform hover:scale-105 disabled:opacity-50 disabled:cursor-not-allowed disabled:transform-none shadow-lg shadow-purple-500/25"
                onClick={handlePost}
                disabled={
                  posting || (!media && !text) || selectedPlatforms.length === 0
                }
              >
                {posting ? (
                  <div className="flex items-center justify-center">
                    <div className="animate-spin rounded-full h-4 w-4 lg:h-5 lg:w-5 border-b-2 border-white mr-2"></div>
                    Posting...
                  </div>
                ) : (
                  `Post to ${selectedPlatforms.length} Platform${
                    selectedPlatforms.length !== 1 ? "s" : ""
                  }`
                )}
              </button>

              {/* Result */}
              {result && (
                <div className="mt-4 lg:mt-6 p-3 lg:p-4 rounded-xl bg-green-500/20 border border-green-500/30">
                  <div className="text-green-300 whitespace-pre-line text-xs lg:text-sm">
                    {result}
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </main>

      {/* Settings Modal */}
      {showSettings && (
        <div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center p-4 z-50">
          <div className="bg-slate-800 rounded-2xl shadow-2xl border border-white/20 max-w-4xl w-full h-[90vh] flex flex-col">
            <div className="flex items-center justify-between p-6 border-b border-white/10 flex-shrink-0">
              <h2 className="text-2xl font-bold text-white">Settings</h2>
              <button
                onClick={() => setShowSettings(false)}
                className="p-2 rounded-lg hover:bg-white/10 transition-colors"
              >
                <svg
                  className="w-6 h-6"
                  fill="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path d="M19 6.41L17.59 5 12 10.59 6.41 5 5 6.41 10.59 12 5 17.59 6.41 19 12 13.41 17.59 19 19 17.59 13.41 12z" />
                </svg>
              </button>
            </div>

            <div className="flex-1 overflow-y-auto p-6 min-h-0">
              <div className="space-y-6">
                {/* Platform Visibility */}
                <div>
                  <h3 className="text-lg font-semibold text-white mb-4">
                    Platform Visibility
                  </h3>
                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                    {PLATFORMS.map((platform) => (
                      <div
                        key={platform.name}
                        className="flex items-center space-x-3 p-3 rounded-lg bg-white/5 border border-white/10"
                      >
                        <div className="flex-shrink-0">{platform.icon}</div>
                        <div className="flex-1">
                          <label className="text-sm font-medium text-white">
                            {platform.name}
                          </label>
                        </div>
                        <button
                          onClick={() =>
                            handlePlatformToggleSettings(platform.name)
                          }
                          className={`w-6 h-6 rounded-full transition-colors ${
                            platformSettings[platform.name]?.enabled
                              ? "bg-purple-600"
                              : "bg-gray-600"
                          }`}
                        >
                          {platformSettings[platform.name]?.enabled && (
                            <svg
                              className="w-4 h-4 mx-auto text-white"
                              fill="currentColor"
                              viewBox="0 0 24 24"
                            >
                              <path d="M9 16.17L4.83 12l-1.42 1.41L9 19 21 7l-1.41-1.41z" />
                            </svg>
                          )}
                        </button>
                      </div>
                    ))}
                  </div>
                </div>

                {/* API Credentials */}
                <div>
                  <h3 className="text-lg font-semibold text-white mb-4">
                    API Credentials
                  </h3>
                  <div className="space-y-4">
                    {PLATFORMS.map((platform) => (
                      <div
                        key={platform.name}
                        className="border border-white/10 rounded-lg p-4"
                      >
                        <div className="flex items-center justify-between mb-3">
                          <div className="flex items-center space-x-3">
                            {platform.icon}
                            <h4 className="text-white font-medium">
                              {platform.name}
                            </h4>
                          </div>
                          <button
                            onClick={() => setShowHelp(platform.name)}
                            className="p-1 rounded-lg hover:bg-white/10 transition-colors text-gray-300 hover:text-white"
                            title="Get API setup instructions"
                          >
                            <svg
                              className="w-5 h-5"
                              fill="currentColor"
                              viewBox="0 0 24 24"
                            >
                              <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm1 17h-2v-2h2v2zm2.07-7.75l-.9.92C13.45 12.9 13 13.5 13 15h-2v-.5c0-1.1.45-2.1 1.17-2.83l1.24-1.26c.37-.36.59-.86.59-1.41 0-1.1-.9-2-2-2s-2 .9-2 2H8c0-2.21 1.79-4 4-4s4 1.79 4 4c0 .88-.36 1.68-.93 2.25z" />
                            </svg>
                          </button>
                        </div>
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                          {platform.apiFields.map((field) => (
                            <div key={field}>
                              <label className="block text-xs text-gray-300 mb-1">
                                {field}
                              </label>
                              <input
                                type="password"
                                className="w-full px-3 py-2 rounded-lg bg-white/10 border border-white/20 text-white text-sm focus:outline-none focus:ring-2 focus:ring-purple-500"
                                placeholder={`Enter ${field.toLowerCase()}`}
                                value={
                                  platformSettings[platform.name]?.credentials[
                                    field
                                  ] || ""
                                }
                                onChange={(e) =>
                                  handleCredentialChange(
                                    platform.name,
                                    field,
                                    e.target.value
                                  )
                                }
                              />
                            </div>
                          ))}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>

            <div className="flex justify-end space-x-3 p-6 border-t border-white/10 flex-shrink-0">
              <button
                onClick={() => setShowSettings(false)}
                className="px-4 py-2 rounded-lg bg-gray-600 hover:bg-gray-700 text-white transition-colors"
              >
                Cancel
              </button>
              <button
                onClick={handleSettingsSave}
                className="px-4 py-2 rounded-lg bg-purple-600 hover:bg-purple-700 text-white transition-colors"
              >
                Save Settings
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Help Modal */}
      {showHelp && (
        <div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center p-4 z-50">
          <div className="bg-slate-800 rounded-2xl shadow-2xl border border-white/20 max-w-4xl w-full h-[90vh] flex flex-col">
            <div className="flex items-center justify-between p-6 border-b border-white/10 flex-shrink-0">
              <h2 className="text-2xl font-bold text-white">
                {apiInstructions[showHelp as keyof typeof apiInstructions]
                  ?.title || `${showHelp} API Setup`}
              </h2>
              <button
                onClick={() => setShowHelp(null)}
                className="p-2 rounded-lg hover:bg-white/10 transition-colors"
              >
                <svg
                  className="w-6 h-6"
                  fill="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path d="M19 6.41L17.59 5 12 10.59 6.41 5 5 6.41 10.59 12 5 17.59 6.41 19 12 13.41 17.59 19 19 17.59 13.41 12z" />
                </svg>
              </button>
            </div>

            <div className="flex-1 overflow-y-auto p-6 min-h-0">
              {showHelp &&
                apiInstructions[showHelp as keyof typeof apiInstructions] && (
                  <div className="space-y-6">
                    <div className="bg-blue-500/10 border border-blue-500/30 rounded-lg p-4">
                      <p className="text-blue-300 text-sm">
                        {
                          apiInstructions[
                            showHelp as keyof typeof apiInstructions
                          ].description
                        }
                      </p>
                    </div>

                    <div className="space-y-4">
                      {apiInstructions[
                        showHelp as keyof typeof apiInstructions
                      ].steps.map((step: any) => (
                        <div
                          key={step.step}
                          className="border border-white/10 rounded-lg p-4"
                        >
                          <div className="flex items-center space-x-3 mb-3">
                            <div className="flex-shrink-0 w-8 h-8 bg-purple-600 rounded-full flex items-center justify-center text-white font-bold text-sm">
                              {step.step}
                            </div>
                            <h3 className="text-lg font-semibold text-white">
                              {step.title}
                            </h3>
                          </div>
                          <div className="ml-11">
                            <ol className="list-decimal list-inside space-y-2 text-gray-300">
                              {step.instructions.map(
                                (instruction: string, index: number) => (
                                  <li key={index} className="text-sm">
                                    {instruction}
                                  </li>
                                )
                              )}
                            </ol>
                          </div>
                        </div>
                      ))}
                    </div>

                    <div className="bg-green-500/10 border border-green-500/30 rounded-lg p-4">
                      <h3 className="text-green-300 font-semibold mb-3">
                        Required Fields:
                      </h3>
                      <div className="space-y-2">
                        {Object.entries(
                          apiInstructions[
                            showHelp as keyof typeof apiInstructions
                          ].fields
                        ).map(([field, description]) => (
                          <div
                            key={field}
                            className="flex items-start space-x-2"
                          >
                            <span className="text-green-400 font-medium text-sm min-w-0 flex-1">
                              {field}:
                            </span>
                            <span className="text-green-300 text-sm">
                              {description}
                            </span>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                )}
            </div>

            <div className="flex justify-end p-6 border-t border-white/10 flex-shrink-0">
              <button
                onClick={() => setShowHelp(null)}
                className="px-4 py-2 rounded-lg bg-purple-600 hover:bg-purple-700 text-white transition-colors"
              >
                Got it!
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
