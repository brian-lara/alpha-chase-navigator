import { useState } from 'react';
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
  Filter
} from 'lucide-react';

interface Stock {
  symbol: string;
  price: number;
  change: number;
  changePercent: number;
  volume: number;
  optionsVolume: number;
  sentiment: 'positive' | 'negative' | 'neutral';
  socialMentions: number;
  alerts: string[];
}

const mockStocks: Stock[] = [
  {
    symbol: 'NVTA',
    price: 12.45,
    change: 2.34,
    changePercent: 23.1,
    volume: 8500000,
    optionsVolume: 12000,
    sentiment: 'positive',
    socialMentions: 1250,
    alerts: ['High Volume Alert', 'Social Buzz']
  },
  {
    symbol: 'AAPL',
    price: 185.25,
    change: -1.20,
    changePercent: -0.64,
    volume: 45000000,
    optionsVolume: 850000,
    sentiment: 'neutral',
    socialMentions: 3400,
    alerts: ['Options Flow']
  },
  {
    symbol: 'TSLA',
    price: 248.50,
    change: 15.75,
    changePercent: 6.77,
    volume: 95000000,
    optionsVolume: 1200000,
    sentiment: 'positive',
    socialMentions: 5600,
    alerts: ['Momentum Alert', 'Volume Spike']
  }
];

