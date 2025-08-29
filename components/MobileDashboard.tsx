import React, { useState } from 'react';
import { BarChart3, TrendingUp, Users, Shield, Plus, Search, Filter } from 'lucide-react';
import Card from './ui/Card';
import Button from './ui/Button';
import MobileTable from './ui/MobileTable';

interface DashboardStats {
  title: string;
  value: string | number;
  change?: string;
  trend?: 'up' | 'down' | 'neutral';
  icon: React.ReactNode;
  color: string;
}

interface MobileDashboardProps {
  stats: DashboardStats[];
  recentActivity?: any[];
  quickActions?: Array<{
    label: string;
    icon: React.ReactNode;
    onClick: () => void;
    color: string;
  }>;
  onSearch?: (query: string) => void;
  onFilter?: () => void;
  className?: string;
}

const MobileDashboard: React.FC<MobileDashboardProps> = ({
  stats,
  recentActivity = [],
  quickActions = [],
  onSearch,
  onFilter,
  className = ''
}) => {
  const [searchQuery, setSearchQuery] = useState('');

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    onSearch?.(searchQuery);
  };

  const getTrendIcon = (trend?: 'up' | 'down' | 'neutral') => {
    switch (trend) {
      case 'up':
        return <TrendingUp className="h-4 w-4 text-green-500" />;
      case 'down':
        return <TrendingUp className="h-4 w-4 text-red-500 rotate-180" />;
      default:
        return null;
    }
  };

  const getTrendColor = (trend?: 'up' | 'down' | 'neutral') => {
    switch (trend) {
      case 'up':
        return 'text-green-600';
      case 'down':
        return 'text-red-600';
      default:
        return 'text-slate-600';
    }
  };

  return (
    <div className={`space-y-6 ${className}`}>
      {/* Search and Filter Bar */}
      {(onSearch || onFilter) && (
        <Card className="p-4">
          <div className="flex gap-3">
            {onSearch && (
              <form onSubmit={handleSearch} className="flex-1">
                <div className="relative">
                  <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-slate-400" />
                  <input
                    type="text"
                    placeholder="Search..."
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    className="w-full pl-10 pr-4 py-2 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-brand-primary/20 focus:border-brand-primary"
                  />
                </div>
              </form>
            )}
            {onFilter && (
              <Button
                variant="outline"
                size="md"
                onClick={onFilter}
                className="flex-shrink-0"
              >
                <Filter className="h-4 w-4" />
              </Button>
            )}
          </div>
        </Card>
      )}

      {/* Stats Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {stats.map((stat, index) => (
          <Card key={index} className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-slate-600">{stat.title}</p>
                <p className="text-2xl font-bold text-slate-900 mt-1">{stat.value}</p>
                {stat.change && (
                  <div className="flex items-center gap-1 mt-1">
                    {getTrendIcon(stat.trend)}
                    <span className={`text-sm font-medium ${getTrendColor(stat.trend)}`}>
                      {stat.change}
                    </span>
                  </div>
                )}
              </div>
              <div className={`p-3 rounded-lg ${stat.color}`}>
                {stat.icon}
              </div>
            </div>
          </Card>
        ))}
      </div>

      {/* Quick Actions */}
      {quickActions.length > 0 && (
        <Card>
          <div className="p-4">
            <h3 className="text-lg font-semibold text-slate-900 mb-4">Quick Actions</h3>
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
              {quickActions.map((action, index) => (
                <button
                  key={index}
                  onClick={action.onClick}
                  className={`p-4 rounded-lg border border-slate-200 hover:border-slate-300 transition-colors ${action.color}`}
                >
                  <div className="flex flex-col items-center gap-2">
                    {action.icon}
                    <span className="text-sm font-medium text-slate-700">{action.label}</span>
                  </div>
                </button>
              ))}
            </div>
          </div>
        </Card>
      )}

      {/* Recent Activity */}
      {recentActivity.length > 0 && (
        <Card>
          <div className="p-4">
            <h3 className="text-lg font-semibold text-slate-900 mb-4">Recent Activity</h3>
            <MobileTable
              columns={[
                { key: 'action', label: 'Action', mobilePriority: true },
                { key: 'date', label: 'Date', mobilePriority: true },
                { key: 'status', label: 'Status', mobilePriority: false }
              ]}
              data={recentActivity}
              emptyMessage="No recent activity"
            />
          </div>
        </Card>
      )}
    </div>
  );
};

export default MobileDashboard;
