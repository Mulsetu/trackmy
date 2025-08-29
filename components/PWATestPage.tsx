import React, { useState, useEffect } from 'react';
import { Download, CheckCircle, XCircle, Info } from 'lucide-react';

const PWATestPage: React.FC = () => {
  const [pwaStatus, setPwaStatus] = useState<any>({});
  const [deferredPrompt, setDeferredPrompt] = useState<any>(null);
  const [showInstallButton, setShowInstallButton] = useState(false);

  useEffect(() => {
    checkPWAStatus();
    
    const handler = (e: any) => {
      e.preventDefault();
      setDeferredPrompt(e);
      setShowInstallButton(true);
    };

    window.addEventListener('beforeinstallprompt', handler);

    return () => {
      window.removeEventListener('beforeinstallprompt', handler);
    };
  }, []);

  const checkPWAStatus = () => {
    const status = {
      serviceWorker: 'serviceWorker' in navigator,
      displayMode: window.matchMedia('(display-mode: standalone)').matches,
      manifest: !!document.querySelector('link[rel="manifest"]'),
      https: window.location.protocol === 'https:' || window.location.hostname === 'localhost',
      icons: false,
      name: false,
      startUrl: false
    };

    // Check manifest
    const manifest = document.querySelector('link[rel="manifest"]');
    if (manifest) {
      fetch(manifest.getAttribute('href') || '')
        .then(response => response.json())
        .then(data => {
          status.icons = data.icons && data.icons.length > 0;
          status.name = !!data.name;
          status.startUrl = !!data.start_url;
          setPwaStatus(status);
        })
        .catch(error => {
          console.error('Manifest error:', error);
          setPwaStatus(status);
        });
    } else {
      setPwaStatus(status);
    }
  };

  const handleInstall = async () => {
    if (deferredPrompt) {
      deferredPrompt.prompt();
      const { outcome } = await deferredPrompt.userChoice;
      if (outcome === 'accepted') {
        console.log('PWA installed successfully!');
        setShowInstallButton(false);
      }
      setDeferredPrompt(null);
    } else {
      alert('Manual installation:\n\n1. Click three dots menu (⋮)\n2. Select "Install TrackMyStartup"\n3. Click "Install"');
    }
  };

  const getStatusIcon = (status: boolean) => {
    return status ? (
      <CheckCircle className="h-5 w-5 text-green-500" />
    ) : (
      <XCircle className="h-5 w-5 text-red-500" />
    );
  };

  return (
    <div className="min-h-screen bg-slate-50 p-4">
      <div className="max-w-2xl mx-auto">
        <div className="bg-white rounded-lg shadow-lg p-6">
          <h1 className="text-2xl font-bold text-slate-900 mb-6">PWA Installation Test</h1>
          
          {/* Status Check */}
          <div className="space-y-4 mb-6">
            <h2 className="text-lg font-semibold text-slate-800">PWA Requirements Check:</h2>
            
            <div className="space-y-3">
              <div className="flex items-center gap-3">
                {getStatusIcon(pwaStatus.serviceWorker)}
                <span>Service Worker Support</span>
              </div>
              
              <div className="flex items-center gap-3">
                {getStatusIcon(pwaStatus.manifest)}
                <span>Manifest File</span>
              </div>
              
              <div className="flex items-center gap-3">
                {getStatusIcon(pwaStatus.https)}
                <span>HTTPS/Localhost</span>
              </div>
              
              <div className="flex items-center gap-3">
                {getStatusIcon(pwaStatus.icons)}
                <span>App Icons</span>
              </div>
              
              <div className="flex items-center gap-3">
                {getStatusIcon(pwaStatus.name)}
                <span>App Name</span>
              </div>
              
              <div className="flex items-center gap-3">
                {getStatusIcon(pwaStatus.startUrl)}
                <span>Start URL</span>
              </div>
              
              <div className="flex items-center gap-3">
                {getStatusIcon(pwaStatus.displayMode)}
                <span>Already Installed</span>
              </div>
            </div>
          </div>

          {/* Install Button */}
          {showInstallButton && (
            <div className="mb-6">
              <button
                onClick={handleInstall}
                className="w-full bg-brand-primary text-white py-3 px-4 rounded-lg font-medium hover:bg-brand-secondary transition-colors flex items-center justify-center gap-2"
              >
                <Download className="h-5 w-5" />
                Install TrackMyStartup
              </button>
            </div>
          )}

          {/* Manual Instructions */}
          <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
            <div className="flex items-start gap-3">
              <Info className="h-5 w-5 text-blue-600 mt-0.5" />
              <div>
                <h3 className="font-medium text-blue-900 mb-2">Manual Installation</h3>
                <ol className="text-sm text-blue-800 space-y-1">
                  <li>1. Click the three dots menu (⋮) in Chrome</li>
                  <li>2. Select "Install TrackMyStartup"</li>
                  <li>3. Click "Install" in the dialog</li>
                  <li>4. App will appear on your home screen</li>
                </ol>
              </div>
            </div>
          </div>

          {/* Debug Info */}
          <div className="mt-6 p-4 bg-slate-100 rounded-lg">
            <h3 className="font-medium text-slate-800 mb-2">Debug Information:</h3>
            <pre className="text-xs text-slate-600 overflow-auto">
              {JSON.stringify(pwaStatus, null, 2)}
            </pre>
          </div>
        </div>
      </div>
    </div>
  );
};

export default PWATestPage;
