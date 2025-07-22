
export interface EnhancedStock {
  symbol: string;
  price: number;
  change: number;
  changePercent: number;
  volume: number;
  marketCap?: number;
  high: number;
  low: number;
  open: number;
  previousClose: number;
  
  // Options data
  optionsVolume: number;
  callPutRatio: number;
  impliedVolatility: number;
  
  // Sentiment data
  sentiment: 'positive' | 'negative' | 'neutral';
  sentimentScore: number;
  socialMentions: number;
  
  // Alerts and metadata
  alerts: string[];
  lastUpdated: Date;
  isWatching: boolean;
}

export interface MarketAlert {
  id: string;
  symbol: string;
  type: 'volume' | 'price' | 'options' | 'sentiment';
  message: string;
  timestamp: Date;
  severity: 'low' | 'medium' | 'high';
}

export interface WatchlistConfig {
  symbols: string[];
  updateInterval: number; // in seconds
  alertsEnabled: boolean;
}
