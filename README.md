# Social Media Bot

A modern web application that allows you to post content to multiple social media platforms simultaneously. Upload an image or video, add some text, select your platforms, and post to all of them with one click!

## Features

- **Multi-Platform Support**: Post to 10 popular social media platforms
- **Media Upload**: Support for images (JPG, PNG, GIF, WebP) and videos (MP4, MOV, AVI, WebM)
- **Drag & Drop**: Easy file upload with drag and drop functionality
- **Platform Selection**: Choose which platforms to post to
- **Real-time Preview**: See your media before posting
- **Modern UI**: Beautiful, responsive design with Tailwind CSS
- **TypeScript**: Full type safety throughout the application

## Supported Platforms

1. **Twitter/X** - Images, videos, and text (280 chars)
2. **Instagram** - Images, videos, and text (2200 chars)
3. **Facebook** - Images, videos, and text (63,206 chars)
4. **LinkedIn** - Images, videos, and text (3000 chars)
5. **TikTok** - Videos and text only (2200 chars)
6. **YouTube** - Videos and text only (5000 chars)
7. **Reddit** - Images, videos, and text (40,000 chars)
8. **Pinterest** - Images, videos, and text (500 chars)
9. **Snapchat** - Images, videos, and text (250 chars)
10. **Discord** - Images, videos, and text (2000 chars)

## Getting Started

### Prerequisites

- Node.js 18+ 
- npm or yarn

### Installation

1. Clone the repository:
```bash
git clone <repository-url>
cd SocialMediaBot
```

2. Install dependencies:
```bash
npm install
```

3. Run the development server:
```bash
npm run dev
```

4. Open [http://localhost:3000](http://localhost:3000) in your browser.

## Usage

1. **Add Content**: Write your post text in the text area
2. **Upload Media**: Drag and drop an image or video file (optional)
3. **Select Platforms**: Choose which social media platforms to post to
4. **Post**: Click the "Post" button to publish to all selected platforms

## Project Structure

```
SocialMediaBot/
├── app/                    # Next.js app directory
│   ├── globals.css        # Global styles
│   ├── layout.tsx         # Root layout
│   └── page.tsx           # Main page
├── components/             # React components
│   ├── SocialMediaBot.tsx # Main component
│   ├── PlatformSelector.tsx # Platform selection
│   └── MediaPreview.tsx   # Media preview
├── types/                  # TypeScript types
│   └── social.ts          # Social media types
├── package.json           # Dependencies
├── tailwind.config.js     # Tailwind config
└── README.md             # This file
```

## Technology Stack

- **Next.js 14** - React framework with App Router
- **TypeScript** - Type safety
- **Tailwind CSS** - Utility-first CSS framework
- **React Dropzone** - File upload functionality
- **Lucide React** - Icon library
- **React Hot Toast** - Toast notifications
- **Zustand** - State management

## API Integration

This is currently a demo application that simulates posting to social media platforms. To integrate with real platforms, you would need to:

1. **Set up API credentials** for each platform
2. **Implement OAuth flows** for authentication
3. **Use platform-specific APIs**:
   - Twitter API v2
   - Instagram Basic Display API
   - Facebook Graph API
   - LinkedIn API
   - TikTok API
   - YouTube Data API
   - Reddit API
   - Pinterest API
   - Snapchat API
   - Discord Webhook API

## Environment Variables

Create a `.env.local` file for API credentials:

```env
# Twitter/X API
TWITTER_API_KEY=your_api_key
TWITTER_API_SECRET=your_api_secret
TWITTER_ACCESS_TOKEN=your_access_token
TWITTER_ACCESS_TOKEN_SECRET=your_access_token_secret

# Instagram API
INSTAGRAM_APP_ID=your_app_id
INSTAGRAM_APP_SECRET=your_app_secret
INSTAGRAM_ACCESS_TOKEN=your_access_token

# Add other platform credentials...
```

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Add tests if applicable
5. Submit a pull request

## License

This project is licensed under the MIT License.

## Disclaimer

This application is for educational and demonstration purposes. When integrating with real social media platforms, ensure compliance with each platform's terms of service and API usage guidelines. 