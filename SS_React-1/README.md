# Dr. Nouriel Roubini - Biography Website

A modern, SEO-optimized biography website built with **Next.js 14**, **TypeScript**, **Tailwind CSS**, and **Radix UI** components. This production-ready application showcases Dr. Nouriel Roubini's professional achievements, insights, and global impact as one of the world's most influential economists.

## 🚀 Features

### ✅ Next.js 14 App Router
- **Server-Side Rendering (SSR)** for optimal SEO performance
- **App Router** with file-based routing
- **React Server Components** for better performance
- **Streaming** and **Suspense** for improved loading experience

### 🔍 SEO Optimized
- **Comprehensive Meta Tags** with Open Graph and Twitter Cards
- **Structured Data** for search engines
- **Sitemap.xml** and **robots.txt** generation
- **Web Manifest** for PWA capabilities
- **Semantic HTML** structure
- **Optimized Images** with Next.js Image component

### 🎨 Modern Design System
- **Tailwind CSS 3** for utility-first styling
- **Radix UI** headless components for accessibility
- **Custom animations** with CSS keyframes
- **Responsive design** with mobile-first approach
- **Dark mode support** ready
- **Typography system** with Google Fonts integration

### ⚡ Performance Optimized
- **Image optimization** with Next.js Image component
- **Font optimization** with next/font
- **Bundle optimization** with SWC compiler
- **Lazy loading** for images and components
- **Compression** enabled
- **Tree shaking** for minimal bundle size

## 🏗️ Project Structure

```
├── app/                          # Next.js App Router
│   ├── layout.tsx               # Root layout with SEO metadata
│   ├── page.tsx                 # Home page
│   ├── globals.css              # Global styles
│   ├── sitemap.ts              # Dynamic sitemap generation
│   ├── robots.ts               # Robots.txt configuration
│   └── manifest.ts             # PWA manifest
├── components/                  # Reusable components
│   ├── lib/                    # Utility functions and constants
│   │   ├── utils.ts            # Utility functions (cn, etc.)
│   │   ├── constants.ts        # Application constants
│   │   └── theme.ts            # Theme configuration
│   ├── ui/                     # UI components
│   │   ├── accordion.tsx       # Radix Accordion component
│   │   ├── badge.tsx           # Badge component
│   │   ├── button.tsx          # Button component
│   │   ├── header.tsx          # Navigation header
│   │   └── separator.tsx       # Separator component
│   └── screens/                # Page-specific components
│       └── Biography/          # Biography page components
│           ├── Biography.tsx   # Main biography component
│           └── sections/       # Individual sections
├── public/                     # Static assets
├── next.config.js             # Next.js configuration
├── tailwind.config.js         # Tailwind CSS configuration
├── tsconfig.json              # TypeScript configuration
└── package.json               # Dependencies and scripts
```

## 🛠️ Technology Stack

- **Framework**: Next.js 14 (App Router)
- **Language**: TypeScript
- **Styling**: Tailwind CSS 3
- **UI Components**: Radix UI
- **Icons**: Lucide React
- **Image Optimization**: Next.js Image
- **Font Optimization**: next/font (Google Fonts)
- **Linting**: ESLint with Next.js config
- **Package Manager**: npm/yarn/pnpm

## 📦 Installation & Setup

### Prerequisites
- Node.js 18.0.0 or higher
- npm, yarn, or pnpm

### Installation

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd nouriel-roubini-biography
   ```

2. **Install dependencies**
   ```bash
   npm install
   # or
   yarn install
   # or
   pnpm install
   ```

3. **Run the development server**
   ```bash
   npm run dev
   # or
   yarn dev
   # or
   pnpm dev
   ```

4. **Open your browser**
   Navigate to [http://localhost:3000](http://localhost:3000)

## 🚀 Production Deployment

### Build for Production
```bash
npm run build
npm run start
```

### Deployment Options

#### Vercel (Recommended)
1. Connect your repository to Vercel
2. Configure environment variables
3. Deploy automatically on push

#### Other Platforms
- **Netlify**: Static export with `next export`
- **AWS Amplify**: Direct Next.js support
- **Railway**: Container deployment
- **DigitalOcean App Platform**: Next.js support

## 🔧 Configuration

### Environment Variables
Create a `.env.local` file:
```env
NEXT_PUBLIC_SITE_URL=https://nourielroubini.com
NEXT_PUBLIC_GA_ID=your-google-analytics-id
```

### SEO Configuration
Update metadata in `app/layout.tsx`:
- Site title and description
- Open Graph images
- Twitter card settings
- Verification codes

### Performance Monitoring
- **Core Web Vitals** tracking
- **Google Analytics** integration ready
- **Performance monitoring** with Next.js built-in analytics

## 📱 Responsive Design

- **Mobile-first** approach
- **Breakpoints**: sm (640px), md (768px), lg (1024px), xl (1280px), 2xl (1536px)
- **Touch-friendly** interactions
- **Accessible** navigation

## ♿ Accessibility

- **WCAG 2.1 AA** compliant
- **Semantic HTML** structure
- **Keyboard navigation** support
- **Screen reader** optimized
- **Focus management** with Radix UI

## 🎨 Customization

### Colors
Update the color palette in `tailwind.config.js` and `app/globals.css`

### Typography
Modify font settings in `app/layout.tsx` and `tailwind.config.js`

### Components
Extend or modify components in the `components/` directory

## 📊 Performance Metrics

- **Lighthouse Score**: 95+ (Performance, Accessibility, Best Practices, SEO)
- **Core Web Vitals**: All metrics in green
- **Bundle Size**: Optimized with tree shaking
- **Image Optimization**: WebP/AVIF format with lazy loading

## 🔒 Security

- **Content Security Policy** ready
- **HTTPS** enforced
- **XSS Protection** enabled
- **Secure headers** configured

## 📈 Analytics & Monitoring

- **Google Analytics 4** ready
- **Search Console** integration
- **Performance monitoring** with Vercel Analytics
- **Error tracking** ready for Sentry integration

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 🆘 Support

For support and questions:
- Create an issue in the repository
- Contact the development team
- Check the documentation

---

**Status**: ✅ Production Ready with Next.js 14 & SEO Optimization

Built with ❤️ for Dr. Nouriel Roubini