export const TradingDashboard = () => {
  const [selectedStock, setSelectedStock] = useState<Stock | null>(null);
  const [filter, setFilter] = useState<'all' | 'alerts' | 'high-volume'>('all');

  const getSentimentColor = (sentiment: string) => {
    switch (sentiment) {
      case 'positive': return 'text-sentiment-positive';
      case 'negative': return 'text-sentiment-negative';
      default: return 'text-sentiment-neutral';
    }
  };

  const formatVolume = (volume: number) => {
    if (volume >= 1000000) {
      return `${(volume / 1000000).toFixed(1)}M`;
    }
    return `${(volume / 1000).toFixed(0)}K`;
  };

  const filteredStocks = mockStocks.filter(stock => {
    if (filter === 'alerts') return stock.alerts.length > 0;
    if (filter === 'high-volume') return stock.volume > 50000000;
    return true;
  });

  return (
    <div className="min-h-screen bg-background p-6">
      <div className="max-w-7xl mx-auto space-y-6">
        {/* Header */}
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold bg-gradient-primary bg-clip-text text-transparent">
              NYSE Watch Tool
            </h1>
            <p className="text-muted-foreground">
              Advanced stock monitoring with options flow & sentiment analysis
            </p>
          </div>
          <div className="flex gap-2">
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
              Alerts
            </Button>
            <Button
              variant={filter === 'high-volume' ? 'default' : 'outline'}
              onClick={() => setFilter('high-volume')}
              size="sm"
            >
              <Volume2 className="w-4 h-4 mr-2" />
              High Volume
            </Button>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Watchlist */}
          <div className="lg:col-span-2">
            <Card className="p-6 shadow-trading border-border/50">
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-xl font-semibold flex items-center gap-2">
                  <Eye className="w-5 h-5 text-primary" />
                  Stock Watchlist
                </h2>
                <Badge variant="outline" className="text-accent">
                  {filteredStocks.length} Stocks
                </Badge>
              </div>

              <div className="space-y-4">
                {filteredStocks.map((stock) => (
                  <div
                    key={stock.symbol}
                    className={`p-4 rounded-lg border transition-all cursor-pointer hover:shadow-glow ${
                      selectedStock?.symbol === stock.symbol
                        ? 'border-primary shadow-glow'
                        : 'border-border/30 hover:border-border/50'
                    }`}
                    onClick={() => setSelectedStock(stock)}
                  >
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-4">
                        <div>
                          <div className="flex items-center gap-2">
                            <span className="font-mono font-bold text-lg">
                              {stock.symbol}
                            </span>
                            <div className={getSentimentColor(stock.sentiment)}>
                              <Activity className="w-4 h-4" />
                            </div>
                          </div>
                          <div className="flex gap-4 text-sm text-muted-foreground">
                            <span>Vol: {formatVolume(stock.volume)}</span>
                            <span>Options: {formatVolume(stock.optionsVolume)}</span>
                            <span>Social: {stock.socialMentions}</span>
                          </div>
                        </div>
                      </div>

                      <div className="text-right">
                        <div className="font-mono text-lg font-bold">
                          ${stock.price.toFixed(2)}
                        </div>
                        <div className={`flex items-center gap-1 text-sm ${
                          stock.change >= 0 ? 'text-bull' : 'text-bear'
                        }`}>
                          {stock.change >= 0 ? (
                            <TrendingUp className="w-4 h-4" />
                          ) : (
                            <TrendingDown className="w-4 h-4" />
                          )}
                          {stock.change >= 0 ? '+' : ''}{stock.change.toFixed(2)} 
                          ({stock.changePercent.toFixed(1)}%)
                        </div>
                      </div>
                    </div>

                    {stock.alerts.length > 0 && (
                      <div className="flex gap-2 mt-3">
                        {stock.alerts.map((alert, index) => (
                          <Badge 
                            key={index}
                            variant="outline"
                            className="text-xs text-warning border-warning/30"
                          >
                            {alert}
                          </Badge>
                        ))}
                      </div>
                    )}
                  </div>
                ))}
              </div>
            </Card>
          </div>

          {/* Analysis Panel */}
          <div className="space-y-6">
            <Card className="p-6 shadow-trading border-border/50">
              <h3 className="text-lg font-semibold mb-4 flex items-center gap-2">
                <BarChart3 className="w-5 h-5 text-primary" />
                Market Overview
              </h3>
              <div className="space-y-4">
                <div className="flex justify-between items-center">
                  <span className="text-muted-foreground">Active Alerts</span>
                  <span className="font-mono text-warning">8</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-muted-foreground">High Volume Stocks</span>
                  <span className="font-mono text-primary">12</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-muted-foreground">Options Flow</span>
                  <span className="font-mono text-bull">Bullish</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-muted-foreground">Social Sentiment</span>
                  <span className="font-mono text-sentiment-positive">Positive</span>
                </div>
              </div>
            </Card>

            {selectedStock && (
              <Card className="p-6 shadow-trading border-border/50">
                <h3 className="text-lg font-semibold mb-4 flex items-center gap-2">
                  <DollarSign className="w-5 h-5 text-accent" />
                  Analysis: {selectedStock.symbol}
                </h3>
                <div className="space-y-4">
                  <div>
                    <span className="text-sm text-muted-foreground">Price Target</span>
                    <div className="font-mono text-lg text-bull">
                      ${(selectedStock.price * 1.15).toFixed(2)}
                    </div>
                  </div>
                  <div>
                    <span className="text-sm text-muted-foreground">Risk Level</span>
                    <Badge variant="outline" className="ml-2 text-warning border-warning/30">
                      Medium
                    </Badge>
                  </div>
                  <div>
                    <span className="text-sm text-muted-foreground">Options Activity</span>
                    <div className="text-sm mt-1">
                      Call/Put Ratio: <span className="font-mono text-bull">2.3</span>
                    </div>
                  </div>
                  <div>
                    <span className="text-sm text-muted-foreground">Social Sentiment</span>
                    <div className={`text-sm mt-1 ${getSentimentColor(selectedStock.sentiment)}`}>
                      {selectedStock.sentiment.charAt(0).toUpperCase() + selectedStock.sentiment.slice(1)}
                      ({selectedStock.socialMentions} mentions)
                    </div>
                  </div>
                </div>
              </Card>
            )}

            <Card className="p-6 shadow-trading border-border/50">
              <h3 className="text-lg font-semibold mb-4 flex items-center gap-2">
                <AlertTriangle className="w-5 h-5 text-warning" />
                Recent Alerts
              </h3>
              <div className="space-y-3">
                <div className="p-3 rounded border border-warning/20 bg-warning/5">
                  <div className="text-sm font-medium">NVTA - Volume Spike</div>
                  <div className="text-xs text-muted-foreground">2 minutes ago</div>
                </div>
                <div className="p-3 rounded border border-primary/20 bg-primary/5">
                  <div className="text-sm font-medium">TSLA - Options Flow</div>
                  <div className="text-xs text-muted-foreground">5 minutes ago</div>
                </div>
                <div className="p-3 rounded border border-accent/20 bg-accent/5">
                  <div className="text-sm font-medium">Market Sentiment Shift</div>
                  <div className="text-xs text-muted-foreground">8 minutes ago</div>
                </div>
              </div>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
};