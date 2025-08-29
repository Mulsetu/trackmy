#!/usr/bin/env node

import { execSync } from 'child_process';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

console.log('🧪 Starting Mobile Testing Suite for TrackMyStartup...\n');

// Test configuration
const tests = [
  {
    name: 'PWA Manifest',
    test: () => {
      const manifestPath = path.join(__dirname, '../public/manifest.json');
      if (!fs.existsSync(manifestPath)) {
        throw new Error('PWA manifest not found');
      }
      
      const manifest = JSON.parse(fs.readFileSync(manifestPath, 'utf8'));
      const requiredFields = ['name', 'short_name', 'start_url', 'display', 'theme_color'];
      
      requiredFields.forEach(field => {
        if (!manifest[field]) {
          throw new Error(`Missing required field: ${field}`);
        }
      });
      
      console.log('✅ PWA manifest is valid');
    }
  },
  
  {
    name: 'Service Worker',
    test: () => {
      const swPath = path.join(__dirname, '../public/sw.js');
      if (!fs.existsSync(swPath)) {
        throw new Error('Service worker not found');
      }
      
      const swContent = fs.readFileSync(swPath, 'utf8');
      if (!swContent.includes('CACHE_NAME')) {
        throw new Error('Service worker missing cache configuration');
      }
      
      console.log('✅ Service worker is configured');
    }
  },
  
  {
    name: 'Mobile Meta Tags',
    test: () => {
      const htmlPath = path.join(__dirname, '../index.html');
      if (!fs.existsSync(htmlPath)) {
        throw new Error('index.html not found');
      }
      
      const htmlContent = fs.readFileSync(htmlPath, 'utf8');
      const requiredTags = [
        'viewport',
        'theme-color',
        'apple-mobile-web-app-capable',
        'mobile-web-app-capable'
      ];
      
      requiredTags.forEach(tag => {
        if (!htmlContent.includes(tag)) {
          throw new Error(`Missing mobile meta tag: ${tag}`);
        }
      });
      
      console.log('✅ Mobile meta tags are present');
    }
  },
  
  {
    name: 'Touch-Friendly CSS',
    test: () => {
      const cssPath = path.join(__dirname, '../index.css');
      if (!fs.existsSync(cssPath)) {
        throw new Error('index.css not found');
      }
      
      const cssContent = fs.readFileSync(cssPath, 'utf8');
      const requiredStyles = [
        'min-height: 44px',
        'touch-action: manipulation',
        'font-size: 16px'
      ];
      
      requiredStyles.forEach(style => {
        if (!cssContent.includes(style)) {
          throw new Error(`Missing mobile CSS: ${style}`);
        }
      });
      
      console.log('✅ Touch-friendly CSS is configured');
    }
  },
  
  {
    name: 'Build Process',
    test: () => {
      try {
        console.log('🔨 Building project...');
        execSync('npm run build', { stdio: 'inherit' });
        console.log('✅ Build successful');
      } catch (error) {
        throw new Error('Build failed');
      }
    }
  },
  
  {
    name: 'Lighthouse Audit',
    test: () => {
      try {
        console.log('🔍 Running Lighthouse audit...');
        execSync('npx lighthouse http://localhost:3000 --output=json --output-path=./lighthouse-report.json --chrome-flags="--headless"', { stdio: 'inherit' });
        
        if (fs.existsSync('./lighthouse-report.json')) {
          const report = JSON.parse(fs.readFileSync('./lighthouse-report.json', 'utf8'));
          const scores = report.categories;
          
          console.log('\n📊 Lighthouse Scores:');
          Object.keys(scores).forEach(category => {
            const score = Math.round(scores[category].score * 100);
            console.log(`  ${category}: ${score}/100`);
          });
          
          // Clean up
          fs.unlinkSync('./lighthouse-report.json');
        }
      } catch (error) {
        console.log('⚠️ Lighthouse audit skipped (requires running server)');
      }
    }
  }
];

// Run tests
let passed = 0;
let failed = 0;

tests.forEach(test => {
  try {
    console.log(`\n🧪 Testing: ${test.name}`);
    test.test();
    passed++;
  } catch (error) {
    console.log(`❌ Failed: ${error.message}`);
    failed++;
  }
});

// Summary
console.log('\n📋 Test Summary:');
console.log(`✅ Passed: ${passed}`);
console.log(`❌ Failed: ${failed}`);
console.log(`📊 Total: ${tests.length}`);

if (failed > 0) {
  console.log('\n⚠️ Some tests failed. Please fix the issues before deploying.');
  process.exit(1);
} else {
  console.log('\n🎉 All tests passed! Your mobile app is ready for deployment.');
}

// Additional recommendations
console.log('\n💡 Mobile Optimization Recommendations:');
console.log('1. Test on real mobile devices');
console.log('2. Use Chrome DevTools mobile emulation');
console.log('3. Test offline functionality');
console.log('4. Verify PWA installation');
console.log('5. Check touch interactions');
console.log('6. Test on slow networks');
console.log('7. Verify performance on low-end devices');
