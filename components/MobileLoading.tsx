import React from 'react';
import { BarChart3 } from 'lucide-react';

const MobileLoading: React.FC = () => {
  return (
    <div className="flex items-center justify-center min-h-screen bg-slate-50 text-brand-primary">
      <div className="flex flex-col items-center gap-6 p-8">
        <div className="relative">
          <BarChart3 className="w-16 h-16 animate-pulse" />
          <div className="absolute inset-0 bg-brand-primary/20 rounded-full animate-ping" />
        </div>
        
        <div className="text-center space-y-2">
          <h2 className="text-xl font-semibold">Loading TrackMyStartup</h2>
          <p className="text-sm text-slate-600 max-w-xs">
            Preparing your startup tracking dashboard...
          </p>
        </div>

        {/* Skeleton Loading */}
        <div className="w-full max-w-sm space-y-4">
          <div className="animate-pulse">
            <div className="h-4 bg-slate-200 rounded w-3/4 mb-2"></div>
            <div className="h-4 bg-slate-200 rounded w-1/2"></div>
          </div>
          
          <div className="animate-pulse">
            <div className="h-12 bg-slate-200 rounded mb-2"></div>
            <div className="h-12 bg-slate-200 rounded"></div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default MobileLoading;
