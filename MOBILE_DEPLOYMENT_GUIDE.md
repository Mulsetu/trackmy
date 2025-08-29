# Mobile Deployment Guide - TrackMyStartup

This guide covers deploying your mobile-optimized TrackMyStartup PWA to production.

## 🚀 Pre-Deployment Checklist

### 1. PWA Requirements
- [ ] PWA manifest is valid (`public/manifest.json`)
- [ ] Service worker is configured (`public/sw.js`)
- [ ] App icons are generated (192x192, 512x512)
- [ ] HTTPS is enabled (required for PWA)
- [ ] Mobile meta tags are present

### 2. Performance Requirements
- [ ] Lighthouse score > 90 (Performance, Accessibility, Best Practices, SEO)
- [ ] First Contentful Paint < 1.5s
- [ ] Largest Contentful Paint < 2.5s
- [ ] Cumulative Layout Shift < 0.1
- [ ] First Input Delay < 100ms

### 3. Mobile Testing
- [ ] Tested on iOS Safari (iPhone 12, 13, 14, 15)
- [ ] Tested on Android Chrome (Samsung Galaxy, Google Pixel)
- [ ] Tested on tablets (iPad, Android tablets)
- [ ] Offline functionality works
- [ ] PWA installation works
- [ ] Touch interactions are responsive

## 📱 Deployment Platforms

### 1. Vercel (Recommended)

```bash
# Install Vercel CLI
npm i -g vercel

# Deploy
vercel --prod

# Environment variables
vercel env add VITE_SUPABASE_URL
vercel env add VITE_SUPABASE_ANON_KEY
```

**Configuration (`vercel.json`):**
```json
{
  "headers": [
    {
      "source": "/sw.js",
      "headers": [
        {
          "key": "Cache-Control",
          "value": "public, max-age=0, must-revalidate"
        }
      ]
    },
    {
      "source": "/manifest.json",
      "headers": [
        {
          "key": "Content-Type",
          "value": "application/manifest+json"
        }
      ]
    }
  ],
  "rewrites": [
    {
      "source": "/(.*)",
      "destination": "/index.html"
    }
  ]
}
```

### 2. Netlify

```bash
# Install Netlify CLI
npm i -g netlify-cli

# Deploy
netlify deploy --prod

# Environment variables
netlify env:set VITE_SUPABASE_URL your_supabase_url
netlify env:set VITE_SUPABASE_ANON_KEY your_supabase_anon_key
```

**Configuration (`netlify.toml`):**
```toml
[build]
  publish = "dist"
  command = "npm run build"

[[headers]]
  for = "/sw.js"
  [headers.values]
    Cache-Control = "public, max-age=0, must-revalidate"

[[headers]]
  for = "/manifest.json"
  [headers.values]
    Content-Type = "application/manifest+json"

[[redirects]]
  from = "/*"
  to = "/index.html"
  status = 200
```

### 3. Firebase Hosting

```bash
# Install Firebase CLI
npm i -g firebase-tools

# Initialize Firebase
firebase init hosting

# Deploy
firebase deploy
```

**Configuration (`firebase.json`):**
```json
{
  "hosting": {
    "public": "dist",
    "ignore": [
      "firebase.json",
      "**/.*",
      "**/node_modules/**"
    ],
    "rewrites": [
      {
        "source": "**",
        "destination": "/index.html"
      }
    ],
    "headers": [
      {
        "source": "/sw.js",
        "headers": [
          {
            "key": "Cache-Control",
            "value": "public, max-age=0, must-revalidate"
          }
        ]
      },
      {
        "source": "/manifest.json",
        "headers": [
          {
            "key": "Content-Type",
            "value": "application/manifest+json"
          }
        ]
      }
    ]
  }
}
```

## 🔧 Build Configuration

### Production Build
```bash
# Build for production
npm run build

# Build with PWA optimizations
npm run build:pwa

# Test mobile build
npm run test:mobile
```

### Environment Variables
Create `.env.production`:
```env
VITE_SUPABASE_URL=your_production_supabase_url
VITE_SUPABASE_ANON_KEY=your_production_supabase_anon_key
NODE_ENV=production
```

## 📊 Performance Monitoring

### 1. Lighthouse CI
```bash
# Install Lighthouse CI
npm i -g @lhci/cli

# Run Lighthouse CI
lhci autorun
```

**Configuration (`.lighthouserc.js`):**
```javascript
module.exports = {
  ci: {
    collect: {
      url: ['https://your-domain.com'],
      numberOfRuns: 3,
    },
    assert: {
      assertions: {
        'categories:performance': ['warn', {minScore: 0.9}],
        'categories:accessibility': ['error', {minScore: 0.9}],
        'categories:best-practices': ['warn', {minScore: 0.9}],
        'categories:seo': ['warn', {minScore: 0.9}],
      },
    },
    upload: {
      target: 'temporary-public-storage',
    },
  },
};
```

