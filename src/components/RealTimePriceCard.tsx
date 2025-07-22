
import { Card } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { 
  TrendingUp, 
  TrendingDown, 
  Volume2, 
  Activity,
  RefreshCw,
  Clock
} from 'lucide-react';
import { EnhancedStock } from '@/types/market';
import { formatVolume, getSentimentColor } from '@/utils/marketUtils';

interface RealTimePriceCardProps {
  stock: EnhancedStock;
  isSelected: boolean;
  onSelect: (stock: EnhancedStock) => void;
  onRefresh?: () => void;
}

export const RealTimePriceCard = ({ 
  stock, 
  isSelected, 
  onSelect, 
  onRefresh 
}: RealTimePriceCardProps) => {
  const timeSinceUpdate = stock.lastUpdated 
    ? Math.floor((Date.now() - stock.lastUpdated.getTime()) / 1000)
    : 0;

  return (
    <Card
      className={`p-4 transition-all cursor-pointer hover:shadow-glow ${
        isSelected
          ? 'border-primary shadow-glow'
          : 'border-border/30 hover:border-border/50'
      }`}
      onClick={() => onSelect(stock)}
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
              <Badge variant="outline" className="text-xs">
                Live
              </Badge>
            </div>
            <div className="flex gap-4 text-sm text-muted-foreground">
              <span>Vol: {formatVolume(stock.volume)}</span>
              <span>Options: {formatVolume(stock.optionsVolume)}</span>
              <span>C/P: {stock.callPutRatio}</span>
            </div>
          </div>
        </div>

        <div className="text-right">
          <div className="flex items-center gap-2">
            <div className="font-mono text-lg font-bold">
              ${stock.price.toFixed(2)}
            </div>
            {onRefresh && (
              <Button
                variant="ghost"
                size="icon"
                className="h-6 w-6"
                onClick={(e) => {
                  e.stopPropagation();
                  onRefresh();
                }}
              >
                <RefreshCw className="w-3 h-3" />
              </Button>
            )}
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
          <div className="flex items-center gap-1 text-xs text-muted-foreground mt-1">
            <Clock className="w-3 h-3" />
            {timeSinceUpdate}s ago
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

      <div className="grid grid-cols-2 gap-4 mt-3 text-xs text-muted-foreground">
        <div>
          <span>High: </span>
          <span className="font-mono text-bull">${stock.high.toFixed(2)}</span>
        </div>
        <div>
          <span>Low: </span>
          <span className="font-mono text-bear">${stock.low.toFixed(2)}</span>
        </div>
      </div>
    </Card>
  );
};
