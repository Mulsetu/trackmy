const fs = require('fs');
const path = require('path');

// PWA icon sizes required by the manifest
const iconSizes = [72, 96, 128, 144, 152, 192, 384, 512];

// Create a simple SVG-based icon for PWA
const createPWAIcon = (size) => {
  return `<svg width="${size}" height="${size}" viewBox="0 0 ${size} ${size}" xmlns="http://www.w3.org/2000/svg">
  <rect width="${size}" height="${size}" fill="#1e40af"/>
  <text x="50%" y="50%" font-family="Arial, sans-serif" font-size="${size * 0.4}" font-weight="bold" fill="white" text-anchor="middle" dy="0.35em">TMS</text>
</svg>`;
};

// Convert SVG to PNG using a simple approach
const svgToPng = (svgContent, size) => {
  // For now, we'll create a simple colored square with text
  // In a real implementation, you'd use a library like sharp or canvas
  const canvas = document.createElement('canvas');
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext('2d');
  
  // Background
  ctx.fillStyle = '#1e40af';
  ctx.fillRect(0, 0, size, size);
  
  // Text
  ctx.fillStyle = 'white';
  ctx.font = `bold ${size * 0.4}px Arial`;
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText('TMS', size / 2, size / 2);
  
  return canvas.toDataURL('image/png');
};

// Create simple placeholder icons
const createPlaceholderIcon = (size) => {
  // Create a simple colored square with text as a placeholder
  const svg = createPWAIcon(size);
  
  // For now, let's create a simple text file that can be converted to PNG
  // In production, you'd use a proper image processing library
  return `data:image/svg+xml;base64,${Buffer.from(svg).toString('base64')}`;
};

// Generate all PWA icons
const generatePWAIcons = () => {
  console.log('🎨 Generating PWA icons...');
  
  const publicDir = path.join(__dirname, '..', 'public');
  
  // Ensure public directory exists
  if (!fs.existsSync(publicDir)) {
    fs.mkdirSync(publicDir, { recursive: true });
  }
  
  iconSizes.forEach(size => {
    const iconPath = path.join(publicDir, `icon-${size}x${size}.png`);
    
    // Create a simple placeholder icon
    const svgContent = createPWAIcon(size);
    const svgPath = path.join(publicDir, `icon-${size}x${size}.svg`);
    
    fs.writeFileSync(svgPath, svgContent);
    console.log(`✅ Created icon-${size}x${size}.svg`);
    
    // Note: For PNG generation, you'd need a proper image processing library
    // For now, we'll create SVG files that can be converted manually
  });
  
  console.log('🎉 PWA icons generated successfully!');
  console.log('📝 Note: SVG files created. Convert to PNG manually or install sharp library for automatic conversion.');
};

// Run the generation
generatePWAIcons();
