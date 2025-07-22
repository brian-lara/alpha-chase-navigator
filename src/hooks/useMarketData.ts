
import { useQuery, useQueryClient } from '@tanstack/react-query';
import { marketDataService } from '@/services/marketDataApi';
import { EnhancedStock, MarketAlert } from '@/types/market';
import { useEffect } from 'react';

const DEFAULT_SYMBOLS = ['NVTA', 'AAPL', 'TSLA', 'GOOGL', 'MSFT'];

export const useMarketData = (symbols: string[] = DEFAULT_SYMBOLS) => {
  const queryClient = useQueryClient();

  const {
    data: marketData,
    isLoading,
    error,
    refetch
  } = useQuery({
    queryKey: ['marketData', symbols],
    queryFn: async (): Promise<EnhancedStock[]> => {
      const stockData = await marketDataService.getStockData(symbols);
      
      // Enhance each stock with options and sentiment data
      const enhancedStocks = await Promise.all(
        stockData.map(async (stock) => {
          const [optionsData, sentimentData] = await Promise.all([
            marketDataService.getOptionsData(stock.symbol),
            marketDataService.getSentimentData(stock.symbol)
          ]);

          // Generate alerts based on data
          const alerts: string[] = [];
          if (stock.volume > 50000000) alerts.push('High Volume Alert');
          if (Math.abs(stock.changePercent) > 5) alerts.push('Price Movement Alert');
          if (optionsData.callPutRatio > 2) alerts.push('Options Flow Alert');
          if (sentimentData.mentions > 1000) alerts.push('Social Buzz');

          return {
            ...stock,
            optionsVolume: optionsData.callVolume + optionsData.putVolume,
            callPutRatio: optionsData.callPutRatio,
            impliedVolatility: optionsData.impliedVolatility,
            sentiment: sentimentData.sentiment,
            sentimentScore: sentimentData.score,
            socialMentions: sentimentData.mentions,
            alerts,
            lastUpdated: new Date(),
            isWatching: true
          } as EnhancedStock;
        })
      );

      return enhancedStocks;
    },
    refetchInterval: 30000, // Refetch every 30 seconds
    staleTime: 15000, // Consider data stale after 15 seconds
  });

  // Auto-refresh functionality
  useEffect(() => {
    const interval = setInterval(() => {
      queryClient.invalidateQueries({ queryKey: ['marketData'] });
    }, 30000);

    return () => clearInterval(interval);
  }, [queryClient]);

  return {
    stocks: marketData || [],
    isLoading,
    error,
    refetch,
    lastUpdated: marketData?.[0]?.lastUpdated
  };
};

export const useMarketAlerts = (stocks: EnhancedStock[]) => {
  const alerts: MarketAlert[] = stocks.flatMap(stock => 
    stock.alerts.map((alert, index) => ({
      id: `${stock.symbol}-${index}`,
      symbol: stock.symbol,
      type: alert.includes('Volume') ? 'volume' as const :
            alert.includes('Price') ? 'price' as const :
            alert.includes('Options') ? 'options' as const : 'sentiment' as const,
      message: alert,
      timestamp: new Date(),
      severity: alert.includes('High') ? 'high' as const : 'medium' as const
    }))
  );

  return { alerts };
};
