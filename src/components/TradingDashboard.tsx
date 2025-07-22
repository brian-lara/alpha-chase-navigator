
import { useState, useEffect } from 'react';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { 
  TrendingUp, 
  TrendingDown, 
  Volume2, 
  AlertTriangle, 
  Eye,
  BarChart3,
  Activity,
  DollarSign,
  RefreshCw,
  Wifi,
  WifiOff
} from 'lucide-react';
import { useMarketData, useMarketAlerts } from '@/hooks/useMarketData';
import { RealTimePriceCard } from '@/components/RealTimePriceCard';
import { EnhancedAnalysisPanel } from '@/components/EnhancedAnalysisPanel';
import { EnhancedStock } from '@/types/market';
import { formatVolume, getAlertSeverityColor } from '@/utils/marketUtils';

export const TradingDashboard = () => {
  const [selectedStock, setSelectedStock] = useState<EnhancedStock | null>(null);
  const [filter, setFilter] = useState<'all' | 'alerts' | 'high-volume'>('all');
  
  // Fetch market data and alerts
  const [symbols, setSymbols] = useState<string[]>([]);

  // Fetch trending symbols from Finnhub (example: US market movers)
  useEffect(() => {
    const fetchTrendingSymbols = async () => {
      try {
        const response = await fetch('https://finnhub.io/api/v1/news?category=general&token=d1vfu7hr01qqgeelaks0d1vfu7hr01qqgeelaksg');
        const news = await response.json();
        // Extract symbols from news articles (if available)
        const trending = Array.from(
          new Set(news.flatMap((item: any) => item.related ? item.related.split(',') : []))
        ).filter(Boolean);      
        console.log('Trending symbols found:', trending); // <-- Print to console
        // Set symbols to trending symbols or fallback to default
        setSymbols(trending.length > 0 ? (trending.slice(0, 5) as string[]) : ['TSLA', 'AAPL', 'NVDA', 'GME', 'AMC']);
      } catch (error) {
        setSymbols(['TSLA', 'AAPL', 'NVDA', 'GME', 'AMC']);
      }
    };
    fetchTrendingSymbols();
  }, []);

  const { stocks, isLoading, error, refetch, lastUpdated } = useMarketData();
  const { alerts } = useMarketAlerts(stocks);

  const filteredStocks = stocks.filter(stock => {
    if (filter === 'alerts') return stock.alerts.length > 0;
    if (filter === 'high-volume') return stock.volume > 50000000;
    return true;
  });

  const marketOverview = {
    activeAlerts: alerts.length,
    highVolumeStocks: stocks.filter(s => s.volume > 50000000).length,
    bullishStocks: stocks.filter(s => s.sentiment === 'positive').length,
    bearishStocks: stocks.filter(s => s.sentiment === 'negative').length
  };

  if (error) {
    return (
      <div className="min-h-screen bg-background p-6 flex items-center justify-center">
        <Card className="p-6 max-w-md">
          <div className="text-center space-y-4">
            <WifiOff className="w-12 h-12 text-destructive mx-auto" />
            <h2 className="text-xl font-semibold">Connection Error</h2>
            <p className="text-muted-foreground">
              Unable to fetch market data. Please check your connection and try again.
            </p>
            <Button onClick={() => refetch()}>
              <RefreshCw className="w-4 h-4 mr-2" />
              Retry
            </Button>
          </div>
        </Card>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background p-6">
      <div className="max-w-7xl mx-auto space-y-6">
        {/* Header */}
        <div className="flex items-center justify-between">
          <div>
            <div className="flex items-center gap-3">
              <h1 className="text-3xl font-bold bg-gradient-primary bg-clip-text text-transparent">
                NYSE Watch Tool
              </h1>
              <div className="flex items-center gap-2">
                {isLoading ? (
                  <WifiOff className="w-5 h-5 text-muted-foreground animate-pulse" />
                ) : (
                  <Wifi className="w-5 h-5 text-bull" />
                )}
                <Badge variant="outline" className="text-xs">
                  {isLoading ? 'Updating...' : 'Live'}
                </Badge>
              </div>
            </div>
            <p className="text-muted-foreground">
              Real-time stock monitoring with options flow & sentiment analysis
            </p>
            {lastUpdated && (
              <p className="text-xs text-muted-foreground">
                Last updated: {lastUpdated.toLocaleTimeString()}
              </p>
            )}
          </div>
          <div className="flex gap-2">
            <Button
              variant="ghost"
              size="sm"
              onClick={() => refetch()}
              disabled={isLoading}
            >
              <RefreshCw className={`w-4 h-4 mr-2 ${isLoading ? 'animate-spin' : ''}`} />
              Refresh
            </Button>
            <Button
              variant={filter === 'all' ? 'default' : 'outline'}
              onClick={() => setFilter('all')}
              size="sm"
            >
              All Stocks
            </Button>
            <Button
              variant={filter === 'alerts' ? 'default' : 'outline'}
              onClick={() => setFilter('alerts')}
              size="sm"
            >
              <AlertTriangle className="w-4 h-4 mr-2" />
              Alerts ({marketOverview.activeAlerts})
            </Button>
            <Button
              variant={filter === 'high-volume' ? 'default' : 'outline'}
              onClick={() => setFilter('high-volume')}
              size="sm"
            >
              <Volume2 className="w-4 h-4 mr-2" />
              High Volume ({marketOverview.highVolumeStocks})
            </Button>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Real-time Watchlist */}
          <div className="lg:col-span-2">
            <Card className="p-6 shadow-trading border-border/50">
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-xl font-semibold flex items-center gap-2">
                  <Eye className="w-5 h-5 text-primary" />
                  Live Stock Watchlist
                </h2>
                <Badge variant="outline" className="text-accent">
                  {filteredStocks.length} Stocks
                </Badge>
              </div>

              <div className="space-y-4">
                {isLoading && stocks.length === 0 ? (
                  <div className="space-y-4">
                    {[...Array(5)].map((_, i) => (
                      <div key={i} className="animate-pulse">
                        <div className="h-24 bg-muted rounded-lg"></div>
                      </div>
                    ))}
                  </div>
                ) : (
                  filteredStocks.map((stock) => (
                    <RealTimePriceCard
                      key={stock.symbol}
                      stock={stock}
                      isSelected={selectedStock?.symbol === stock.symbol}
                      onSelect={setSelectedStock}
                      onRefresh={() => refetch()}
                    />
                  ))
                )}
              </div>
            </Card>
          </div>

          {/* Enhanced Analysis Panel */}
          <div className="space-y-6">
            {/* Market Overview */}
            <Card className="p-6 shadow-trading border-border/50">
              <h3 className="text-lg font-semibold mb-4 flex items-center gap-2">
                <BarChart3 className="w-5 h-5 text-primary" />
                Market Overview
              </h3>
              <div className="space-y-4">
                <div className="flex justify-between items-center">
                  <span className="text-muted-foreground">Active Alerts</span>
                  <span className="font-mono text-warning font-bold">
                    {marketOverview.activeAlerts}
                  </span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-muted-foreground">High Volume</span>
                  <span className="font-mono text-primary font-bold">
                    {marketOverview.highVolumeStocks}
                  </span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-muted-foreground">Bullish Sentiment</span>
                  <span className="font-mono text-bull font-bold">
                    {marketOverview.bullishStocks}
                  </span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-muted-foreground">Bearish Sentiment</span>
                  <span className="font-mono text-bear font-bold">
                    {marketOverview.bearishStocks}
                  </span>
                </div>
              </div>
            </Card>

            {/* Enhanced Stock Analysis */}
            {selectedStock && <EnhancedAnalysisPanel stock={selectedStock} />}

            {/* Real-time Alerts */}
            <Card className="p-6 shadow-trading border-border/50">
              <h3 className="text-lg font-semibold mb-4 flex items-center gap-2">
                <AlertTriangle className="w-5 h-5 text-warning" />
                Live Alerts
              </h3>
              <div className="space-y-3 max-h-64 overflow-y-auto">
                {alerts.slice(0, 10).map((alert) => (
                  <div
                    key={alert.id}
                    className={`p-3 rounded border ${getAlertSeverityColor(alert.severity)} bg-opacity-5`}
                  >
                    <div className="flex items-center justify-between">
                      <div className="text-sm font-medium">
                        {alert.symbol} - {alert.message}
                      </div>
                      <Badge variant="outline" className="text-xs">
                        {alert.type}
                      </Badge>
                    </div>
                    <div className="text-xs text-muted-foreground">
                      {alert.timestamp.toLocaleTimeString()}
                    </div>
                  </div>
                ))}
                {alerts.length === 0 && (
                  <div className="text-center text-muted-foreground py-4">
                    No active alerts
                  </div>
                )}
              </div>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
};
