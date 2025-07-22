
import { Card } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { 
  DollarSign, 
  TrendingUp, 
  Volume2, 
  Activity,
  Target,
  Shield,
  Zap
} from 'lucide-react';
import { EnhancedStock } from '@/types/market';
import { getSentimentColor, formatCurrency, formatMarketCap } from '@/utils/marketUtils';

interface EnhancedAnalysisPanelProps {
  stock: EnhancedStock;
}

export const EnhancedAnalysisPanel = ({ stock }: EnhancedAnalysisPanelProps) => {
  const priceTarget = stock.price * (1 + (stock.sentimentScore * 0.15));
  const riskLevel = stock.impliedVolatility > 0.4 ? 'High' : 
                   stock.impliedVolatility > 0.25 ? 'Medium' : 'Low';
  const riskColor = riskLevel === 'High' ? 'destructive' : 
                   riskLevel === 'Medium' ? 'warning' : 'default';

  return (
    <Card className="p-6 shadow-trading border-border/50">
      <h3 className="text-lg font-semibold mb-4 flex items-center gap-2">
        <DollarSign className="w-5 h-5 text-accent" />
        Analysis: {stock.symbol}
      </h3>
      
      <div className="space-y-4">
        {/* Price Analysis */}
        <div className="grid grid-cols-2 gap-4">
          <div>
            <span className="text-sm text-muted-foreground">Current Price</span>
            <div className="font-mono text-lg font-bold">
              {formatCurrency(stock.price)}
            </div>
          </div>
          <div>
            <span className="text-sm text-muted-foreground">Market Cap</span>
            <div className="font-mono text-lg">
              {stock.marketCap ? formatMarketCap(stock.marketCap) : 'N/A'}
            </div>
          </div>
        </div>

        {/* Price Target */}
        <div className="flex items-center justify-between p-3 rounded-lg bg-primary/5 border border-primary/20">
          <div className="flex items-center gap-2">
            <Target className="w-4 h-4 text-primary" />
            <span className="text-sm font-medium">Price Target</span>
          </div>
          <div className="font-mono text-lg text-primary font-bold">
            {formatCurrency(priceTarget)}
          </div>
        </div>

        {/* Risk Assessment */}
        <div>
          <span className="text-sm text-muted-foreground">Risk Level</span>
          <div className="flex items-center gap-2 mt-1">
            <Shield className="w-4 h-4" />
            <Badge variant={riskColor as any} className="text-xs">
              {riskLevel}
            </Badge>
            <span className="text-xs text-muted-foreground">
              (IV: {(stock.impliedVolatility * 100).toFixed(1)}%)
            </span>
          </div>
        </div>

        {/* Options Activity */}
        <div className="space-y-2">
          <span className="text-sm text-muted-foreground">Options Activity</span>
          <div className="grid grid-cols-2 gap-2 text-sm">
            <div>
              <span className="text-muted-foreground">Call/Put Ratio: </span>
              <span className={`font-mono ${stock.callPutRatio > 1 ? 'text-bull' : 'text-bear'}`}>
                {stock.callPutRatio}
              </span>
            </div>
            <div>
              <span className="text-muted-foreground">Options Vol: </span>
              <span className="font-mono text-primary">
                {(stock.optionsVolume / 1000).toFixed(0)}K
              </span>
            </div>
          </div>
        </div>

        {/* Sentiment Analysis */}
        <div className="space-y-2">
          <span className="text-sm text-muted-foreground">Social Sentiment</span>
          <div className="flex items-center justify-between">
            <div className={`flex items-center gap-2 ${getSentimentColor(stock.sentiment)}`}>
              <Activity className="w-4 h-4" />
              <span className="font-medium capitalize">
                {stock.sentiment}
              </span>
            </div>
            <Badge variant="outline" className="text-xs">
              {stock.socialMentions} mentions
            </Badge>
          </div>
          <div className="text-xs text-muted-foreground">
            Sentiment Score: {stock.sentimentScore > 0 ? '+' : ''}{stock.sentimentScore}
          </div>
        </div>

        {/* Day Range */}
        <div className="space-y-2">
          <span className="text-sm text-muted-foreground">Day Range</span>
          <div className="flex justify-between text-sm">
            <span className="text-bear">{formatCurrency(stock.low)}</span>
            <span className="text-bull">{formatCurrency(stock.high)}</span>
          </div>
          <div className="w-full bg-muted h-2 rounded-full">
            <div 
              className="bg-gradient-to-r from-bear to-bull h-2 rounded-full"
              style={{ 
                width: `${((stock.price - stock.low) / (stock.high - stock.low)) * 100}%` 
              }}
            />
          </div>
        </div>

        {/* Quick Actions */}
        <div className="flex gap-2 pt-2">
          <Button size="sm" variant="outline" className="flex-1">
            <Zap className="w-4 h-4 mr-2" />
            Add Alert
          </Button>
          <Button size="sm" variant="outline" className="flex-1">
            <TrendingUp className="w-4 h-4 mr-2" />
            Chart
          </Button>
        </div>
      </div>
    </Card>
  );
};