### 2. Web Vitals Monitoring
```javascript
// Add to your app
import { getCLS, getFID, getFCP, getLCP, getTTFB } from 'web-vitals';

function sendToAnalytics(metric) {
  // Send to your analytics service
  console.log(metric);
}

getCLS(sendToAnalytics);
getFID(sendToAnalytics);
getFCP(sendToAnalytics);
getLCP(sendToAnalytics);
getTTFB(sendToAnalytics);
```

## 🧪 Testing Checklist

### Manual Testing
- [ ] **Installation**: Add to home screen on iOS/Android
- [ ] **Offline**: Disconnect internet, verify app works
- [ ] **Performance**: Test on slow 3G network
- [ ] **Touch**: Verify all buttons are 44px minimum
- [ ] **Navigation**: Test hamburger menu on mobile
- [ ] **Forms**: Test input fields on mobile keyboard
- [ ] **Scrolling**: Smooth scrolling on all devices
- [ ] **Orientation**: Test portrait and landscape

### Automated Testing
```bash
# Run mobile tests
npm run test:pwa

# Run Lighthouse audit
npm run lighthouse

# Run full mobile audit
npm run audit:mobile
```

## 📱 PWA Installation Testing

### iOS Safari
1. Open app in Safari
2. Tap share button (square with arrow)
3. Tap "Add to Home Screen"
4. Verify app launches from home screen
5. Test offline functionality

### Android Chrome
1. Open app in Chrome
2. Tap menu (three dots)
3. Tap "Add to Home Screen"
4. Verify app launches from home screen
5. Test offline functionality

### Desktop Chrome
1. Open app in Chrome
2. Look for install prompt in address bar
3. Click install
4. Verify app launches in standalone window

## 🔍 Post-Deployment Verification

### 1. PWA Validation
- [ ] Manifest is valid (Chrome DevTools > Application > Manifest)
- [ ] Service worker is registered (Chrome DevTools > Application > Service Workers)
- [ ] App is installable (Chrome DevTools > Lighthouse > PWA)

### 2. Performance Validation
- [ ] Lighthouse score > 90
- [ ] Core Web Vitals are green
- [ ] No console errors
- [ ] Fast loading on mobile

### 3. Functionality Validation
- [ ] All features work on mobile
- [ ] Offline mode works
- [ ] Push notifications (if implemented)
- [ ] Background sync (if implemented)

## 🚨 Troubleshooting

### Common Issues

**PWA not installable:**
- Check HTTPS is enabled
- Verify manifest.json is valid
- Ensure service worker is registered

**Poor performance:**
- Optimize images (WebP format)
- Enable code splitting
- Minimize bundle size
- Use CDN for static assets

**Offline not working:**
- Check service worker cache configuration
- Verify cache strategies
- Test with network throttling

**Touch issues:**
- Ensure 44px minimum touch targets
- Add touch-action CSS
- Test on real devices

### Debug Commands
```bash
# Check PWA status
npm run test:pwa

# Performance audit
npm run lighthouse

# Build analysis
npm run build -- --analyze

# Service worker debug
# Open Chrome DevTools > Application > Service Workers
```

## 📈 Analytics Setup

### Google Analytics 4
```html
<!-- Add to index.html -->
<script async src="https://www.googletagmanager.com/gtag/js?id=GA_MEASUREMENT_ID"></script>
<script>
  window.dataLayer = window.dataLayer || [];
  function gtag(){dataLayer.push(arguments);}
  gtag('js', new Date());
  gtag('config', 'GA_MEASUREMENT_ID');
</script>
```

### PWA Analytics
```javascript
// Track PWA installations
window.addEventListener('beforeinstallprompt', (e) => {
  gtag('event', 'pwa_install_prompt');
});

// Track offline usage
window.addEventListener('offline', () => {
  gtag('event', 'app_offline');
});
```

## 🎯 Success Metrics

### Key Performance Indicators
- **Installation Rate**: > 5% of mobile visitors
- **Offline Usage**: > 10% of sessions
- **Performance Score**: > 90 (Lighthouse)
- **User Engagement**: > 60% return rate
- **Load Time**: < 2s on 3G

### Monitoring Tools
- Google Analytics 4
- Google Search Console
- Chrome DevTools
- Lighthouse CI
- Web Vitals

---

**TrackMyStartup** - Mobile-first startup tracking platform
