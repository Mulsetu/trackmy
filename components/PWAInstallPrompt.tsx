import React, { useState, useEffect } from 'react';
import { Download, X, CheckCircle, AlertCircle } from 'lucide-react';

const PWAInstallPrompt: React.FC = () => {
  const [deferredPrompt, setDeferredPrompt] = useState<any>(null);
  const [showPrompt, setShowPrompt] = useState(false);
  const [isInstallable, setIsInstallable] = useState(false);
  const [pwaStatus, setPwaStatus] = useState<any>({});

  useEffect(() => {
    checkPWAStatus();
    
    const handler = (e: any) => {
      e.preventDefault();
      setDeferredPrompt(e);
      setShowPrompt(true);
      setIsInstallable(true);
      console.log('PWA install prompt triggered!');
    };

    window.addEventListener('beforeinstallprompt', handler);

    // Show manual install button immediately for testing
    setTimeout(() => {
      setShowPrompt(true);
      setIsInstallable(true);
      console.log('Manual install prompt shown');
    }, 2000);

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
          console.log('PWA Status:', status);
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
        console.log('User accepted the install prompt');
        alert('PWA installed successfully! Check your home screen.');
      } else {
        console.log('User dismissed the install prompt');
        alert('Installation was cancelled. You can try again later.');
      }
      
      setDeferredPrompt(null);
      setShowPrompt(false);
    } else {
      // Manual install instructions
      alert('To install this app:\n\n1. Click the three dots menu (⋮)\n2. Select "Install TrackMyStartup"\n3. Click "Install"\n\nIf you don\'t see the install option, try refreshing the page.');
    }
  };

  const handleDismiss = () => {
    setShowPrompt(false);
    setDeferredPrompt(null);
  };

  const checkInstallability = () => {
    console.log('=== PWA Debug Information ===');
    console.log('Service Worker:', 'serviceWorker' in navigator);
    console.log('Display Mode:', window.matchMedia('(display-mode: standalone)').matches);
    console.log('Manifest:', document.querySelector('link[rel="manifest"]'));
    console.log('PWA Status:', pwaStatus);
    console.log('Deferred Prompt:', !!deferredPrompt);
    console.log('=============================');
    
    // Check if app meets PWA criteria
    const manifest = document.querySelector('link[rel="manifest"]');
    if (manifest) {
      fetch(manifest.getAttribute('href') || '')
        .then(response => response.json())
        .then(data => {
          console.log('Manifest data:', data);
          console.log('Has icons:', data.icons && data.icons.length > 0);
          console.log('Has name:', data.name);
          console.log('Has start_url:', data.start_url);
        })
        .catch(error => console.error('Manifest error:', error));
    }
  };

  if (!showPrompt) return null;

  return (
    <div className="fixed bottom-4 left-4 right-4 z-50 bg-white border border-slate-200 rounded-lg shadow-lg p-4">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 bg-brand-primary rounded-lg flex items-center justify-center">
            <Download className="h-5 w-5 text-white" />
          </div>
          <div>
            <h3 className="font-semibold text-slate-900">Install TrackMyStartup</h3>
            <p className="text-sm text-slate-600">
              {deferredPrompt ? 'Add to home screen for quick access' : 'PWA ready for installation'}
            </p>
            <div className="flex items-center gap-2 mt-1">
              {pwaStatus.icons && <CheckCircle className="h-3 w-3 text-green-500" />}
              {!pwaStatus.icons && <AlertCircle className="h-3 w-3 text-red-500" />}
              <span className="text-xs text-slate-500">
                {pwaStatus.icons ? 'Icons OK' : 'Icons Missing'}
              </span>
            </div>
          </div>
        </div>
        
        <div className="flex items-center gap-2">
          <button
            onClick={handleInstall}
            className="px-4 py-2 bg-brand-primary text-white rounded-md text-sm font-medium hover:bg-brand-secondary transition-colors"
          >
            {deferredPrompt ? 'Install' : 'Install Guide'}
          </button>
          <button
            onClick={checkInstallability}
            className="px-3 py-2 bg-slate-100 text-slate-700 rounded-md text-sm font-medium hover:bg-slate-200 transition-colors"
          >
            Debug
          </button>
          <button
            onClick={handleDismiss}
            className="p-2 text-slate-400 hover:text-slate-600 transition-colors"
            aria-label="Dismiss"
          >
            <X className="h-4 w-4" />
          </button>
        </div>
      </div>
    </div>
  );
};

export default PWAInstallPrompt;
